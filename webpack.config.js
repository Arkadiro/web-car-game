const path = require('path');

const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {

  context: path.resolve(__dirname, 'src'),

  entry: './app.js',

  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist')
  },

  devServer: {
    contentBase: path.resolve(__dirname, 'dist'),
    index: 'index.html',
    port: 5500
  },

  module: {

    rules: [
      {
        test: /\.m?js$/,
        exclude: /(node_modules)/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [
              '@babel/preset-env',
            ]
          },
          // options
        }
      },
    ]
  },

  plugins: [
    new HtmlWebpackPlugin()
  ]

}
