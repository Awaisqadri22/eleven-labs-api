import { NextResponse } from 'next/server';
import * as sdk from 'microsoft-cognitiveservices-speech-sdk';

export async function POST(request: Request) {
  try {
    const { text } = await request.json();

    if (!text) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }

    const speechConfig = sdk.SpeechConfig.fromSubscription(
      process.env.YOUR_SPEECH_KEY!,
      process.env.YOUR_SPEECH_REGION!
    );
    speechConfig.speechSynthesisVoiceName = 'en-US-JennyNeural';
    const audioConfig = sdk.AudioConfig.fromDefaultSpeakerOutput();
    const synthesizer = new sdk.SpeechSynthesizer(speechConfig, audioConfig);

    return new Promise((resolve) => {
      synthesizer.speakTextAsync(
        text,
        (result) => {
          synthesizer.close();
          if (result.reason === sdk.ResultReason.SynthesizingAudioCompleted) {
            resolve(NextResponse.json({ message: 'Synthesis completed' }));
          } else {
            resolve(
              NextResponse.json(
                { error: result.errorDetails },
                { status: 500 }
              )
            );
          }
        },
        (error: string) => {
          synthesizer.close();
          resolve(NextResponse.json({ error }, { status: 500 }));
        }
      );
    });
  } catch (error: any) {
    console.error('API route error:', JSON.stringify(error));
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 });
  }
}