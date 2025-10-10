import { NextResponse } from 'next/server';
import * as sdk from 'microsoft-cognitiveservices-speech-sdk';

export async function POST(request: Request) {
  try {
    const { text } = await request.json();

    if (!text) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }

    const speechKey = process.env.YOUR_SPEECH_KEY;
    const speechRegion = process.env.YOUR_SPEECH_REGION;
    if (!speechKey || !speechRegion) {
      return NextResponse.json(
        { error: 'Speech service credentials are not configured' },
        { status: 500 }
      );
    }

    const speechConfig = sdk.SpeechConfig.fromSubscription(
      speechKey,
      speechRegion
    );
    speechConfig.speechSynthesisVoiceName = 'en-US-JennyNeural';
    // Choose an MP3 output format; change to WAV if you prefer
    speechConfig.speechSynthesisOutputFormat =
      sdk.SpeechSynthesisOutputFormat.Audio16Khz32KBitRateMonoMp3;

    // Do NOT pass a speaker output here; we want the audio buffer in memory
    const synthesizer = new sdk.SpeechSynthesizer(speechConfig);

    const result: sdk.SpeechSynthesisResult = await new Promise(
      (resolve, reject) => {
        synthesizer.speakTextAsync(
          text,
          (r) => {
            synthesizer.close();
            resolve(r);
          },
          (e: string) => {
            synthesizer.close();
            reject(new Error(e));
          }
        );
      }
    );

    if (result.reason !== sdk.ResultReason.SynthesizingAudioCompleted) {
      return NextResponse.json(
        { error: result.errorDetails || 'Synthesis failed' },
        { status: 500 }
      );
    }

    const audioBuffer = Buffer.from(result.audioData);

    return new Response(audioBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Content-Length': String(audioBuffer.length),
        'Cache-Control': 'no-store',
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || 'Server error' },
      { status: 500 }
    );
  }
}
