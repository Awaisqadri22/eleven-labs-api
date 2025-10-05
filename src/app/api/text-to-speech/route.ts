
import { NextResponse } from 'next/server';
import * as speechSDK from 'microsoft-cognitiveservices-speech-sdk';
import path from 'path';
// Set up the Azure Cognitive Services API keys (Translator not used in this flow)
const speechKey: string = process.env.YOUR_SPEECH_KEY || '';
const speechRegion: string = process.env.YOUR_SPEECH_REGION || '';

// Type for the response that includes audio URL
interface TranslationResponse {
  translatedText: string;
  audioUrl: string;
}


export const runtime = 'nodejs';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { text }: { text: string } = body;

    if (!text) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }

    if (!speechKey || !speechRegion) {
      return NextResponse.json(
        { error: 'Azure Speech credentials are not configured' },
        { status: 500 }
      );
    }

    // Convert text to speech: write into public/output.mp3 so it is web-accessible
    const outputFilePath = path.join(process.cwd(), 'public', 'output.mp3');
    const audioConfig = speechSDK.AudioConfig.fromAudioFileOutput(outputFilePath);
    const speechConfig = speechSDK.SpeechConfig.fromSubscription(speechKey, speechRegion);
    // Ensure MP3 output since we're saving to output.mp3
    speechConfig.speechSynthesisOutputFormat =
      speechSDK.SpeechSynthesisOutputFormat.Audio16Khz32KBitRateMonoMp3;

    speechConfig.speechSynthesisVoiceName = 'en-US-AriaNeural';

    const synthesizer = new speechSDK.SpeechSynthesizer(speechConfig, audioConfig);

    return new Promise((resolve, reject) => {
      synthesizer.speakTextAsync(
        text, // Use the input text directly
        (result: speechSDK.SpeechSynthesisResult) => {
          if (result.reason === speechSDK.ResultReason.SynthesizingAudioCompleted) {
            try {
              synthesizer.close();
            } catch {
              // ignore close errors
            }
            resolve(NextResponse.json({ audioUrl: '/output.mp3' }));
          } else {
            console.error('Speech synthesis failed:', result.errorDetails);
            try {
              synthesizer.close();
            } catch {
              // ignore close errors
            }
            resolve(
              NextResponse.json(
                {
                  error: 'Speech synthesis failed',
                  details: result.errorDetails || null,
                  voice: speechConfig.speechSynthesisVoiceName,
                  region: speechRegion,
                },
                { status: 500 }
              )
            );
          }
        },
        (error: string) => {
          console.error('Error during speech synthesis:', error);
          try {
            synthesizer.close();
          } catch {
            // ignore close errors
          }
          resolve(
            NextResponse.json(
              {
                error: 'Error during speech synthesis',
                details: error || null,
                voice: speechConfig.speechSynthesisVoiceName,
                region: speechRegion,
              },
              { status: 500 }
            )
          );
        }
      );
    });
  } catch (error: unknown) {
    if (error instanceof Error) {
      // If error is an instance of Error, access the message and stack properties
      console.error('Error in the API:', error.message);
      console.error('Error stack:', error.stack);
      return NextResponse.json({ error: error.message || 'Unknown error' }, { status: 500 });
    } else {
      // If error is not an instance of Error, handle it as a generic unknown error
      console.error('Unknown error in the API:', error);
      return NextResponse.json({ error: 'An unknown error occurred' }, { status: 500 });
    }
  }
}
