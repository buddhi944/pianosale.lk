const config = {
  version: 3,
  framework: null,
  buildCommand: 'npm run build',
  outputDirectory: 'dist/client',
  functions: {
    'api/index.js': {
      runtime: 'nodejs18.x',
      memory: 1024,
      maxDuration: 10,
    },
  },
  routes: [
    {
      handle: 'filesystem',
    },
    {
      src: '^/api/(.*)$',
      dest: '/api/$1',
    },
    {
      src: '^/(.*)$',
      dest: '/api/index.js',
    },
  ],
}

export default config
