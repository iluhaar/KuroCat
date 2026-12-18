import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

// npm version updates package.json and package-lock.json before this hook.
const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const changes = new Map();

function update(path, pattern) {
  const text = readFileSync(path, 'utf8');
  if (!pattern.test(text)) throw new Error(`Missing package version in ${path}`);
  changes.set(path, text.replace(pattern, (_, prefix) => `${prefix}"${version}"`));
}

update('src-tauri/tauri.conf.json', /^(  "version": )"[^"]+"/m);
for (const [dir, name] of [['src-tauri', 'kuro-cat-pet'], ['src-kylin', 'kurocat-kylin']]) {
  update(`${dir}/Cargo.toml`, /(^\[package\][^\[]*?^version = )"[^"]+"/m);
  update(`${dir}/Cargo.lock`, new RegExp(`(^name = "${name}"\\r?\\nversion = )"[^"]+"`, 'm'));
}

for (const [path, text] of changes) writeFileSync(path, text);
execFileSync('git', ['add', '--', ...changes.keys()]);
