import { copyFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
execFileSync(process.execPath, [
  require.resolve('uglify-js/bin/uglifyjs'),
  'assets/js/plugins/jquery.greedy-navigation.js',
  'assets/js/_main.js',
  'assets/js/theme.js',
  '-c', '-m', '-o', 'assets/js/main.min.js'
], { stdio: 'inherit' });
copyFileSync(require.resolve('jquery/dist/jquery.min.js'), 'assets/js/jquery.min.js');
