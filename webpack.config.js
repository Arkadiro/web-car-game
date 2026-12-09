const path = require('path');

const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = (env, { mode = 'development' }) => ({
  mode,

  entry: './src/app.js',

  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
    clean: true
  },

  devtool: 'source-map',

  // Phaser целиком весит несколько мегабайт — это норма для игры
  performance: {
    hints: false
  },

  cache: mode === 'development' ? { type: 'filesystem' } : false,

  devServer: {
    static: [
      {
        directory: path.resolve(__dirname, 'public')
      }
    ],
    port: 5500,
    hot: true
  },

  plugins: [
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, 'public/index.html')
    }),
    new CopyPlugin({
      patterns: [
        {
          from: path.resolve(__dirname, 'public'),
          to: '.',
          globOptions: {
            // index.html генерирует HtmlWebpackPlugin
            ignore: ['**/index.html']
          }
        }
      ]
    })
  ]
});
