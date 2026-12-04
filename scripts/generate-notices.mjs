import {readdirSync, readFileSync, writeFileSync} from 'fs'
import {join} from 'path'
import yaml from 'js-yaml'

const licensesDir = join('.licenses', 'npm')
const output = join('dist', 'THIRD_PARTY_NOTICES.txt')

const sections = readdirSync(licensesDir)
  .filter(file => file.endsWith('.dep.yml'))
  .sort()
  .map(file => {
    const dep = yaml.load(readFileSync(join(licensesDir, file), 'utf8'))
    const texts = (dep.licenses || [])
      .filter(license => license.text)
      .map(license => license.text.trimEnd())
    return [`${dep.name} ${dep.version} (${dep.license})`, ...texts].join(
      '\n\n'
    )
  })

writeFileSync(
  output,
  `Third-party notices for the bundled dist/index.js.\n\n${sections.join('\n\n' + '-'.repeat(72) + '\n\n')}\n`
)
