module.exports = api => {
  api.cache(true);
  const plugins = [];
  //change to 'production' to check if this is working in 'development' mode
  if (
    process.env.NODE_ENV === 'production' ||
    process.env.BABEL_ENV === 'production'
  ) {
    plugins.push(['transform-remove-console', {exclude: ['error', 'warn']}]);
  }

  // plugins.push(['module:react-native-dotenv', {
  //   'moduleName': '@env',
  //   'path': '.env',
  //   'blocklist': null,
  //   'allowlist': null,
  //   'safe': false,
  //   'allowUndefined': true
  // }]);

  plugins.push([
    'module-resolver',
    {
      root: ['./src'],
      alias: {
        assets: './src/assets',
        components: './src/components',
        routes: './src/routes/',
        screens: './src/screens',
        services: './src/services',
        store: './src/store',
        utils: './src/utils',
      },
    },
  ]);

  plugins.push(['react-native-reanimated/plugin']);

  return {
    presets: ['module:metro-react-native-babel-preset'],
    plugins,
  };
};
