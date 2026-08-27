# Task List Server

## ¿Qué es mi producto y para qué sirve?

**Task List Server** es el motor que hace funcionar una aplicación de lista de
tareas.

Piensa en una tienda: hay un mostrador donde el cliente pide, y hay una bodega
donde está la mercancía organizada. Mi producto es la bodega y el encargado que
la atiende. No es la pantalla que ve el usuario final, sino el servicio que
guarda las tareas y responde cada vez que alguien las pide, las crea o las
cambia.

¿Por qué esto importa? Hoy los equipos pierden tiempo con tareas repartidas
entre chats, correos, cuadernos y notas adhesivas. Nadie sabe con certeza qué
falta ni quién lo está haciendo. Este servicio resuelve eso con una única
fuente de verdad: un solo lugar donde vive la lista de tareas.

La gran ventaja es que **cualquier aplicación puede conectarse a él**. La misma
lista de tareas se puede mostrar en una página web, en una app de celular o
incluso en un asistente de voz, sin duplicar la información y sin volver a
construir todo desde cero. Se construye una vez y sirve para todos los
dispositivos.

## ¿Cuáles son las funcionalidades más importantes y por qué los usuarios las usarían?

| Funcionalidad | Qué permite hacer | Por qué la usarían |
| --- | --- | --- |
| **Ver toda la lista** | Consultar de una sola vez todas las tareas registradas | Da la foto completa del día en segundos, sin revisar varios lugares |
| **Ver una tarea puntual** | Abrir el detalle de una tarea específica | Sirve para confirmar exactamente qué había que hacer, sin ruido alrededor |
| **Filtrar por completadas o pendientes** | Pedir solo lo que ya se terminó, o solo lo que falta | Es la función más valiosa del día a día: permite concentrarse en lo pendiente y, al final de la jornada, mostrar lo logrado |
| **Crear una tarea** | Agregar algo nuevo por hacer | Captura la idea en el momento en que aparece, que es cuando se suele olvidar |
| **Actualizar una tarea** | Corregir el texto o marcarla como completada | Marcar algo como hecho es el gesto que sostiene el hábito: da avance visible |
| **Eliminar una tarea** | Sacar de la lista lo que ya no aplica | Una lista llena de cosas que ya no importan deja de ser útil; poder limpiarla mantiene la confianza en ella |

Estas seis operaciones cubren el ciclo completo de una tarea: nace, se
consulta, se actualiza y se cierra. Es el conjunto mínimo que hace que una
lista de tareas sea realmente utilizable, y está pensado para responder rápido
y de forma predecible.

## ¿Qué tecnologías usé y por qué?

- **JavaScript sobre Node.js.** Es el mismo lenguaje que usan las páginas web,
  así que un solo equipo puede trabajar tanto en lo que el usuario ve como en
  lo que ocurre por detrás. Eso abarata y acelera el desarrollo, y facilita
  encontrar gente que sepa mantenerlo.

- **Express.** Es la herramienta estándar para construir este tipo de
  servicios. Su valor está en el orden: en lugar de un archivo gigante donde
  todo se mezcla, separa cada petición en su lugar correspondiente. Elegí algo
  estándar y muy usado a propósito, porque significa documentación abundante y
  soluciones ya probadas cuando aparezca un problema.

- **Separación en dos módulos de rutas.** Dividí el servicio en dos partes:
  una que solo *consulta* información y otra que la *modifica*. Es la misma
  lógica de un banco, donde consultar el saldo y hacer una transferencia son
  operaciones con cuidados distintos. Hoy hace el código más fácil de entender;
  mañana permite, por ejemplo, exigir permisos especiales solo para modificar.

- **Un almacén de datos centralizado.** Toda la información vive en un único
  componente compartido, así que las dos partes anteriores siempre ven lo
  mismo. Sin esto, una tarea creada podría no aparecer al consultar la lista.

- **Git y GitHub.** Todo el trabajo queda registrado paso a paso, con historial
  de qué cambió y cuándo. Permite trabajar en equipo sin pisarse y volver atrás
  con seguridad si algo sale mal.

## Estado actual y próximos pasos

Para ser transparente sobre el alcance de esta primera entrega: hoy la
información se guarda en la memoria del servidor, lo que significa que se
reinicia junto con él. Es lo adecuado para validar que las funcionalidades y su
diseño son los correctos antes de invertir en infraestructura.

El camino a seguir, en orden de prioridad:

1. **Base de datos**, para que la información persista de forma permanente.
2. **Usuarios y autenticación**, para que cada persona vea únicamente sus
   tareas.
3. **Publicación en internet**, para que se pueda usar desde cualquier lugar.
4. **Fechas límite y prioridades**, la extensión más pedida en este tipo de
   producto.

La arquitectura ya está preparada para estos pasos: al estar dividida en
módulos, cada mejora se agrega sin tener que rehacer lo existente.
