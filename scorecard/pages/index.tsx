import Head from 'next/head';
import dynamic from 'next/dynamic';

const LiveScoreCard = dynamic(() => import('../components/LiveScoreCard'), {
  loading: () => <div className="text-white">Loading scorecard...</div>,
  ssr: false,
});

export default function Index() {
  return (
    <>
      <Head>
        <title>Scorecard - CricMesh</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      
      <div className="min-h-screen bg-gradient-to-b from-blue-900 to-blue-700 p-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-6">📊 Live Scorecard</h1>
          <LiveScoreCard matchId="match_1" />
        </div>
      </div>
    </>
  );
}
