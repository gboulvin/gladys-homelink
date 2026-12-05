// -----------------------------------------------------------------------------
// Scene actions, declared in the manifest `scene_actions` and keyed the same.
// The `button_pressed` TRIGGER is fired by src/homelink.js. A scene action never
// fires a scene event itself (it would loop).
// -----------------------------------------------------------------------------

import { createLogger } from '@gladysassistant/integration-sdk';
import { status } from './homelink.js';

const logger = createLogger({ name: 'scenes' });

export const SCENE_ACTIONS = {
  // Report the cloud link state so a scene can gate on it.
  async check_connection(gladys) {
    logger.info('Scene action check_connection');
    const connected = status.connected;
    await gladys.setConnectionStatus(
      connected,
      connected
        ? undefined
        : {
            en: 'Not connected to the HomeLink cloud.',
            fr: 'Non connecté au cloud HomeLink.',
            de: 'Nicht mit der HomeLink-Cloud verbunden.',
            es: 'No conectado a la nube de HomeLink.',
          },
    );
    return { connected, last_press_count: status.lastPresses.size };
  },
};
