const revision = require('child_process')
  .execSync('git rev-parse --abbrev-ref HEAD')
  .toString()
  .trim();

const sonarqubeScanner = require('sonarqube-scanner');
sonarqubeScanner(
  {
    serverUrl: 'http://10.10.0.42:9000',
    projectKey: 'Tricard-Mobile',
    projectName: 'Tricard-Mobile',
    token: 'f94c9b09e0db3e6ff68891cb153bc3e15e5d1785',
    options: Object.assign(
      {},
      {
        // 'sonar.javascript.node.maxspace': '8192',
        'sonar.sources': 'src',
        'sonar.exclusions':
          'src/assets/**, src/**/*.test.js, src/**/styles.js, src src/**/validationSchema.js, src/**/initialValues.js, src/routes/*.js, src/components/Auth/Biometric/*.js, src/components/App/Screens/Home/HomeBanners/*.js',
        // 'sonar.javascript.lcov.reportPaths': './coverage/lcov.info',
        // 'sonar.eslint.eslintpath': './eslintrc.js',
        // 'sonar.eslint.eslintconfigpath': './eslintrc.js',
        // 'sonar.branch.name': 'master',
      },
      revision !== 'HEAD' ? {'sonar.branch.name': revision} : {},
    ),
  },
  () => process.exit(),
);
