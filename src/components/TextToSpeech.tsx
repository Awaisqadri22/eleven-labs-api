'use client';

import { useState } from 'react';

export default function Home() {
  const [text, setText] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const speak = async () => {
    if (!text) {
      setError('Please enter some text');
      return;
    }

    setIsSpeaking(true);
    setError(null);

    try {
      const response = await fetch('/api/text-to-speech', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
    
      if (!response.ok) {
        // Try to parse error as JSON
        const errorData = await response.json();
        console.error('API error:', errorData);
        console.error('API error:', response);
        return;
      }
    
      // Success - treat as audio
      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);
      audio.play();
    } catch (error) {
      console.error('Fetch error:', error);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Azure Text-to-Speech</h1>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text to convert to speech"
        rows={5}
        style={{ width: '100%', marginBottom: '200x' }}
      />
      <br />
      <button onClick={speak} disabled={isSpeaking || !text}>
        {isSpeaking ? 'Speaking...' : 'Speak'}
      </button>
      {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}
    </div>
  );
}