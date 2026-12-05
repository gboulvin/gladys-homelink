// -----------------------------------------------------------------------------
// Dashboard widget: connection and last press of each HomeLink button.
// -----------------------------------------------------------------------------

import { createLogger, WIDGET_COLORS } from '@gladysassistant/integration-sdk';
import { BUTTONS } from './devices/button.js';
import { status } from './homelink.js';

const logger = createLogger({ name: 'widgets' });

export const HOMELINK_STATUS_WIDGET = 'homelink_status';

const NEVER = {
  en: 'No press yet',
  fr: 'Aucun appui',
  de: 'Noch nicht gedrückt',
  es: 'Sin pulsaciones',
};

export const WIDGETS = {
  [HOMELINK_STATUS_WIDGET]: {
    async get(gladys) {
      logger.debug(`onWidgetGet <- ${HOMELINK_STATUS_WIDGET}`);
      return {
        ttl_seconds: 60,
        components: [
          {
            type: 'status',
            items: [
              {
                label: {
                  en: 'HomeLink cloud',
                  fr: 'Cloud HomeLink',
                  de: 'HomeLink-Cloud',
                  es: 'Nube HomeLink',
                },
                icon: 'cloud',
                value: status.connected
                  ? { en: 'Connected', fr: 'Connecté', de: 'Verbunden', es: 'Conectado' }
                  : {
                      en: 'Disconnected',
                      fr: 'Déconnecté',
                      de: 'Getrennt',
                      es: 'Desconectado',
                    },
                color: status.connected ? WIDGET_COLORS.SUCCESS : WIDGET_COLORS.DANGER,
              },
              ...BUTTONS.map((bp) => {
                const last = status.lastPresses.get(bp.number);
                return {
                  label: bp.buildDevice(gladys).name,
                  icon: 'door-open',
                  value: last ?? NEVER,
                  color: last ? WIDGET_COLORS.INFO : WIDGET_COLORS.NEUTRAL,
                };
              }),
            ],
          },
        ],
      };
    },
  },
};

/** Ask the core to re-pull every widget now (after a press or a reconnection). */
export function refreshWidgets(gladys) {
  for (const key of Object.keys(WIDGETS)) {
    gladys.requestWidgetRefresh(key);
  }
}
