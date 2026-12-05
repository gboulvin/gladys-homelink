# HomeLink

Boutons HomeLink du véhicule : événements d’ouverture garage et portail

## Installation

1. Dans Gladys, ouvrez **Intégrations**, puis la boutique des intégrations externes.
2. Cherchez **HomeLink** et cliquez sur **Installer**.
3. Attendez le démarrage du conteneur.

## Configuration

Ouvrez l’onglet **Configuration**, saisissez l’e-mail et le mot de passe de votre compte HomeLink (Gentex) puis enregistrez. L’état de la liaison cloud s’affiche à l’écran. L’intégration utilise uniquement le cloud.

## Utilisation

L’intégration crée trois appareils, **Bouton HomeLink 1 à 3**, un par bouton du module du véhicule. Chaque appui positionne l’état `click` et déclenche le déclencheur de scène `button_pressed`. Ajoutez-les à vos tableaux de bord depuis **Appareils**.

## Scènes et tableaux de bord

- **Déclencheur** « Bouton HomeLink pressé » : filtre sur le bouton ; la scène reçoit `{{triggerEvent.data.button}}`.
- **Action** « Vérifier le cloud HomeLink » : renvoie `connected` et `last_press_count`.
- **Widget** « État HomeLink » : connexion au cloud et dernier appui de chaque bouton.

Limite : le client du cloud HomeLink n’est pas encore branché dans cette version ; l’intégration indique « non connecté » tant qu’il ne l’est pas. Le côté Gladys (appareils, déclencheur, action, widget) est complet et testé.

## Aide

Posez la question sur le [forum Gladys](https://community.gladysassistant.com) ou ouvrez une [issue](https://github.com/gboulvin/gladys-homelink/issues).
