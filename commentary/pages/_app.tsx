import { useEffect } from 'react';
import type { AppProps } from 'next/app';
import Link from 'next/link';
import '../styles/globals.css';

function ErrorBoundary({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      console.error('Caught error:', event.error);
    };

    window.addEventListener('error', handleError);

    return () => {
      window.removeEventListener('error', handleError);
    };
  }, []);

  return <>{children}</>;
}

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ErrorBoundary>
      <nav className="bg-purple-800 text-white p-4 shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between">
          <h1 className="text-2xl font-bold">CricMesh</h1>
          <div className="space-x-4">
            <Link legacyBehavior href="http://localhost:3000">
              <a className="hover:underline">Shell</a>
            </Link>
            <Link legacyBehavior href="http://localhost:3001">
              <a className="hover:underline">Scorecard</a>
            </Link>
            <Link legacyBehavior href="http://localhost:3002">
              <a className="hover:underline">Commentary</a>
            </Link>
          </div>
        </div>
      </nav>
      <Component {...pageProps} />
    </ErrorBoundary>
  );
}
