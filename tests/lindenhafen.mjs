import {existsSync, readFileSync} from 'node:fs'

// Prefer the shipped example over a generated local copy. The project kit and
// the standalone Git checkout keep it in different locations.
const sample = ['../Examples/', 'Unreal/UE59/LevelBox/Examples/', '']
  .map(folder => folder + 'Lindenhafen.levelbox.json')
  .find(path => existsSync(path))

if (!sample) throw Error('Missing Lindenhafen example. Run the demo build or restore the project kit.')
export const lindenhafen = readFileSync(sample, 'utf8')
