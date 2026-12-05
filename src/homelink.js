// -----------------------------------------------------------------------------
// HomeLink state and cloud link.
//
// A vehicle's HomeLink module has up to 3 buttons (garage door, gate...). The
// cloud tells us when one is pressed: `handleButtonPress` turns that into a
// device state and a scene event. The cloud client itself is injected
// (`createClient`), so the Gladys side is tested without any network.
// -----------------------------------------------------------------------------

import { createLogger } from '@gladysassistant/integration-sdk';
import { BUTTON_COUNT, buttonBlueprint } from './devices/button.js';

const logger = createLogger({ name: 'homelink' });

// Scene trigger key declared in the manifest. Keys are forever.
export const BUTTON_PRESSED_TRIGGER = 'button_pressed';

// Runtime status shown by the widget. In memory only: nothing sensitive.
export const status = { connected: false, lastPresses: new Map() };

export function resetStatus() {
  status.connected = false;
  status.lastPresses = new Map();
}

/**
 * A HomeLink button was pressed in the vehicle: publish the click and fire the
 * `button_pressed` scene event (one event per press, never per poll).
 */
export async function handleButtonPress(gladys, button, now = new Date()) {
  const blueprint = buttonBlueprint(button);
  if (!blueprint) {
    logger.warn(`Ignoring a press of unknown button ${button}`);
    return false;
  }
  const device = blueprint.buildDevice(gladys);
  status.lastPresses.set(button, now.toISOString());
  await gladys.publishState(device.features[0].external_id, 1);
  await gladys.publishSceneEvent(BUTTON_PRESSED_TRIGGER, {
    device: device.external_id,
    button: `${button}`,
  });
  return true;
}

/**
 * Default cloud client factory.
 *
 * The Gentex HomeLink cloud protocol is not wired yet: this factory fails
 * loudly instead of pretending to be connected. Replace it with a client that
 * calls `onPress(buttonNumber)` for each press and returns `{ stop() }`.
 */
export async function defaultCreateClient() {
  throw new Error('The HomeLink cloud client is not implemented yet');
}

/**
 * Connect to the cloud and forward the button presses to Gladys.
 * Resolves `{ connected, stop }`; never throws (the status says why).
 */
export async function startCloud(gladys, config, createClient = defaultCreateClient) {
  status.connected = false;
  if (!config.email || !config.password) {
    return { connected: false, reason: 'missing_credentials', stop() {} };
  }
  try {
    const client = await createClient({
      email: config.email,
      password: config.password,
      onPress: (button) =>
        handleButtonPress(gladys, Number(button)).catch((err) =>
          logger.error('Button press handling failed', err),
        ),
    });
    status.connected = true;
    return { connected: true, stop: () => client?.stop?.() };
  } catch (err) {
    // Never log the credentials, only the reason.
    logger.error('HomeLink cloud connection failed', err);
    return { connected: false, reason: 'connection_failed', stop() {} };
  }
}

export { BUTTON_COUNT };
