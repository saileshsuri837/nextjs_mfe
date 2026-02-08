import Head from 'next/head';
import dynamic from 'next/dynamic';

const AICommentary = dynamic(() => import('../components/AICommentary'), {
  loading: () => <div className="text-white">Loading commentary...</div>,
  ssr: false,
});

export default function Index() {
  return (
    <>
      <Head>
        <title>Commentary - CricMesh</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      
      <div className="min-h-screen bg-gradient-to-b from-purple-900 to-purple-700 p-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-6">🤖 AI Commentary</h1>
          <AICommentary matchId="match_1" />
        </div>
      </div>
    </>
  );
}
