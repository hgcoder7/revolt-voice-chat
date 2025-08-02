# Revolt Motors Voice Assistant (Gemini Live)

Replica of the Revolt Motors chatbot using Google Gemini Live API with real-time voice input/output and interruption support.

## 💡 Features

- Real-time conversational AI
- Voice input using Web Speech API
- Voice output with speech synthesis
- Interrupt ongoing AI responses
- Clean and minimal UI

## 🚀 Setup Instructions

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/revolt-voice-chat.git
cd revolt-voice-chat
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Create `.env` File in `backend/`
```env
GEMINI_API_KEY=your_actual_gemini_api_key
```

Get your key from: [https://aistudio.google.com/app/apikey]

### 4. Run the Server
```bash
node backend/server.js
```

### 5. Open the App
Visit: (http://localhost:3000)

Make sure you:
- Allow microphone access
- Use Google Chrome (for voice input support)

## 🗣️ Voice Interaction

- Click mic button to speak
- AI will respond with voice
- New input interrupts current speech
- Or type your question and click **Send**

## 🧠 Powered By

- Google Gemini 1.5 Flash (generateContent)
- Node.js + Express
- Web Speech API (SpeechRecognition + SpeechSynthesis)







