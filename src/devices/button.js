// -----------------------------------------------------------------------------
// Device type: HOMELINK BUTTON. One device per button of the vehicle module
// (garage door, gate...), a `button` / `click` feature set to 1 on each press.
// -----------------------------------------------------------------------------

import { DEVICE_FEATURE_CATEGORIES, DEVICE_FEATURE_TYPES } from '@gladysassistant/integration-sdk';

// HomeLink modules have 3 buttons.
export const BUTTON_COUNT = 3;

const DEVICE_TYPE = 'homelink-button';
const FEATURE = { CLICK: 'click' };

// Platform ids are the button numbers: stable, never a user label.
const makeBlueprint = (number) => ({
  key: `${DEVICE_TYPE}-${number}`,
  number,
  sceneTriggers: ['button_pressed'],

  deviceExternalId(gladys) {
    return gladys.externalIds(DEVICE_TYPE, `${number}`).device;
  },

  buildDevice(gladys) {
    const ids = gladys.externalIds(DEVICE_TYPE, `${number}`);
    return {
      name: `HomeLink button ${number}`,
      external_id: ids.device,
      features: [
        {
          name: `Button ${number}`,
          external_id: ids.feature(FEATURE.CLICK),
          category: DEVICE_FEATURE_CATEGORIES.BUTTON,
          type: DEVICE_FEATURE_TYPES.BUTTON.CLICK,
          min: 0,
          max: 1,
          read_only: true,
          has_feedback: false,
          keep_history: true,
        },
      ],
    };
  },
});

export const BUTTONS = Array.from({ length: BUTTON_COUNT }, (_, i) => makeBlueprint(i + 1));

export const buttonBlueprint = (number) => BUTTONS.find((bp) => bp.number === number);
