import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { createFakeGladys } from '@gladysassistant/integration-sdk/testing';
import { DEVICE_BLUEPRINTS, buildDiscoveredDevices } from '../src/devices/index.js';
import {
  BUTTON_PRESSED_TRIGGER,
  handleButtonPress,
  resetStatus,
  startCloud,
} from '../src/homelink.js';
import { SCENE_ACTIONS } from '../src/scenes.js';
import { normalizeConfig } from '../src/config.js';

beforeEach(resetStatus);

test('every feature carries name, min, max, read_only and has_feedback', () => {
  const gladys = createFakeGladys();
  const devices = buildDiscoveredDevices(gladys);
  assert.equal(devices.length, DEVICE_BLUEPRINTS.length);
  for (const feature of devices.flatMap((d) => d.features)) {
    for (const key of ['name', 'min', 'max', 'read_only', 'has_feedback']) {
      assert.notEqual(feature[key], undefined, `${feature.external_id}.${key}`);
    }
  }
});

test('a press publishes the click state and one button_pressed event', async () => {
  const gladys = createFakeGladys();
  assert.equal(await handleButtonPress(gladys, 2), true);
  const device = DEVICE_BLUEPRINTS[1].buildDevice(gladys);
  assert.equal(gladys.fake.lastState(device.features[0].external_id), 1);
  assert.deepEqual(gladys.fake.sceneEvents, [
    { key: BUTTON_PRESSED_TRIGGER, data: { device: device.external_id, button: '2' } },
  ]);
});

test('an unknown button fires nothing', async () => {
  const gladys = createFakeGladys();
  assert.equal(await handleButtonPress(gladys, 9), false);
  assert.equal(gladys.fake.sceneEvents.length, 0);
});

test('startCloud forwards the client presses and reports the status', async () => {
  const gladys = createFakeGladys();
  let onPress;
  const cloud = await startCloud(
    gladys,
    normalizeConfig({ email: 'a@b.c', password: 'x' }),
    async (opts) => {
      onPress = opts.onPress;
      return { stop() {} };
    },
  );
  assert.equal(cloud.connected, true);
  await onPress(1);
  assert.equal(gladys.fake.sceneEvents.length, 1);
});

test('startCloud without credentials or with a failing client is disconnected', async () => {
  const gladys = createFakeGladys();
  assert.equal((await startCloud(gladys, normalizeConfig())).reason, 'missing_credentials');
  const failing = await startCloud(gladys, normalizeConfig({ email: 'a@b.c', password: 'x' }));
  assert.equal(failing.reason, 'connection_failed');
});

test('check_connection reports the link state', async () => {
  const gladys = createFakeGladys();
  assert.deepEqual(await SCENE_ACTIONS.check_connection(gladys, {}), {
    connected: false,
    last_press_count: 0,
  });
  assert.equal(gladys.fake.connectionStatus.connected, false);
});
