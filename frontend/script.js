const chat = document.getElementById('chat');
const input = document.getElementById('input');

async function sendMessage(text = null) {
  const userMessage = text || input.value;
  if (!userMessage) return;

  input.value = '';
  chat.innerHTML += `<p><strong>You:</strong> ${userMessage}</p>`;

  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userMessage })
  });

  const reader = response.body.getReader();
  let fullText = '';
  const decoder = new TextDecoder();

  // Cancel any ongoing speech before new response
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value);
    fullText += chunk;

    // Update response live
    document.getElementById('chat').lastChild?.remove();
    chat.innerHTML += `<p><strong>Rev:</strong> ${fullText}</p>`;
  }

  utterance.text = fullText;
  speechSynthesis.speak(utterance);
}

function startVoiceInput() {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = 'en-IN';
  recognition.interimResults = false;

  recognition.onstart = () => console.log('Listening...');
  recognition.onerror = (e) => console.error('Speech recognition error:', e);
  recognition.onresult = (e) => {
    const text = e.results[0][0].transcript;
    sendMessage(text);
  };

  recognition.start();
}

