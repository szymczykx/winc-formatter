import { execFileSync } from 'node:child_process'

for (const distribution of ['standalone', 'registry']) {
  console.log('Testing ' + distribution + ' ZIP')
  execFileSync(process.execPath, ['--test', 'test/plugin.test.mjs'], {
    stdio: 'inherit',
    env: { ...process.env, WINC_DISTRIBUTION: distribution },
  })
}
