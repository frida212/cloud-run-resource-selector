
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ResourceInfo } from './components/ResourceInfo';
import { WorkloadInput } from './components/WorkloadInput';
import { RecommendationCard } from './components/RecommendationCard';
import { analyzeWorkload } from './services/geminiService';
import { RecommendationResult } from './types';

const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center space-y-4 p-8 bg-white rounded-lg shadow-md border border-gray-200">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-google-blue"></div>
    <p className="text-gray-600 font-medium">Analyzing your workload...</p>
  </div>
);

const App: React.FC = () => {
  const [workloadDescription, setWorkloadDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<RecommendationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = useCallback(async () => {
    if (!workloadDescription.trim()) {
      setError('Please describe your workload before analyzing.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setRecommendation(null);
    try {
      const result = await analyzeWorkload(workloadDescription);
      setRecommendation(result);
    } catch (err) {
      setError('Failed to get recommendation. Please check your API key and try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [workloadDescription]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <ResourceInfo />
          
          <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-700 mb-4">Get a Recommendation</h2>
            <p className="text-gray-600 mb-6">
              Describe your application or task below. For example, "I need to run a web server for a public API," or "I need to process a large batch of images every night." Our AI will suggest the best Cloud Run resource type for you.
            </p>
            <WorkloadInput
              value={workloadDescription}
              onChange={(e) => setWorkloadDescription(e.target.value)}
              onAnalyze={handleAnalyze}
              isLoading={isLoading}
            />
          </div>

          <div className="mt-8">
            {isLoading && <LoadingSpinner />}
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative" role="alert">
                <strong className="font-bold">Error: </strong>
                <span className="block sm:inline">{error}</span>
              </div>
            )}
            {recommendation && !isLoading && (
              <RecommendationCard result={recommendation} />
            )}
          </div>
        </div>
      </main>
       <footer className="text-center p-4 mt-8 text-gray-500 text-sm">
          <p>Powered by Google Gemini</p>
       </footer>
    </div>
  );
};

export default App;
