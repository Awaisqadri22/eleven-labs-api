# AI Text to Speech App

A modern Next.js application that integrates with ElevenLabs API to convert text into natural-sounding speech. Built with TypeScript, Tailwind CSS, and a beautiful, responsive UI.

## Features

- 🎯 **High Quality Speech**: Uses ElevenLabs state-of-the-art voice synthesis
- ⚡ **Fast Processing**: Optimized API integration for quick generation
- 🔧 **Easy to Use**: Simple, intuitive interface
- 📱 **Responsive Design**: Works perfectly on desktop and mobile
- 🌙 **Dark Mode Support**: Beautiful dark/light theme
- ♿ **Accessibility**: Perfect for accessibility needs

## Prerequisites

- Node.js 18+ 
- ElevenLabs API key (get one at [elevenlabs.io](https://elevenlabs.io))

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Edit `.env.local` and replace `your_elevenlabs_api_key_here` with your actual API key:
```env
ELEVENLABS_API_KEY=your_actual_api_key_here
ELEVENLABS_DEFAULT_VOICE_ID=21m00Tcm4TlvDq8ikWAM
```

### 3. Get Your ElevenLabs API Key

1. Go to [ElevenLabs](https://elevenlabs.io) and create an account
2. Navigate to your profile settings
3. Copy your API key
4. Paste it into the `.env.local` file

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Usage

1. **Enter Text**: Type or paste your text into the textarea
2. **Generate Speech**: Click "Convert to Speech" to generate audio
3. **Play Audio**: The generated speech will play automatically
4. **Stop Audio**: Use the stop button to halt playback

## API Endpoints

### POST `/api/text-to-speech`

Converts text to speech using ElevenLabs API.

**Request Body:**
```json
{
  "text": "Your text here",
  "voiceId": "optional-voice-id"
}
```

**Response:**
```json
{
  "audio": "base64-encoded-audio-data",
  "mimeType": "audio/mpeg"
}
```

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── text-to-speech/
│   │       └── route.ts          # API route for TTS
│   ├── globals.css               # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Main page
├── components/
│   └── TextToSpeech.tsx         # Main TTS component
└── ...
```

## Customization

### Voice Settings

You can customize voice settings in the API route (`src/app/api/text-to-speech/route.ts`):

```typescript
voice_settings: {
  stability: 0.5,        // 0.0 to 1.0
  similarity_boost: 0.5, // 0.0 to 1.0
}
```

### Available Voices

ElevenLabs provides various voices. You can:
1. Use the default voice (Rachel)
2. Specify a custom voice ID in the request
3. Get available voices from ElevenLabs dashboard

## Troubleshooting

### Common Issues

1. **"ElevenLabs API key not configured"**
   - Make sure your `.env.local` file exists and contains the correct API key
   - Restart your development server after adding the environment variable

2. **"Failed to generate speech"**
   - Check your internet connection
   - Verify your ElevenLabs API key is valid
   - Ensure you have sufficient credits in your ElevenLabs account

3. **Audio not playing**
   - Check browser console for errors
   - Ensure your browser supports audio playback
   - Try refreshing the page

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add your environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

Make sure to set the environment variables:
- `ELEVENLABS_API_KEY`
- `ELEVENLABS_DEFAULT_VOICE_ID` (optional)

## Support

If you encounter any issues:
1. Check the troubleshooting section
2. Review ElevenLabs documentation
3. Open an issue in this repository

---

Built with ❤️ using Next.js, TypeScript, and ElevenLabs API
