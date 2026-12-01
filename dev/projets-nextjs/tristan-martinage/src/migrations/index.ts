import * as migration_20261129_203239_initial from './20261129_203239_initial';
import * as migration_20261130_211859_add_phone from './20261130_211859_add_phone';

export const migrations = [
  {
    up: migration_20261129_203239_initial.up,
    down: migration_20261129_203239_initial.down,
    name: '20261129_203239_initial',
  },
  {
    up: migration_20261130_211859_add_phone.up,
    down: migration_20261130_211859_add_phone.down,
    name: '20261130_211859_add_phone'
  },
];
