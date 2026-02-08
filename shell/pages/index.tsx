import { useState, useEffect, Suspense } from 'react';
import dynamic from 'next/dynamic';
import Head from 'next/head';

// Dynamically import remote components from federated apps
const RemoteLiveScoreCard: any = dynamic(
  () => import('scorecard/LiveScoreCard'),
  {
    loading: () => (
      <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-200 text-blue-900">
        <p className="text-sm">Loading Scorecard...</p>
      </div>
    ),
    ssr: false,
  }
);

const RemoteAICommentary: any = dynamic(
  () => import('commentary/AICommentary'),
  {
    loading: () => (
      <div className="bg-yellow-50 p-6 rounded-lg border-2 border-yellow-200 text-yellow-900">
        <p className="text-sm">Loading Commentary...</p>
      </div>
    ),
    ssr: false,
  }
);

function LoadingFallback() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="h-8 bg-purple-300 rounded w-1/2 mb-4"></div>
      <div className="h-6 bg-purple-300 rounded w-3/4 mb-4"></div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="h-40 bg-purple-300 rounded"></div>
        <div className="h-40 bg-purple-300 rounded"></div>
        <div className="h-40 bg-purple-300 rounded"></div>
      </div>
    </div>
  );
}

function TestComponent({ matchId }: { matchId: string }) {
  return (
    <div className="bg-blue-100 p-4 rounded border border-blue-300">
      <h3 className="font-bold text-blue-900">✓ Test Component (Static)</h3>
      <p className="text-sm text-blue-800">Match ID: {matchId}</p>
      <p className="text-xs text-blue-700 mt-2">If you see this, page rendering works!</p>
    </div>
  );
}

export default function Home() {
  const [matchId, setMatchId] = useState('match_1');

  useEffect(() => {
    console.log('🏏 CricMesh Shell home page mounted');
  }, []);

  return (
    <>
      <Head>
        <title>CricMesh - Live Cricket with Module Federation</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      
      <div className="min-h-screen bg-gradient-to-b from-purple-900 to-purple-700 text-white">
        {/* Header */}
        <header className="bg-purple-800 text-white p-4 shadow-md">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <h1 className="text-3xl font-bold">🏏 CricMesh</h1>
            <p className="text-sm text-purple-200">Powered by Module Federation</p>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-4">Select Match</h2>
            <select 
              value={matchId} 
              onChange={(e) => setMatchId(e.target.value)}
              className="bg-purple-700 text-white px-4 py-2 rounded border border-purple-500"
            >
              <option value="match_1">India vs Australia</option>
              <option value="match_2">Pakistan vs England</option>
              <option value="match_3">West Indies vs South Africa</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Test Component */}
            <div className="col-span-1">
              <TestComponent matchId={matchId} />
            </div>

            {/* Remote Scorecard Component */}
            <Suspense fallback={<LoadingFallback />}>
              <div className="col-span-1">
                <RemoteLiveScoreCard matchId={matchId} />
              </div>
            </Suspense>

            {/* Remote Commentary Component */}
            <Suspense fallback={<LoadingFallback />}>
              <div className="col-span-1 md:col-span-2">
                <RemoteAICommentary matchId={matchId} />
              </div>
            </Suspense>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-purple-800 text-white p-4 text-center mt-12">
          <p>© 2026 CricMesh - Module Federation Demo</p>
        </footer>
      </div>
    </>
  );
}
