# HomeLink

Botones HomeLink del vehículo: eventos de apertura de garaje y portón

## Instalación

1. En Gladys, abre **Integraciones** y la tienda de integraciones externas.
2. Busca **HomeLink** y pulsa **Instalar**.
3. Espera a que arranque el contenedor.

## Configuración

Abre la pestaña **Configuración**, introduce el correo y la contraseña de tu cuenta HomeLink (Gentex) y guarda. El estado del enlace con la nube se muestra en pantalla. La integración solo usa la nube.

## Uso

La integración crea tres dispositivos, **Botón HomeLink 1 a 3**, uno por botón del módulo del vehículo. Cada pulsación establece el estado `click` y activa el disparador de escena `button_pressed`. Añádelos a tus paneles desde **Dispositivos**.

## Escenas y paneles

- **Disparador** «Botón HomeLink pulsado»: filtro por botón; la escena recibe `{{triggerEvent.data.button}}`.
- **Acción** «Comprobar la nube HomeLink»: devuelve `connected` y `last_press_count`.
- **Widget** «Estado HomeLink»: conexión a la nube y última pulsación de cada botón.

Limitación: el cliente de la nube HomeLink aún no está conectado en esta versión, por lo que la integración indica «no conectado». El lado Gladys (dispositivos, disparador, acción, widget) está completo y probado.

## Ayuda

Pregunta en el [foro de Gladys](https://community.gladysassistant.com) o abre una [issue](https://github.com/gboulvin/gladys-homelink/issues).
