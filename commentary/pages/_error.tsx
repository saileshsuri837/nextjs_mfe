import { NextPageContext } from 'next';
import Link from 'next/link';

function Error({ statusCode }: { statusCode: number }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-purple-900 to-purple-700 text-white p-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4">{statusCode || 500}</h1>
        <h2 className="text-3xl font-semibold mb-6">
          {statusCode === 404 ? 'Page Not Found' : 'Something Went Wrong'}
        </h2>
        <p className="text-lg mb-8 text-purple-100">
          {statusCode === 404
            ? 'The page you are looking for does not exist.'
            : 'Sorry, something went wrong. Please try again later.'}
        </p>
        <Link legacyBehavior href="http://localhost:3000">
          <a className="bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 px-6 rounded transition">
            Go to Home
          </a>
        </Link>
      </div>
    </div>
  );
}

Error.getInitialProps = ({ res, err }: NextPageContext) => {
  const statusCode = res?.statusCode || err?.statusCode || 500;
  if (res) {
    res.statusCode = statusCode;
  }
  return { statusCode };
};

export default Error;