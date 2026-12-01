# Golf
## Distancias (`distancias.html`)

App aparte para medir distancias en la cancha con el GPS del teléfono:

- Hoyo actual, largo del hoyo según la salida que jugás (azul, blanca, amarilla o roja).
- Distancia a las banderas roja (adelante), blanca (centro) y azul (atrás) del green.
- Botón GOLPE: marca dónde le pegaste y muestra las yardas del tiro mientras caminás.
- Cambio de hoyo automático al llegar a la salida del hoyo siguiente.
- Engranaje arriba a la derecha: cargar un campo (salida de blancas y centro del green de cada hoyo) y compartirlo por link.

### Campos compartidos (Firebase)

Distancias guarda los campos en Firestore, igual que la app HD interna, pero en un proyecto de Firebase aparte.
Mientras `golf-firebase.js` tenga `null`, los campos quedan sólo en cada teléfono.

1. En https://console.firebase.google.com crear el proyecto (por ejemplo `hd-golf`).
2. Firestore Database → Crear base de datos (modo producción, región `southamerica-east1`).
3. Reglas: pegar el contenido de `firestore.rules` y Publicar.
4. Configuración del proyecto → Tus apps → Web (`</>`): copiar el `firebaseConfig` a `golf-firebase.js`.
