# Free Text-to-Speech Application

A Next.js application powered by the browser's built-in Web Speech API. Convert text to speech completely free with no API keys, no setup, and no costs!

## 🎯 Features

### Web Speech API (Completely Free)
- **No API Keys Required** - Built into your browser
- **No Setup Required** - Works immediately
- **No Costs** - Completely free forever
- **Offline Support** - Works without internet
- **Multiple Languages** - Supports various regional accents

### Genuine Regional Accents
- 🇺🇸 **American English** - Multiple voice personalities
- 🇬🇧 **British English** - Received Pronunciation (RP) accents
- 🇦🇺 **Australian English** - General Australian accents
- 🇨🇦 **Canadian English** - Canadian pronunciation
- 🇮🇪 **Irish English** - Irish regional accents
- 🏴󠁧󠁢󠁳󠁣󠁴󠁿 **Scottish English** - Scottish regional accents
- 🇮🇳 **Indian English** - Indian English pronunciation

### Advanced Features
- Real-time provider switching
- Voice preview and selection
- Gender and accent filtering
- High-quality audio output (MP3)
- Responsive design with dark mode
- Error handling and loading states

## 🚀 Quick Start

### 1. Clone and Install
```bash
git clone <your-repo>
cd my-next-app
npm install
```

### 2. No Setup Required!
The Web Speech API is built into your browser - no environment variables or API keys needed!

### 3. Run the Application
```bash
npm run dev
```

Visit `http://localhost:3000` to start using the application.

## 🔧 Browser Compatibility

### Supported Browsers
- ✅ **Chrome** - Full support
- ✅ **Firefox** - Full support  
- ✅ **Safari** - Full support
- ✅ **Edge** - Full support
- ❌ **Internet Explorer** - Not supported

## 🎵 Available Voices

### Web Speech API Voices
- **American English** - Standard US accent
- **British English** - UK accent
- **Australian English** - AU accent
- **Canadian English** - CA accent
- **Indian English** - IN accent

## 🛠️ Technical Details

### Architecture
- **Frontend**: Next.js 15 with React 19
- **Styling**: Tailwind CSS with dark mode support
- **API**: Next.js API routes with TypeScript
- **Audio**: Web Audio API with MP3 support

### File Structure
```
src/
├── app/
│   ├── api/text-to-speech/
│   │   └── route.ts          # Multi-provider TTS API
│   ├── page.tsx              # Main application page
│   └── layout.tsx            # App layout
└── components/
    └── TextToSpeech.tsx      # Main TTS component
```

### API Endpoints
- `POST /api/text-to-speech` - Generate speech from text

### Request Format
```json
{
  "text": "Hello, world!",
  "voiceId": "en-US-AriaNeural"
}
```

### Response Format
```json
{
  "audio": "base64_encoded_audio",
  "mimeType": "audio/mpeg",
  "provider": "azure",
  "voiceId": "en-US-AriaNeural",
  "processedText": "Hello, world!"
}
```

## 🎨 Customization

### Adding New Voices
1. Update voice constants in `route.ts`
2. Add voice options to Azure voice arrays
3. Update UI voice selection logic

### Styling
- Modify Tailwind classes in `TextToSpeech.tsx`
- Update color schemes in `globals.css`
- Customize dark mode in `layout.tsx`

## 🐛 Troubleshooting

### Common Issues

**"API key not configured" error**
- Check your `.env.local` file exists
- Verify API keys are correct
- Restart the development server

**"Voice not found" error**
- Ensure voice ID matches provider's voice list
- Check provider-specific voice naming conventions

**Audio playback issues**
- Check browser audio permissions
- Verify audio format compatibility
- Test with different browsers

### Debug Mode
Enable debug logging by adding to `.env.local`:
```env
NODE_ENV=development
```

## 📈 Performance Tips

1. **Caching**: Implement audio caching for repeated requests
2. **Streaming**: Use streaming for long text inputs
3. **Compression**: Enable audio compression for faster loading
4. **CDN**: Use CDN for static assets

## 🔒 Security Considerations

- Store API keys securely in environment variables
- Implement rate limiting for API endpoints
- Validate input text to prevent abuse
- Use HTTPS in production
- Rotate API keys regularly

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For issues and questions:
- Create an issue on GitHub
- Check the troubleshooting section
- Review provider documentation

---

**Happy Text-to-Speech Generation! 🎤✨**

## OpenAI TTS Integration

This app supports OpenAI's text-to-speech (TTS) via the `/api/text-to-speech` endpoint and the UI provider selector.

### Setup
1. Get your OpenAI API key from https://platform.openai.com/api-keys
2. Add it to your environment:

```
OPENAI_API_KEY=sk-...
```

- You can add this to your `.env.local` file in the project root.
- Restart your dev server after adding the key.

### Usage
- Select "OpenAI" as the provider in the UI.
- Choose a voice and enter your text.
- Click "Convert to Speech". The audio will be generated using OpenAI's TTS API.

---