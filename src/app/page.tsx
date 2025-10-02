import TextToSpeech from "@/components/TextToSpeech";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            AI Text to Speech
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Transform your text into natural-sounding speech using ElevenLabs advanced AI technology. 
            Perfect for accessibility, content creation, and more.
          </p>
        </div>
        
        <TextToSpeech />
        
        <div className="mt-12 text-center">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Features
            </h2>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div className="space-y-2">
                <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <span className="text-blue-500">🎯</span>
                  High Quality
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  ElevenLabs provides state-of-the-art voice synthesis with natural intonation and clarity.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <span className="text-green-500">⚡</span>
                  Fast Processing
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Generate speech in seconds with our optimized API integration.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <span className="text-purple-500">🔧</span>
                  Easy to Use
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Simple interface that works with any text input - no technical knowledge required.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
