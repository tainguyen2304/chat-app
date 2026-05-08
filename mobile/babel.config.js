module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // Alias "@/..." to "src/..." to avoid deep relative imports as the codebase scales.
      [
        'module-resolver',
        {
          root: ['./'],
          alias: {
            '@': './src',
          },
          extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
        },
      ],
      // Must be last. Reanimated uses a Babel plugin to move worklets off the JS thread.
      'react-native-reanimated/plugin',
    ],
  };
};
