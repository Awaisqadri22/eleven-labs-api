# Multi-Provider Text-to-Speech Configuration Guide

## Environment Variables Setup

Create a `.env.local` file in your project root with the following variables:

### ElevenLabs (Current Provider)
```
ELEVENLABS_API_KEY=your_elevenlabs_api_key_here
ELEVENLABS_DEFAULT_VOICE_ID=21m00Tcm4TlvDq8ikWAM
```

### Microsoft Azure Cognitive Services Neural TTS
```
AZURE_SPEECH_KEY=your_azure_speech_key_here
AZURE_SPEECH_REGION=your_azure_region_here
```
**Setup Instructions:**
1. Go to [Azure Portal](https://portal.azure.com)
2. Create a new "Speech Service" resource
3. Copy the Key and Region from the resource overview

### Google Cloud Text-to-Speech
```
GOOGLE_CLOUD_API_KEY=your_google_cloud_api_key_here
```
**Setup Instructions:**
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Enable the Text-to-Speech API
3. Create credentials (API Key)
4. Copy the API key

### Amazon Polly
```
AWS_ACCESS_KEY_ID=your_aws_access_key_id_here
AWS_SECRET_ACCESS_KEY=your_aws_secret_access_key_here
AWS_REGION=us-east-1
```
**Setup Instructions:**
1. Go to [AWS Console](https://aws.amazon.com/polly/)
2. Create IAM user with Polly permissions
3. Generate access keys
4. Set your preferred region

## Provider Comparison

| Provider | Accent Quality | Voice Variety | Cost | Setup Difficulty |
|----------|---------------|---------------|------|------------------|
| **Azure Neural TTS** | ⭐⭐⭐⭐⭐ Genuine | ⭐⭐⭐⭐⭐ Many regions | ⭐⭐⭐⭐ Moderate | ⭐⭐⭐ Easy |
| **Google WaveNet** | ⭐⭐⭐⭐⭐ Authentic | ⭐⭐⭐⭐ Good variety | ⭐⭐⭐ Moderate | ⭐⭐⭐ Easy |
| **Amazon Polly** | ⭐⭐⭐⭐ Good | ⭐⭐⭐⭐ Regional voices | ⭐⭐⭐⭐ Affordable | ⭐⭐⭐⭐ Medium |
| **ElevenLabs** | ⭐⭐⭐ Creative | ⭐⭐⭐ Limited | ⭐⭐ Expensive | ⭐⭐⭐⭐⭐ Very Easy |

## Recommended Setup Order

1. **Start with Azure** - Best genuine accents, easy setup
2. **Add Google Cloud** - Excellent quality, good pricing
3. **Include Amazon Polly** - Good regional variety
4. **Keep ElevenLabs** - For creative accent emulation

## Voice Features by Provider

### Microsoft Azure Neural TTS
- ✅ Genuine regional accents (US, UK, AU, CA, IE, SC)
- ✅ Neural voice quality
- ✅ SSML support
- ✅ Multiple voice personalities per region

### Google Cloud WaveNet
- ✅ Authentic pronunciation
- ✅ Neural voice models
- ✅ Good regional coverage
- ✅ High-quality audio output

### Amazon Polly Neural
- ✅ Regional voice options
- ✅ Neural engine
- ✅ Good accent variety
- ✅ AWS ecosystem integration

### ElevenLabs
- ✅ AI-powered accent tags
- ✅ Creative voice cloning
- ✅ Real-time accent switching
- ⚠️ Accent emulation (not genuine)

