'use client';

import { useState, useRef } from 'react';

interface TextToSpeechProps {
  className?: string;
}

// Available ElevenLabs voices with their details
const VOICES = [
  { id: '21m00Tcm4TlvDq8ikWAM', name: 'Rachel', accent: 'American English', gender: 'Female' },
  { id: 'AZnzlk1XvdvUeBnXmlld', name: 'Domi', accent: 'American English', gender: 'Female' },
  { id: 'EXAVITQu4vr4xnSDxMaL', name: 'Bella', accent: 'American English', gender: 'Female' },
  { id: 'ErXwobaYiN019PkySvjV', name: 'Antoni', accent: 'American English', gender: 'Male' },
  { id: 'MF3mGyEYCl7XYWbV9V6O', name: 'Elli', accent: 'American English', gender: 'Female' },
  { id: 'TxGEqnHWrfWFTfGW9XjX', name: 'Josh', accent: 'American English', gender: 'Male' },
  { id: 'VR6AewLTigWG4xSOukaG', name: 'Arnold', accent: 'American English', gender: 'Male' },
  { id: 'pNInz6obpgDQGcFmaJgB', name: 'Adam', accent: 'American English', gender: 'Male' },
  { id: 'yoZ06aMxZJJ28mfd3POQ', name: 'Sam', accent: 'American English', gender: 'Male' },
  { id: '2EiwWnXFnvU5JlbPftfr', name: 'Clyde', accent: 'American English', gender: 'Male' },
  { id: '9BWtxzU2fXQjFqS9oZxn', name: 'Freya', accent: 'British English', gender: 'Female' },
  { id: 'oWAxZDx7w5VEj9dCyTzz', name: 'Grace', accent: 'British English', gender: 'Female' },
  { id: 'pqHfZKP75CvOlQylNhV4', name: 'Nicole', accent: 'Australian English', gender: 'Female' },
  { id: 'XB0fDUnXU5T1F4V9V6HZ', name: 'Emily', accent: 'American English', gender: 'Female' },
  { id: 'XrExE9yKIg1WjnnlVkGX', name: 'Gigi', accent: 'American English', gender: 'Female' },
];

export default function TextToSpeech({ className = '' }: TextToSpeechProps) {
  const [text, setText] = useState('');
  const [selectedVoice, setSelectedVoice] = useState(VOICES[0].id);
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState('');
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleTextToSpeech = async () => {
    if (!text.trim()) {
      setError('Please enter some text to convert to speech');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/text-to-speech', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text, voiceId: selectedVoice }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate speech');
      }

      const data = await response.json();
      
      // Create audio blob from base64
      const audioBlob = new Blob([
        Uint8Array.from(atob(data.audio), c => c.charCodeAt(0))
      ], { type: data.mimeType });
      
      const audioUrl = URL.createObjectURL(audioBlob);
      
      if (audioRef.current) {
        audioRef.current.src = audioUrl;
        audioRef.current.play();
        setIsPlaying(true);
        
        audioRef.current.onended = () => {
          setIsPlaying(false);
          URL.revokeObjectURL(audioUrl);
        };
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStop = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  };

  return (
    <div className={`max-w-2xl mx-auto p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg ${className}`}>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Text to Speech
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Convert your text into natural-sounding speech using ElevenLabs AI
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="text-input" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Enter your text
          </label>
          <textarea
            id="text-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type or paste your text here..."
            className="w-full h-32 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white resize-none"
            disabled={isLoading}
          />
        </div>

        <div>
          <label htmlFor="voice-select" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Choose Voice
          </label>
          <select
            id="voice-select"
            value={selectedVoice}
            onChange={(e) => setSelectedVoice(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            disabled={isLoading}
          >
            {VOICES.map((voice) => (
              <option key={voice.id} value={voice.id}>
                {voice.name} - {voice.accent} ({voice.gender})
              </option>
            ))}
          </select>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Select from various AI voices with different accents and genders
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-300 rounded-md">
            {error}
          </div>
        )}

        <div className="flex gap-3">
          <button
            onClick={handleTextToSpeech}
            disabled={isLoading || !text.trim()}
            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium py-2 px-4 rounded-md transition-colors duration-200 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Generating...
              </>
            ) : (
              <>
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                </svg>
                Convert to Speech
              </>
            )}
          </button>

          {isPlaying && (
            <button
              onClick={handleStop}
              className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
              </svg>
              Stop
            </button>
          )}
        </div>

        <div className="text-sm text-gray-500 dark:text-gray-400">
          <p>💡 <strong>Tip:</strong> The AI will generate natural-sounding speech from your text. Make sure you have a stable internet connection.</p>
        </div>
      </div>

      <audio ref={audioRef} className="hidden" />
    </div>
  );
}
