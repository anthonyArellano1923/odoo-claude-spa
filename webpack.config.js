const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = (env, argv) => {
  const isDev = argv.mode === 'development';

  return {
    entry: './src/index.jsx',
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: isDev ? '[name].js' : '[name].[contenthash:8].js',
      publicPath: isDev ? '/' : './',
      clean: true,
    },
    resolve: {
      extensions: ['.jsx', '.js'],
    },
    module: {
      rules: [
        {
          test: /\.(js|jsx)$/,
          exclude: /node_modules/,
          use: {
            loader: 'babel-loader',
          },
        },
        {
          test: /\.css$/,
          use: [
            isDev ? 'style-loader' : MiniCssExtractPlugin.loader,
            'css-loader',
          ],
        },
        {
          test: /\.(woff2?|ttf|eot)$/,
          type: 'asset/resource',
        },
        {
          test: /\.(png|jpg|jpeg|gif|svg)$/,
          type: 'asset/resource',
        },
      ],
    },
    plugins: [
      new HtmlWebpackPlugin({
        template: './src/template.html',
        title: 'Odoo + Claude — El ERP que aprende a pensar',
        meta: {
          viewport: 'width=device-width, initial-scale=1',
          description:
            'Análisis técnico de la integración entre Odoo y Claude: arquitectura, automatización empresarial, IA nativa en Odoo 19 y el protocolo MCP.',
          'theme-color': '#1a1b2e',
        },
      }),
      ...(isDev
        ? []
        : [
            new MiniCssExtractPlugin({
              filename: '[name].[contenthash:8].css',
            }),
          ]),
    ],
    devServer: {
      port: 8080,
      hot: true,
      historyApiFallback: true,
    },
    devtool: isDev ? 'eval-source-map' : false,
    performance: {
      hints: isDev ? false : 'warning',
    },
  };
};
