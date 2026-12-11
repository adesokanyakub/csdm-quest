// Installs the app with the Now SDK, then sets the game domain (domain separation) on the instance.
//   pnpm run deploy                 install, using the SDK's default auth profile
//   pnpm run deploy -- --auth <a>   install with auth profile <a>
// Every `now-sdk install` writes the property x_1925408_csdmgame.domain back to its packaged value (empty).
// If CSDMQUEST_DOMAIN is set (in the environment or in the local, git-ignored .env file), this script then sets
// the property to it: the sys_id of the domain that game data is created in. Leave it unset on an instance
// without domain separation.
import {spawnSync} from 'node:child_process';
import {existsSync, readFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const project = join(dirname(fileURLToPath(import.meta.url)), '..');
const sdk = join(project, 'node_modules', '@servicenow', 'sdk', 'bin', 'index.js');
if (!existsSync(sdk)) {
  console.error('Now SDK not found: run pnpm install first.');
  process.exit(1);
}
const args = process.argv.slice(2);
const authAt = args.indexOf('--auth');
const auth = authAt > -1 && args[authAt + 1] ? ['--auth', args[authAt + 1]] : [];

const run = cmd => {
  const r = spawnSync(process.execPath, [sdk, ...cmd, ...auth], {cwd: project, stdio: 'inherit'});
  if (r.status !== 0) process.exit(r.status || 1);
};

function setting(name) {
  if (process.env[name]) return process.env[name].trim();
  const env = join(project, '.env');
  if (!existsSync(env)) return '';
  const line = readFileSync(env, 'utf8')
    .split(/\r?\n/)
    .find(l => l.startsWith(name + '='));
  return line ? line.slice(name.length + 1).trim().replace(/^["']|["']$/g, '') : '';
}

run(['install']);

const domain = setting('CSDMQUEST_DOMAIN');
if (!domain) {
  console.log('CSDMQUEST_DOMAIN is not set: game data is created in each player\'s own domain.');
  process.exit(0);
}
if (!/^[0-9a-f]{32}$/.test(domain)) {
  console.error('CSDMQUEST_DOMAIN must be the 32-character sys_id of a domain.');
  process.exit(1);
}
const script =
  "var p=new GlideRecord('sys_properties');" +
  "if(p.get('name','x_1925408_csdmgame.domain')){" +
  `p.setValue('value','${domain}');p.update();gs.info('CSDM Quest game domain set: '+gs.getProperty('x_1925408_csdmgame.domain'));}` +
  "else{gs.error('CSDM Quest: property x_1925408_csdmgame.domain not found');}";
run(['exec', script, '--scope', 'x_1925408_csdmgame', '--reason', 'Set the CSDM Quest game domain after install']);
