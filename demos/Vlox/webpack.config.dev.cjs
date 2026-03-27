const path = require("path");
const webpack = require("webpack");
const HTMLWebpackPlugin = require("html-webpack-plugin");
const TsconfigPathsPlugin = require("tsconfig-paths-webpack-plugin");

const vloxDistPath = path.resolve(__dirname, "../../packages/vlox/dist");
const vloxBabylonDistPath = path.resolve(
  __dirname,
  "../../packages/vlox-babylon/dist"
);
module.exports = {
  entry: "./src/index.ts",
  mode: "development",
  output: {
    filename: "bundle.js",
    path: path.resolve("debug"),
    publicPath: "/",
  },
  plugins: [
    new HTMLWebpackPlugin({
      template: "./src/index.html",
    }),
  ],
  resolve: {
    alias: {
      "@divinevoxel/vlox": vloxDistPath,
      "@divinevoxel/vlox-babylon": vloxBabylonDistPath,
    },
    plugins: [
      new TsconfigPathsPlugin({
        configFile: "./src/tsconfig.json",
        extensions: [".ts", ".tsx", ".js", ".css"],
      }),
    ],
    extensions: [".tsx", ".ts", ".js", ".json", ".css"],
  },
  module: {
    rules: [
      {
        test: /\.wasm$/,
        type: "webassembly/async", // Use 'webassembly/sync' for synchronous modules
      },
      {
        test: /\.(png|jpe?g|gif)$/i,
        use: [
          {
            loader: "file-loader",
          },
        ],
      },
      {
        test: /\.(ts|tsx)$/,
        use: [
          {
            loader: "ts-loader",
            options: {
              compiler: "typescript",
            },
          },
        ],
      },
      {
        test: /\.html$/,
        use: "html-loader",
      },
      {
        test: /\.(js|jsx)$/,

        resolve: {
          fullySpecified: false,
        },
      },
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
    ],
  },
  devtool: "source-map",
  devServer: {
    historyApiFallback: true,
    port: process.env.PORT ? parseInt(process.env.PORT, 10) : 9007,

    server: "http",
    static: {
      directory: path.join(__dirname, "../../static"),
      publicPath: "/",
    },
    liveReload: true,
    open: false,
    hot: true,
    watchFiles: [
      path.join(__dirname, "src/**/*"),
      path.join(__dirname, "../../packages/vlox/dist/**/*"),
      path.join(__dirname, "../../packages/vlox-babylon/dist/**/*"),
    ],
    headers: {
      "Cross-Origin-Embedder-Policy": "require-corp",
      "Cross-Origin-Opener-Policy": "same-origin",
    },
  },
};
