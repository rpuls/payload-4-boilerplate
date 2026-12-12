import * as migration_20261017_160636_initial from './20261017_160636_initial';
import * as migration_20261022_202749_oauth from './20261022_202749_oauth';
import * as migration_20261127_095632_payload_4_beta_12 from './20261127_095632_payload_4_beta_12';
import * as migration_20261212_010402_row_ids from './20261212_010402_row_ids';
import * as migration_20261212_010411_payload_4_beta_14 from './20261212_010411_payload_4_beta_14';

export const migrations = [
  {
    up: migration_20261017_160636_initial.up,
    down: migration_20261017_160636_initial.down,
    name: '20261017_160636_initial',
  },
  {
    up: migration_20261022_202749_oauth.up,
    down: migration_20261022_202749_oauth.down,
    name: '20261022_202749_oauth',
  },
  {
    up: migration_20261127_095632_payload_4_beta_12.up,
    down: migration_20261127_095632_payload_4_beta_12.down,
    name: '20261127_095632_payload_4_beta_12',
  },
  {
    up: migration_20261212_010402_row_ids.up,
    down: migration_20261212_010402_row_ids.down,
    name: '20261212_010402_row_ids',
  },
  {
    up: migration_20261212_010411_payload_4_beta_14.up,
    down: migration_20261212_010411_payload_4_beta_14.down,
    name: '20261212_010411_payload_4_beta_14'
  },
];
