'use client';

import { useState } from 'react';

const Home = () => {
  const [text, setText] = useState<string>('');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
  };

  const handleSpeak = async () => {
    if (!text) return;
  
    try {
    
      // Call the API that will directly use the text you input and speak it in English
      const response = await fetch('/api/text-to-speech', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }), // Always use English (en)
      });
      if (!response.ok) {
        const status = response.status;
        const statusText = response.statusText;
        let message = `Request failed (${status} ${statusText})`;
        try {
          const err = await response.json();
          if (err?.error) message = `${message}: ${err.error}`;
        } catch {
          try {
            const text = await response.text();
            if (text) message = `${message}: ${text}`;
          } catch {
            // ignore
          }
        }
        throw new Error(message);
      }

      const data = await response.json();
  
      if (data?.audioUrl) {
        setAudioUrl(data.audioUrl);
      } else {
        console.error('Speech synthesis failed');
      }
    } catch (error) {
      console.error('Error during speech synthesis:', error);
      const message = error instanceof Error ? error.message : 'Unknown error';
      alert(message);
    }
  };
  

  return (
    <div>
      <h1>Speak Text in English</h1>
      <textarea
        value={text}
        onChange={handleTextChange}
        placeholder="Enter text to speak in English"
        rows={5}
        cols={50}
      />
      <br />
      <button onClick={handleSpeak}>Speak Text</button>

      {audioUrl && (
        <div>
          <h2>Audio Output</h2>
          <audio controls src={audioUrl}></audio>
        </div>
      )}
    </div>
  );
};

export default Home;
