# Azure Neural TTS Setup Guide

## Quick Setup Instructions

### 1. Create Azure Speech Service Resource

1. **Go to Azure Portal**: https://portal.azure.com
2. **Sign in** with your Microsoft account
3. **Click "Create a resource"**
4. **Search for "Speech"**
5. **Select "Speech Services"**
6. **Click "Create"**

### 2. Configure the Resource

Fill out the form:
- **Subscription**: Select your Azure subscription
- **Resource Group**: Create new or select existing
- **Region**: Choose `East US` or `West US 2` (recommended)
- **Name**: Give it a unique name (e.g., `my-tts-speech-service`)
- **Pricing Tier**: Choose `Free (F0)` for testing or `Standard (S0)` for production

### 3. Get Your Credentials

After creation:
1. **Go to your Speech Service resource**
2. **Click "Keys and Endpoint"** in the left menu
3. **Copy Key 1** and **Region**

### 4. Create Environment File

Create a `.env.local` file in your project root:

```env
# Microsoft Azure Neural TTS
AZURE_SPEECH_KEY=your_azure_speech_key_here
AZURE_SPEECH_REGION=your_azure_region_here
```

Replace:
- `your_azure_speech_key_here` with your actual Azure Speech Service key
- `your_azure_region_here` with your Azure region (e.g., `eastus`, `westus2`)

### 5. Test the Application

1. **Restart your development server**:
   ```bash
   npm run dev
   ```

2. **Visit** `http://localhost:3000`

3. **Select a voice** from the available options

4. **Enter text** and click "Convert to Speech"

## Available Voices

### 🇺🇸 American English
- **Aria** (Female) - `en-US-AriaNeural`
- **Jenny** (Female) - `en-US-JennyNeural`
- **Guy** (Male) - `en-US-GuyNeural`
- **Davis** (Male) - `en-US-DavisNeural`

### 🇬🇧 British English
- **Sonia** (Female) - `en-GB-SoniaNeural`
- **Ryan** (Male) - `en-GB-RyanNeural`
- **Libby** (Female) - `en-GB-LibbyNeural`
- **Thomas** (Male) - `en-GB-ThomasNeural`

### 🇦🇺 Australian English
- **Natasha** (Female) - `en-AU-NatashaNeural`
- **William** (Male) - `en-AU-WilliamNeural`
- **Freya** (Female) - `en-AU-FreyaNeural`
- **Ken** (Male) - `en-AU-KenNeural`

### 🇨🇦 Canadian English
- **Clara** (Female) - `en-CA-ClaraNeural`
- **Liam** (Male) - `en-CA-LiamNeural`

### 🇮🇪 Irish English
- **Emily** (Female) - `en-IE-EmilyNeural`
- **Connor** (Male) - `en-IE-ConnorNeural`

### 🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scottish English
- **Freya** (Female) - `en-SC-FreyaNeural`
- **Hamish** (Male) - `en-SC-HamishNeural`

## Troubleshooting

### "Azure Speech Service credentials not configured" Error
- Check if `.env.local` file exists
- Verify `AZURE_SPEECH_KEY` and `AZURE_SPEECH_REGION` are set correctly
- Restart the development server after adding credentials

### "Voice not found" Error
- Ensure voice ID matches the available voice list
- Check that the voice ID format is correct (e.g., `en-US-AriaNeural`)

### Audio Playback Issues
- Check browser audio permissions
- Verify audio format compatibility
- Test with different browsers

## Cost Information

- **Free Tier**: 5 hours of speech per month
- **Standard Tier**: Pay per character (very affordable)
- **No setup fees** or minimum commitments

## Why Azure Neural TTS?

✅ **Genuine Regional Accents** - Trained on native speakers  
✅ **High-Quality Neural Voices** - Professional-grade synthesis  
✅ **Multiple Voice Personalities** - Male and female options  
✅ **Authentic Pronunciation** - Real regional intonation  
✅ **Easy Setup** - Simple API key configuration  
✅ **Affordable Pricing** - Free tier available  
✅ **Reliable Service** - Microsoft's enterprise-grade infrastructure
