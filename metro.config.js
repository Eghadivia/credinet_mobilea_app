const path = require("path");
const { getDefaultConfig } = require("@react-native/metro-config");

const config = getDefaultConfig(__dirname);
const { transformer, resolver } = config;

config.transformer = {
  ...transformer,
  babelTransformerPath: require.resolve(
    "react-native-svg-transformer/react-native",
  ),
};

config.resolver = {
  ...resolver,
  // assetExts: resolver.assetExts.filter((ext) => ext !== 'svg'),

  // Ensure 'mp4' is preserved in assetExts while 'svg' is filtered out
  assetExts: [...resolver.assetExts.filter((ext) => ext !== "svg"), "mp4"],
  sourceExts: [...resolver.sourceExts, "svg"],
  extraNodeModules: {
    "@": path.resolve(__dirname, "src"),
  },
};

module.exports = config;
