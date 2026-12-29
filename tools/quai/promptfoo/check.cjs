'use strict';
// Chỉ đối chiếu báo cáo và tệp minh chứng. Không đánh giá nội dung ảnh.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const assert = require('node:assert/strict');
const pkg = path.join(process.env.QUAI_PROMPTFOO_DIR || __dirname, 'node_modules/promptfoo');
const semver = /^\d+\.\d+\.\d+$/;
const token = /^[a-z0-9-]{1,48}$/;

function reportLine(file) {
  const stat = fs.lstatSync(file);
  assert(stat.isFile() && stat.size <= 4096, 'Cần tệp JSON nhỏ, không dùng liên kết');
  let data;
  try { data = JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch { throw Error('Báo cáo JSON không hợp lệ'); }
  assert(Object.keys(data).sort().join(',') === 'environment,evidence,result,scope,version', 'Sai danh sách trường');
  const {version, environment, scope, result, evidence} = data;
  assert(typeof version === 'string' && semver.test(version), 'Sai định dạng phiên bản');
  assert([environment,scope,result].every(s => typeof s === 'string' && token.test(s)), 'Sai kiểu trường');
  assert(typeof evidence === 'string' && /^[\w-]+\.png$/.test(evidence), 'Cần tên ảnh PNG cạnh báo cáo');
  const image = path.join(path.dirname(file), evidence);
  const imgStat = fs.lstatSync(image);
  assert(imgStat.isFile() && imgStat.size > 32, 'Thiếu ảnh minh chứng');
  const fd = fs.openSync(image, 'r');
  try {
    const header = Buffer.alloc(16);
    fs.readSync(fd, header, 0, header.length, 0);
    assert.equal(header.toString('hex'), '89504e470d0a1a0a0000000d49484452', 'Không có tiêu đề PNG');
  } finally {
    fs.closeSync(fd);
  }
  return [version, environment, scope, result].join(' ');
}

function check(dir, file, expectedVersion) {
  const spec = JSON.parse(fs.readFileSync(path.join(pkg, 'package.json'), 'utf8'));
  assert.equal(spec.version, '0.128.0', 'Sai phiên bản Promptfoo');
  const sample = !file;
  const version = sample ? '14.3.0' : expectedVersion;
  assert(semver.test(version), 'Truyền đường dẫn báo cáo và phiên bản cần kiểm tra');
  const expected = version + ' chromium-emulated skin-check pass';
  const lines = sample ? [
    expected,
    version + ' iphone-real skin-check pass',
    version + ' chromium-emulated skin-check fail',
    '14.2.4 chromium-emulated skin-check pass',
  ] : [reportLine(file)];
  const config = {
    providers: ['echo'],
    prompts: ['{{report}}'],
    tests: lines.map(report => ({vars: {report}, assert: [{type:'equals',value:expected}]})),
  };
  fs.writeFileSync(path.join(dir,'checks.json'), JSON.stringify(config));
  const env = {
    HOME: dir, USERPROFILE: dir, TMPDIR: dir, TEMP: dir, TMP: dir, CI: '1',
    PROMPTFOO_DISABLE_TELEMETRY: '1', PROMPTFOO_DISABLE_UPDATE: '1',
    PROMPTFOO_DISABLE_SHARING: '1', PROMPTFOO_DISABLE_REMOTE_GENERATION: '1',
    PROMPTFOO_CONFIG_DIR: dir, NO_COLOR: '1',
  };
  const cli = spawnSync(process.execPath, [
    '--require', path.join(__dirname, 'offline.cjs'),
    path.join(pkg, spec.bin.promptfoo), 'eval', '-c', 'checks.json', '-o', 'results.json',
    '--no-cache', '--no-write',
  ], {env, cwd:dir, encoding:'utf8', timeout:90000});
  if (cli.error) throw cli.error;
  if (cli.status !== (sample ? 100 : 0)) {
    if (cli.status !== 100) console.error(cli.stderr.slice(-1200));
    throw Error('Promptfoo không đạt, mã thoát ' + cli.status);
  }
  const {results} = JSON.parse(fs.readFileSync(path.join(dir, 'results.json'),'utf8'));
  assert.equal(results.stats.errors, 0, 'Có lỗi khi chấm');
  assert.deepEqual(results.results.map(r => r.success), sample ? [true,false,false,false] : [true]);
  console.log('Promptfoo ' + spec.version + ' · echo · ' +
    (sample ? '1 mẫu đúng được nhận, 3 mẫu sai bị loại' : expected + ' · có tệp PNG'));
}

const work = fs.mkdtempSync(path.join(os.tmpdir(), 'quai-pf-'));
try {
  if (process.argv.length !== 2 && process.argv.length !== 4) throw Error('Dùng check.cjs [report.json x.y.z]');
  check(work, process.argv[2], process.argv[3]);
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
} finally {
  fs.rmSync(work, {recursive:true, force:true});
}
