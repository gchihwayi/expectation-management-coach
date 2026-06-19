// ============================================================================
// THE EXPECTATION MANAGEMENT COACH — frontend
// Calls our own /api/chat backend, which holds the Anthropic API key securely.
// ============================================================================

let conversationHistory = [];
let messageCount = 0;

const chatBody = document.getElementById('chatBody');
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');
const journeyFill = document.getElementById('journeyFill');
const journeyLabel = document.getElementById('journeyLabel');

const journeyStages = [
  { pct: 8,  label: 'Just getting started' },
  { pct: 28, label: 'Naming the expectation' },
  { pct: 50, label: 'In the valley — examining it' },
  { pct: 72, label: 'Building a plan forward' },
  { pct: 92, label: 'Equipped to keep going' },
];

function updateJourney() {
  const idx = Math.min(messageCount, journeyStages.length - 1);
  const stage = journeyStages[idx];
  journeyFill.style.width = stage.pct + '%';
  journeyLabel.textContent = stage.label;
}

function autoGrow(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 120) + 'px';
}

function handleKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
}

function sendSuggestion(el) {
  chatInput.value = el.textContent;
  sendMessage();
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function renderMessageHtml(text) {
  let safe = escapeHtml(text);
  safe = safe.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const lines = safe.split('\n');
  let html = '';
  let inList = false;
  for (const line of lines) {
    const trimmed = line.trim();
    if (/^[-•]\s+/.test(trimmed)) {
      if (!inList) { html += '<ul>'; inList = true; }
      html += '<li>' + trimmed.replace(/^[-•]\s+/, '') + '</li>';
    } else {
      if (inList) { html += '</ul>'; inList = false; }
      if (trimmed.length) html += '<p>' + trimmed + '</p>';
    }
  }
  if (inList) html += '</ul>';
  return html || '<p></p>';
}

function addMessage(role, text) {
  const wrap = document.createElement('div');
  wrap.className = 'msg ' + (role === 'user' ? 'user' : 'coach');

  const avatar = document.createElement('div');
  avatar.className = 'msg-avatar';
  avatar.textContent = role === 'user' ? 'You' : 'G';

  const bubble = document.createElement('div');
  bubble.className = 'msg-bubble';
  bubble.innerHTML = renderMessageHtml(text);

  wrap.appendChild(avatar);
  wrap.appendChild(bubble);
  chatBody.appendChild(wrap);
  chatBody.scrollTop = chatBody.scrollHeight;
  return bubble;
}

function addTyping() {
  const wrap = document.createElement('div');
  wrap.className = 'msg coach';
  wrap.id = 'typingIndicator';
  wrap.innerHTML = `
    <div class="msg-avatar">G</div>
    <div class="msg-bubble"><div class="typing"><span></span><span></span><span></span></div></div>
  `;
  chatBody.appendChild(wrap);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function removeTyping() {
  const el = document.getElementById('typingIndicator');
  if (el) el.remove();
}

// Calls our OWN backend (/api/chat) — never the Anthropic API directly.
// The backend holds the API key and the system prompt securely.
async function callCoachBackend(messages) {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages })
  });

  if (!response.ok) {
    const errBody = await response.json().catch(() => ({}));
    throw new Error(errBody.error || ('Request failed with status ' + response.status));
  }

  const data = await response.json();
  if (!data.reply) throw new Error('Empty response from coach');
  return data.reply;
}

async function sendMessage() {
  const text = chatInput.value.trim();
  if (!text) return;

  const suggEl = document.getElementById('suggestions');
  if (suggEl) suggEl.style.display = 'none';

  addMessage('user', text);
  conversationHistory.push({ role: 'user', content: text });
  chatInput.value = '';
  chatInput.style.height = 'auto';
  sendBtn.disabled = true;
  messageCount++;
  updateJourney();

  addTyping();

  try {
    const reply = await callCoachBackend(conversationHistory);
    removeTyping();
    addMessage('coach', reply);
    conversationHistory.push({ role: 'assistant', content: reply });
  } catch (err) {
    removeTyping();
    addMessage('coach', "I'm having trouble connecting right now. Please try again in a moment — and if this keeps happening, the full book covers everything I would have said, in even more depth.");
    console.error(err);
  }

  sendBtn.disabled = false;
  chatInput.focus();
}

window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    addTyping();
    setTimeout(() => {
      removeTyping();
      const opening = "Welcome. I'm here to help you think through whatever you're currently waiting for — using the same EMPOWER Framework™ and EXPECT Model™ from Gilbert Chihwayi's book.\n\nWhat are you currently expecting, and how long has the wait been so far?";
      addMessage('coach', opening);
      conversationHistory.push({ role: 'assistant', content: opening });
    }, 900);
  }, 400);
});
