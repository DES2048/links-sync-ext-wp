const path = require('path');
require('dotenv').config()

const CopyPlugin = require('copy-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

const Dotenv = require('dotenv-webpack');
const dotenvInstance = new Dotenv();


module.exports = {
  devtool: "source-map",
  mode: 'production',
  entry: {
    background: './src/background.ts',
    topicScript: './src/topicScript.ts',
    listScript: './src/listScript.ts',
    popup: './src/Popup/index.tsx',
    options: './src/options/index.tsx',
  },
  module: {
    rules: [
      {
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, 'css-loader'],
      },
      {
        test: /\.tsx?$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
    ],
  },
  resolve: {
    extensions: ['.tsx', '.ts', '.js'],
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
          "src/options/options.html",
          "src/Popup/popup.html",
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