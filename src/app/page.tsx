import TextToSpeech from "@/components/TextToSpeech";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            HELLO WASIF
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Transform your text into natural-sounding speech using ElevenLabs advanced AI technology. 
            Perfect for accessibility, content creation, and more.
          </p>
        </div>
        
        <TextToSpeech />
      </div>
    </div>
  );
}
