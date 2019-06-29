const path = require('path');

module.exports = {

  context: path.resolve(__dirname, 'src'),

  entry: './app.js',

  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist')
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

}
