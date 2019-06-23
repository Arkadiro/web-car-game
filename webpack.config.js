const path = require('path');

//TODO: -add prebid code challenge to npm to init it like prebid.js (commented code)
//      -split main bundle to 240kb bundles
//      -add lazy loading
//      -add polyfills to make code unibrowser


// const options = require('prebid.js/.babelrc.js');
// options.plugins[0] = [options.plugins[0], {
//   globalVarName: 'pbjs'
// }];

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
      // {
      //   test: /.js$/,
      //   include: new RegExp(`\\${path.sep}prebid\.js`),
      //   use: {
      //     loader: 'babel-loader',
      //     // presets and plugins for Prebid.js must be manually specified separate from your other babel rule.
      //     // this can be accomplished by requiring prebid's .babelrc.js file (requires Babel 7 and Node v8.9.0+)
      //     options: require('prebid.js/.babelrc.js')
      //   }
      // }
    ]
  },

}
