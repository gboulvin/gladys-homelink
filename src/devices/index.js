// Device registry: one blueprint per HomeLink button (see button.js).

import { BUTTONS } from './button.js';

export const DEVICE_BLUEPRINTS = BUTTONS;

// Scene trigger keys the devices fire: each must be declared in the manifest.
export const SCENE_TRIGGER_KEYS = [...new Set(DEVICE_BLUEPRINTS.flatMap((bp) => bp.sceneTriggers))];

export function buildDiscoveredDevices(gladys) {
  return DEVICE_BLUEPRINTS.map((bp) => bp.buildDevice(gladys));
}
