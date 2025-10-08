import TextToSpeech from "@/components/TextToSpeech";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
           
          </p>
        </div>
        
        <TextToSpeech />
      </div>
    </div>
  );
}
