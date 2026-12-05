# HomeLink

HomeLink-Tasten im Fahrzeug: Ereignisse für Garagentor und Einfahrt

## Installation

1. Öffnen Sie in Gladys **Integrationen** und den Store für externe Integrationen.
2. Suchen Sie **HomeLink** und klicken Sie auf **Installieren**.
3. Warten Sie, bis der Container gestartet ist.

## Konfiguration

Öffnen Sie den Tab **Konfiguration**, geben Sie E-Mail und Passwort Ihres HomeLink-Kontos (Gentex) ein und speichern Sie. Der Status der Cloud-Verbindung wird angezeigt. Die Integration nutzt nur die Cloud.

## Verwendung

Die Integration legt drei Geräte an, **HomeLink-Taste 1 bis 3**, eine pro Taste des Fahrzeugmoduls. Jeder Tastendruck setzt den Zustand `click` und löst den Szenen-Auslöser `button_pressed` aus. Fügen Sie sie unter **Geräte** zu Ihren Dashboards hinzu.

## Szenen und Dashboards

- **Auslöser** „HomeLink-Taste gedrückt“: Filter nach Taste; die Szene erhält `{{triggerEvent.data.button}}`.
- **Aktion** „HomeLink-Cloud prüfen“: liefert `connected` und `last_press_count`.
- **Widget** „HomeLink-Status“: Cloud-Verbindung und letzter Druck jeder Taste.

Einschränkung: Der HomeLink-Cloud-Client ist in dieser Version noch nicht angebunden, die Integration meldet daher „nicht verbunden“. Die Gladys-Seite (Geräte, Auslöser, Aktion, Widget) ist vollständig und getestet.

## Hilfe

Fragen Sie im [Gladys-Forum](https://community.gladysassistant.com) oder öffnen Sie ein [Issue](https://github.com/gboulvin/gladys-homelink/issues).
