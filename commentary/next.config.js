/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  webpack: (config, options) => {
    config.plugins.push(
      new options.webpack.container.ModuleFederationPlugin({
        name: 'commentary',
        filename: 'static/chunks/remoteEntry.js',
        remotes: {},
        exposes: {
          './AICommentary': './components/AICommentary.tsx',
          './pages': './pages/index.tsx',
        },
        shared: require('./package.json').dependencies,
      })
    );
    return config;
  },
};

module.exports = nextConfig;
