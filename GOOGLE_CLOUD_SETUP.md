# Google Cloud Text-to-Speech Setup Guide

## 🚀 Step-by-Step Integration

### Step 1: Create Google Cloud Project

1. **Go to Google Cloud Console**: https://console.cloud.google.com
2. **Sign in** with your Google account
3. **Click "Select a project"** → **"New Project"**
4. **Enter project name**: `my-tts-project` (or any name you prefer)
5. **Click "Create"**

### Step 2: Enable Text-to-Speech API

1. **In your project**, go to **"APIs & Services"** → **"Library"**
2. **Search for**: "Cloud Text-to-Speech API"
3. **Click on it** and then **"Enable"**

### Step 3: Create API Credentials

1. **Go to "APIs & Services"** → **"Credentials"**
2. **Click "Create Credentials"** → **"API Key"**
3. **Copy the API key** (keep it secure!)
4. **Optional**: Click "Restrict Key" to limit usage

### Step 4: Set Up Environment Variables

Create a `.env.local` file in your project root:

```env
# Google Cloud Text-to-Speech API
GOOGLE_CLOUD_API_KEY=your_google_cloud_api_key_here
```

### Step 5: Test the Integration

Run your app and test the Google Cloud voices!

## 💰 Pricing Information

### Free Tier
- **1 Million characters per month** - FREE
- **Standard voices** included
- **Neural voices** included
- **WaveNet voices** included

### Paid Usage (after free tier)
- **Standard voices**: $4.00 per 1M characters
- **Neural voices**: $16.00 per 1M characters  
- **WaveNet voices**: $16.00 per 1M characters

## 🎵 Available Google Cloud Voices

### Neural Voices (High Quality)
- **en-US-Wavenet-A** - Female American
- **en-US-Wavenet-B** - Male American
- **en-US-Wavenet-C** - Female American
- **en-US-Wavenet-D** - Male American
- **en-GB-Wavenet-A** - Female British
- **en-GB-Wavenet-B** - Male British
- **en-AU-Wavenet-A** - Female Australian
- **en-AU-Wavenet-B** - Male Australian

### Standard Voices
- **en-US-Standard-A** - Female American
- **en-US-Standard-B** - Male American
- **en-US-Standard-C** - Female American
- **en-US-Standard-D** - Male American

## 🔧 API Features

### Voice Parameters
- **Speaking Rate**: 0.25 to 4.0
- **Pitch**: -20.0 to 20.0 semitones
- **Volume Gain**: -96.0 to 16.0 dB
- **Sample Rate**: 8000Hz to 48000Hz

### Audio Formats
- **MP3** - Most compatible
- **WAV** - Uncompressed
- **OGG_OPUS** - High quality
- **LINEAR16** - Raw PCM

## 🛡️ Security Best Practices

1. **Restrict API Key** to your domain
2. **Set usage quotas** to prevent overbilling
3. **Monitor usage** in Google Cloud Console
4. **Never commit API keys** to version control
5. **Use environment variables** for keys

## 📊 Usage Monitoring

### Track Your Usage
1. **Go to Google Cloud Console**
2. **Navigate to "APIs & Services"** → **"Quotas"**
3. **Search for "Text-to-Speech"**
4. **Monitor character usage**

### Set Up Alerts
1. **Go to "Monitoring"** → **"Alerting"**
2. **Create alert** for API usage
3. **Set threshold** (e.g., 80% of free tier)
4. **Get email notifications**

## 🚨 Troubleshooting

### Common Issues

**"API key not valid"**
- Check if API key is correct
- Verify Text-to-Speech API is enabled
- Ensure API key has proper permissions

**"Quota exceeded"**
- Check usage in Google Cloud Console
- Wait for monthly reset or upgrade plan
- Implement usage limits in your app

**"Voice not found"**
- Verify voice name is correct
- Check if voice is available in your region
- Use supported voice list

### Error Codes
- **400**: Bad Request (invalid parameters)
- **401**: Unauthorized (invalid API key)
- **403**: Forbidden (quota exceeded)
- **429**: Too Many Requests (rate limited)

## 🎯 Next Steps

1. **Set up your Google Cloud project**
2. **Get your API key**
3. **Add it to `.env.local`**
4. **Test the integration**
5. **Monitor usage and costs**

Ready to implement? Let's start coding!

