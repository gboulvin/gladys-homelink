import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { validateWidgetContent } from '@gladysassistant/integration-sdk';
import { createFakeGladys } from '@gladysassistant/integration-sdk/testing';
import { handleButtonPress, resetStatus } from '../src/homelink.js';
import { HOMELINK_STATUS_WIDGET, WIDGETS, refreshWidgets } from '../src/widgets.js';

beforeEach(resetStatus);

const widget = WIDGETS[HOMELINK_STATUS_WIDGET];

test('the widget content is valid before and after a press', async () => {
  const gladys = createFakeGladys();
  assert.deepEqual(validateWidgetContent(await widget.get(gladys, {})), []);
  await handleButtonPress(gladys, 1);
  const content = await widget.get(gladys, {});
  assert.deepEqual(validateWidgetContent(content), []);
  assert.equal(typeof content.components[0].items[1].value, 'string');
});

test('refreshWidgets nudges every widget', () => {
  const gladys = createFakeGladys();
  refreshWidgets(gladys);
  assert.deepEqual(gladys.fake.widgetRefreshes, Object.keys(WIDGETS));
});
