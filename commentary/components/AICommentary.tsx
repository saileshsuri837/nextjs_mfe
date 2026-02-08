'use client';

import { useState, useEffect } from 'react';

interface AICommentaryProps {
  matchId?: string;
}

interface SummaryResponse {
  summary?: string;
  error?: string;
}

export default function AICommentary({ matchId = 'match_1' }: AICommentaryProps) {
  const [summary, setSummary] = useState<string>('');
  const [matchTitle, setMatchTitle] = useState<string>('');
  const [commentary, setCommentary] = useState<string[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCommentaryData = async () => {
      try {
        const response = await fetch('/commentary-data.json');
        const data = await response.json();
        const matchData = data[matchId as keyof typeof data] || data.match_1;
        
        setMatchTitle(matchData.matchTitle);
        setCommentary(matchData.commentary);
        setSummary(matchData.commentary.join(' '));
      } catch (err) {
        console.error('Failed to load commentary data:', err);
        setError('Failed to load commentary data');
      } finally {
        setLoadingData(false);
      }
    };

    fetchCommentaryData();
  }, [matchId]);

  const handleGenerateSummary = async () => {
    if (!summary) return;

    setLoadingSummary(true);
    setError('');
    try {
      const response = await fetch('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: summary }),
      });

      const data = (await response.json()) as SummaryResponse;

      if (data.error) {
        setError(data.error);
      } else if (data.summary) {
        setSummary(data.summary);
      }
    } catch (err) {
      setError(`Failed to generate summary: ${err instanceof Error ? err.message : 'Unknown error'}`);
    } finally {
      setLoadingSummary(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Match Title */}
      {matchTitle && (
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 p-4 rounded-lg text-white">
          <h3 className="text-lg font-bold">{matchTitle}</h3>
        </div>
      )}

      {/* Current Commentary */}
      {loadingData ? (
        <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-600 animate-pulse">
          <h4 className="font-bold text-purple-900 mb-2">📢 Live Commentary</h4>
          <div className="space-y-2">
            <div className="h-4 bg-purple-300 rounded w-3/4"></div>
            <div className="h-4 bg-purple-300 rounded w-4/5"></div>
            <div className="h-4 bg-purple-300 rounded w-2/3"></div>
          </div>
        </div>
      ) : (
        <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-600">
          <h4 className="font-bold text-purple-900 mb-3">📢 Live Commentary</h4>
          <ul className="space-y-2">
            {commentary.map((comment, index) => (
              <li key={index} className="text-purple-800 text-sm leading-relaxed flex items-start">
                <span className="mr-2">•</span>
                <span>{comment}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Sarcastic Summary Section */}
      <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-bold text-yellow-900">🤖 Sarcastic AI Summary</h4>
          <button
            onClick={handleGenerateSummary}
            disabled={loadingSummary}
            className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 disabled:bg-gray-400 text-white rounded transition font-semibold text-sm"
          >
            {loadingSummary ? 'Generating...' : '✨ Generate'}
          </button>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-300 text-red-700 px-3 py-2 rounded text-sm mb-3">
            {error}
          </div>
        )}

        {summary && !loadingSummary && (
          <div className="bg-white p-3 rounded border border-yellow-300 text-sm text-yellow-900">
            <p className="italic">{summary}</p>
            <p className="text-xs text-yellow-700 mt-2">
              ⚡ Powered by Google Gemini API
            </p>
          </div>
        )}

        {loadingSummary && (
          <div className="text-center text-yellow-700 py-4">
            <div className="inline-block animate-spin mr-2">⏳</div>
            <span>AI is crafting a sarcastic masterpiece...</span>
          </div>
        )}
      </div>

      {/* Key Stats */}
      <div className="bg-blue-50 p-4 rounded-lg">
        <h4 className="font-bold text-blue-900 mb-3">📊 Match Insights</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-blue-700">Momentum:</span>
            <span className="font-bold text-green-600">🔥 Batting Team</span>
          </div>
          <div className="flex justify-between">
            <span className="text-blue-700">Pressure Level:</span>
            <span className="font-bold text-orange-600">High 📈</span>
          </div>
          <div className="flex justify-between">
            <span className="text-blue-700">Turning Point:</span>
            <span className="font-bold text-red-600">Next 5 Overs</span>
          </div>
          <div className="flex justify-between">
            <span className="text-blue-700">Entertainment Factor:</span>
            <span className="font-bold text-purple-600">⭐⭐⭐⭐⭐</span>
          </div>
        </div>
      </div>

      {/* Note */}
      <div className="bg-gray-100 p-3 rounded text-xs text-gray-600 italic">
        💡 The Sarcastic AI Summary feature uses Google Gemini API. Set your GEMINI_API_KEY to enable this feature!
      </div>
    </div>
  );
}
