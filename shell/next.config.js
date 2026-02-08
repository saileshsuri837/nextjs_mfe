/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  webpack: (config, options) => {
    const isServer = options.isServer;
    
    config.plugins.push(
      new options.webpack.container.ModuleFederationPlugin({
        name: 'shell',
        filename: 'static/chunks/remoteEntry.js',
        remotes: {
          scorecard: `scorecard@http://localhost:3001/_next/static/chunks/remoteEntry.js`,
          commentary: `commentary@http://localhost:3002/_next/static/chunks/remoteEntry.js`,
        },
        exposes: {
          './pages': './pages/index.tsx',
        },
        shared: {
          react: {
            singleton: true,
            requiredVersion: require('./package.json').dependencies.react,
          },
          'react-dom': {
            singleton: true,
            requiredVersion: require('./package.json').dependencies['react-dom'],
          },
        },
      })
    );
    return config;
  },
};

module.exports = nextConfig;
