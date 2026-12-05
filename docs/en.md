# HomeLink

Vehicle HomeLink buttons: garage and gate opening events

## Installation

1. In Gladys, open **Integrations**, then the external integrations store.
2. Search for **HomeLink** and click **Install**.
3. Wait for the container to start.

## Configuration

Open the **Configuration** tab, enter the email and password of your HomeLink (Gentex) account and save. The status of the cloud link is shown on the screen. The integration uses the cloud only.

## Usage

The integration creates three devices, **HomeLink button 1 to 3**, one per button of the vehicle module. Each press of a button sets its `click` state and fires the `button_pressed` scene trigger. Add them to your dashboards from **Devices**.

## Scenes and dashboards

- **Trigger** "HomeLink button pressed": filter on the button; the scene gets `{{triggerEvent.data.button}}`.
- **Action** "Check the HomeLink cloud": returns `connected` and `last_press_count`.
- **Widget** "HomeLink status": cloud connection and last press of each button.

Limitation: the HomeLink cloud client is not wired yet in this version, so the integration reports "not connected" until it is. The Gladys side (devices, trigger, action, widget) is complete and tested.

## Help

Ask on the [Gladys community forum](https://community.gladysassistant.com) or open an [issue](https://github.com/gboulvin/gladys-homelink/issues).
