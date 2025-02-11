const path = require('path');

module.exports = {
  entry: './src/tile_rules.ts',
  mode: 'development',
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: 'ts-loader',
        exclude: ['/node_modules/']
      }
    ],
  },
  resolve: {
    extensions: ['.tsx', '.ts', '.js', '.map'],
  },
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
    library: 'tile_rules'
  },
};