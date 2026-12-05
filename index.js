// -----------------------------------------------------------------------------
// Entry point of the Gladys external integration.
//
// Role of this file: wire the SDK to the device catalog (src/devices/). It holds
// NO hardware logic: all the control "work" lives in the device modules. This
// file only:
//   1. instantiates the SDK (connection, auth, reconnection: handled for you);
//   2. registers the event handlers BEFORE connect();
//   3. connects and publishes the discovered devices.
//
// Environment variables provided by the Gladys supervisor to the container:
//   - GLADYS_HOST_API_URL         (host API URL)
//   - GLADYS_INTEGRATION_TOKEN    (integration-scoped JWT)
//   - GLADYS_INTEGRATION_SELECTOR (integration identifier)
// The SDK reads them automatically: `new GladysIntegration()` is enough.
// -----------------------------------------------------------------------------

import { GladysIntegration, logger } from '@gladysassistant/integration-sdk';
import { normalizeConfig } from './src/config.js';
import { buildDiscoveredDevices } from './src/devices/index.js';
import { startCloud } from './src/homelink.js';
import { SCENE_ACTIONS } from './src/scenes.js';
import { WIDGETS, refreshWidgets } from './src/widgets.js';

const gladys = new GladysIntegration();

let config = normalizeConfig();
let cloud = { stop() {} };

// Discovery: Gladys asks for the list of devices.
gladys.onScanRequest(async () => {
  await gladys.publishDiscoveredDevices(buildDiscoveredDevices(gladys));
});

// The buttons are read-only: nothing to set, poll or identify.

// Scene actions (manifest `scene_actions`).
for (const [actionKey, handler] of Object.entries(SCENE_ACTIONS)) {
  gladys.onSceneAction(actionKey, (fields) => handler(gladys, { fields, config }));
}

// Dashboard widgets (manifest `widgets`).
for (const [widgetKey, widget] of Object.entries(WIDGETS)) {
  gladys.onWidgetGet(widgetKey, (request) => widget.get(gladys, { ...request, config }));
}

// (Re)start the cloud link and report its status in the Configuration screen.
async function connectCloud() {
  cloud.stop();
  cloud = await startCloud(gladys, config);
  if (cloud.connected) {
    await gladys.setConnectionStatus(true);
  } else {
    const reasons = {
      missing_credentials: {
        en: 'Enter your HomeLink account email and password.',
        fr: 'Saisissez l’e-mail et le mot de passe de votre compte HomeLink.',
        de: 'Geben Sie E-Mail und Passwort Ihres HomeLink-Kontos ein.',
        es: 'Introduce el correo y la contraseña de tu cuenta HomeLink.',
      },
      connection_failed: {
        en: 'Could not connect to the HomeLink cloud, check the logs.',
        fr: 'Connexion au cloud HomeLink impossible, consultez les logs.',
        de: 'Verbindung zur HomeLink-Cloud fehlgeschlagen, siehe Logs.',
        es: 'No se pudo conectar a la nube HomeLink, revisa los logs.',
      },
    };
    await gladys.setConnectionStatus(false, reasons[cloud.reason]);
  }
  refreshWidgets(gladys);
}

gladys.onConfigUpdated(async (newConfig) => {
  config = normalizeConfig(newConfig);
  await connectCloud();
});

// --- Connection lifecycle ----------------------------------------------------
// The SDK itself logs the WebSocket lifecycle (connections, disconnections,
// reconnection attempts) under the `gladys-sdk` name: no need to log it again
// here, these handlers only run the integration's own (re)initialization.
gladys.on('connected', async () => {
  try {
    config = normalizeConfig(await gladys.getConfig());
    await gladys.publishDiscoveredDevices(buildDiscoveredDevices(gladys));
    await connectCloud();
  } catch (err) {
    logger.error('Post-connection initialization failed', err);
    await gladys
      .setConnectionStatus(false, {
        en: 'Initialization failed, check the integration logs.',
        fr: "L'initialisation a échoué, consultez les logs de l'intégration.",
      })
      .catch(() => {});
  }
});

gladys.on('disconnected', () => cloud.stop());

gladys.handleShutdown((signal) => {
  logger.info(`Received ${signal} -> graceful shutdown`);
  cloud.stop();
});

logger.info('Starting the HomeLink integration...');
gladys.connect().catch((err) => {
  logger.error('Initial connection failed', err);
  process.exit(1);
});
