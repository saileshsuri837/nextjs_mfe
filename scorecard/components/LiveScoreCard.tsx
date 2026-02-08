'use client';

import { useEffect, useState } from 'react';

interface Match {
  id: string;
  title: string;
  date: string;
  venue: string;
  status: string;
  teams: {
    batting: {
      name: string;
      runs: number;
      wickets: number;
      overs: number;
    };
    bowling: {
      name: string;
      runs: number;
      wickets: number;
      overs: number;
    };
  };
  currentBatsman: {
    name: string;
    runs: number;
    balls: number;
    fours: number;
    sixes: number;
  };
  currentBowler: {
    name: string;
    runs: number;
    wickets: number;
    overs: number;
  };
  recentOvers: string[];
}

interface LiveScoreCardProps {
  matchId?: string;
}

export default function LiveScoreCard({ matchId = 'match_1' }: LiveScoreCardProps) {
  const [match, setMatch] = useState<Match | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMatchData = async () => {
      setLoading(true);
      try {
        const response = await fetch('/cricket-data.json');
        const data = await response.json();
        setMatch(data[matchId as keyof typeof data] || data.match_1);
      } catch (error) {
        console.error('Failed to load match data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMatchData();

    // Listen for match change events
    const handleMatchChange = (event: Event) => {
      const customEvent = event as CustomEvent;
      if (customEvent.detail?.matchId) {
        fetchMatchData();
      }
    };

    window.addEventListener('CRIC_MATCH_CHANGE', handleMatchChange);
    return () => window.removeEventListener('CRIC_MATCH_CHANGE', handleMatchChange);
  }, [matchId]);

  if (loading) {
    return <div className="text-center text-gray-500">Loading scorecard...</div>;
  }

  if (!match) {
    return <div className="text-center text-red-500">No match data available</div>;
  }

  const strikeRate = (
    (match.currentBatsman.runs / match.currentBatsman.balls) *
    100
  ).toFixed(1);

  return (
    <div className="space-y-4">
      {/* Match Header */}
      <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
        <h3 className="text-lg font-bold text-blue-900">{match.title}</h3>
        <p className="text-sm text-blue-700">
          📍 {match.venue} • {match.status}
        </p>
      </div>

      {/* Scorecard Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Batting Team */}
        <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg">
          <h4 className="font-bold text-green-900 mb-2">🏏 {match.teams.batting.name}</h4>
          <div className="text-3xl font-bold text-green-700">
            {match.teams.batting.runs}/
            <span className="text-lg">{match.teams.batting.wickets}</span>
          </div>
          <p className="text-sm text-green-700">
            Overs: {match.teams.batting.overs}
          </p>
        </div>

        {/* Bowling Team */}
        <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-lg">
          <h4 className="font-bold text-red-900 mb-2">⚾ {match.teams.bowling.name}</h4>
          <p className="text-sm text-red-700">Bowling in progress</p>
        </div>
      </div>

      {/* Current Batsman */}
      <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
        <h4 className="font-bold text-amber-900 mb-2">Current Batsman</h4>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <p className="text-amber-700">Player</p>
            <p className="font-bold text-amber-900">{match.currentBatsman.name}</p>
          </div>
          <div>
            <p className="text-amber-700">Runs</p>
            <p className="font-bold text-amber-900">{match.currentBatsman.runs}</p>
          </div>
          <div>
            <p className="text-amber-700">Balls</p>
            <p className="font-bold text-amber-900">{match.currentBatsman.balls}</p>
          </div>
          <div>
            <p className="text-amber-700">SR</p>
            <p className="font-bold text-amber-900">{strikeRate}</p>
          </div>
          <div>
            <p className="text-amber-700">4s</p>
            <p className="font-bold text-amber-900">{match.currentBatsman.fours}</p>
          </div>
          <div>
            <p className="text-amber-700">6s</p>
            <p className="font-bold text-amber-900">{match.currentBatsman.sixes}</p>
          </div>
        </div>
      </div>

      {/* Current Bowler */}
      <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
        <h4 className="font-bold text-indigo-900 mb-2">Current Bowler</h4>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <p className="text-indigo-700">Bowler</p>
            <p className="font-bold text-indigo-900">{match.currentBowler.name}</p>
          </div>
          <div>
            <p className="text-indigo-700">Runs</p>
            <p className="font-bold text-indigo-900">{match.currentBowler.runs}</p>
          </div>
          <div>
            <p className="text-indigo-700">Wickets</p>
            <p className="font-bold text-indigo-900">{match.currentBowler.wickets}</p>
          </div>
          <div>
            <p className="text-indigo-700">Overs</p>
            <p className="font-bold text-indigo-900">{match.currentBowler.overs}</p>
          </div>
        </div>
      </div>

      {/* Recent Overs */}
      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
        <h4 className="font-bold text-gray-900 mb-2">Recent Overs</h4>
        <div className="space-y-2">
          {match.recentOvers.map((over, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className="text-xs font-bold text-gray-600 w-12">
                Over {match.teams.batting.overs - (match.recentOvers.length - idx - 1)}:
              </span>
              <div className="flex gap-1">
                {over.split(' ').map((ball, i) => (
                  <span
                    key={i}
                    className={`inline-block w-6 h-6 text-center text-xs font-bold rounded ${
                      ball === 'W'
                        ? 'bg-red-500 text-white'
                        : ball === '.'
                        ? 'bg-gray-300 text-gray-700'
                        : 'bg-green-500 text-white'
                    }`}
                  >
                    {ball}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
