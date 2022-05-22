const path = require('path');
require('dotenv').config()

const CopyPlugin = require('copy-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

const Dotenv = require('dotenv-webpack');
const dotenvInstance = new Dotenv();


module.exports = {
  mode: 'production',
  entry: {
    background: './src/background.js',
    topicScript: './src/topicScript',
    listScript: './src/listScript.js',
    popup: './src/popup.js',
    options: './src/options.js',
  },
  module: {
    rules: [
      {
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, 'css-loader'],
      },
    ],
  },
  output: {
    filename: '[name].js',
    path: path.resolve(__dirname, 'dist'),
    clean: true,
  },
  plugins: [
    new MiniCssExtractPlugin({
      filename: '[name].css',
    }),
    dotenvInstance,
    new CopyPlugin({
      patterns: [
          "src/options.html",
          "src/popup.html",
          {
            from: "src/manifest.json",
            transform(content, from) {
              return content.toString()
                .replace(/\{\{content_domain\}\}/g, process.env.CONTENT_DOMAIN);
            }
          },
      ],
    }),
  ],
};