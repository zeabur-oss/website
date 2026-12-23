# Incidente de seguridad de Zeabur de octubre de 2026 (informe preliminar)

> Un atacante comprometió los clústeres compartidos y los servidores dedicados de GCP, y leyó las variables de entorno almacenadas en la base de datos de la plataforma Zeabur. Este artículo explica qué ocurrió, qué datos se vieron afectados, qué hemos hecho y qué tienes que hacer.

**Todas las horas de este artículo se expresan en tiempo universal coordinado (UTC). La investigación sigue en curso y este artículo se actualizará a medida que avance.**

## Resumen

- **Qué ocurrió:** entre el 14 y el 15 de octubre de 2026, un atacante utilizó credenciales internas de Zeabur filtradas para comprometer los clústeres compartidos, parte de los servidores dedicados y sistemas internos de Zeabur, y finalmente leyó la base de datos de la plataforma.
- **Puntos de entrada cerrados:** se han revocado o eliminado el token de administración del clúster, las claves de AWS y GCP y el nodo de la red interna que utilizó el atacante, y se ha bloqueado el acceso desde Internet a las interfaces de administración y al SSH de los servidores. Se ha cerrado la sesión de todos los usuarios y se han revocado todos los tokens de acceso a la plataforma. Según los registros actuales, la última actividad del atacante fue el 15 de octubre a las 21:05.
- **A quién afecta:** principalmente a los **servicios en clústeres compartidos** y a los **servidores dedicados de GCP**. También se leyeron las variables de entorno almacenadas en la base de datos de la plataforma Zeabur; en los proyectos que, siguiendo nuestras indicaciones, migraron después de agosto sus variables de entorno a su propio servidor dedicado, esas variables quedan fuera del alcance de la lectura de la base de datos de la plataforma.
- **Qué tienes que hacer:** los datos filtrados todavía pueden utilizarse. Sustituye todas las contraseñas y claves almacenadas en Zeabur, aunque ya las hayas cambiado después del incidente de agosto. Los pasos están en [Qué tienes que hacer](#user-actions).
- **Causa raíz:** la causa raíz de este incidente está en Zeabur: se guardaban credenciales de administración de larga duración en texto plano, y podían utilizarse desde Internet. Más detalles en [Por qué ocurrió](#root-causes).
- **Relación con el incidente de agosto:** la rotación de agosto no cubrió las credenciales utilizadas esta vez; los proyectos que migraron sus variables de entorno siguiendo las indicaciones de agosto evitaron la filtración de la base de datos de la plataforma. Más detalles en [Relación con el incidente de agosto](#august-relation).

**Terminología de este artículo:** «Confirmado» significa que hay un registro directo; «Evaluado» significa que coinciden la fecha y el contenido, pero falta un registro directo; «No se puede confirmar» significa que no hay registros que consultar, y en esos casos lo tratamos siempre como filtrado; «Hipótesis» significa una posible explicación respaldada solo por pruebas indirectas, y se recogen todas en [Hipótesis no demostradas](#hypotheses).

<div id="what-happened" />

## Qué ocurrió

El atacante siguió dos rutas, que finalmente convergieron en la red interna de Zeabur.

**Ruta A: clústeres compartidos y AWS**

1. Desde el 14 de octubre a las 01:36, el atacante utilizó claves de AWS internas de Zeabur y, desde las 01:40, el token de administración de los clústeres compartidos. Estas credenciales se guardaban en texto plano en un repositorio de configuración privado de Zeabur. Cómo las obtuvo el atacante **no se puede confirmar** por ahora; nuestra hipótesis es que guarda relación con la clave privada de la GitHub App filtrada en el incidente de agosto, véase [Hipótesis no demostradas](#hypotheses).
2. La interfaz de administración de los clústeres compartidos estaba entonces abierta a Internet, y el token de administración no caducaba. Por eso el atacante pudo acceder desde fuera a los clústeres compartidos de 9 regiones.
3. Desde las 01:51, el atacante leyó parte de los secretos del sistema. Desde las 12:39, el alcance se amplió a la configuración y los secretos de todos los servicios, incluidas las variables de entorno. En las regiones con registros de lectura completos se ha confirmado que se leyó el contenido; en las demás faltan registros, y las tratamos todas como filtradas.
4. Desde las 13:40, el atacante ejecutó comandos de lectura dentro de los contenedores de bases de datos de los usuarios. Primero en unos pocos new-api／one-api; desde las 15:41, lecturas masivas de n8n; desde las 16:50, lectura tabla por tabla de parte de las bases de datos PostgreSQL; el último comando fue a las 17:04. En total, el atacante ejecutó comandos en 865 servicios de bases de datos, aunque no todos los comandos se completaron correctamente.
5. El atacante utilizó otra clave del clúster con permisos excesivos para leer una copia de seguridad de un clúster antiguo (**Evaluado**). La copia contenía una clave con la que se podía leer el servicio de gestión de secretos de Zeabur.
6. El 15 de octubre, de 14:52 a 16:51, el atacante leyó unos 53 secretos del entorno de producción (**Confirmado**). Entre ellos había credenciales de administración de la red interna, la cuenta de la base de datos de la plataforma y la clave privada de la GitHub App.

**Ruta B: servidores dedicados de GCP**

1. Desde el 14 de octubre a las 13:40, el atacante inició sesión como root en 101 servidores dedicados que Zeabur gestiona en GCP.
2. La configuración de inicialización de estos servidores guardaba la contraseña de root en texto plano. El atacante tenía una clave de GCP antigua que podía leer esa configuración. **Evaluamos** que el atacante obtuvo las contraseñas con esa clave.
3. Desde el 15 de octubre a las 14:26, el atacante utilizó la clave de GCP antigua para modificar la configuración de los servidores y añadir su propia clave SSH. A las 15:05, el atacante obtuvo además una clave de GCP de producción del servicio de gestión de secretos. Después de que desactiváramos la clave antigua a las 17:17, el atacante pasó a usar esta otra clave a las 17:28 para volver a añadir claves SSH, y también la desactivamos a las 17:31. El primer inicio de sesión en los servidores de GCP, el 14 de octubre, es anterior a la primera lectura conocida de secretos de producción, el 15 de octubre; esta última no puede presentarse como el origen del primero.
4. Antes de eso, entre el 1 y el 5 de septiembre, un origen desconocido ya había iniciado sesión con la contraseña de root en el mismo grupo de servidores, unos 98 de ellos el 5 de septiembre. Si se trata del mismo atacante **no se puede confirmar** por ahora.

**Convergencia de las dos rutas**

1. El 15 de octubre a las 15:30, en un servidor de GCP comprometido, el atacante utilizó las credenciales de administración de la red interna obtenidas en la ruta A para unir un nodo a la red interna de Zeabur.
2. Las reglas de la red interna permitían que este tipo de nodo se conectara a la base de datos de la plataforma. De 16:10 a 16:47, el atacante leyó la base de datos de la plataforma con una cuenta interna de solo lectura (**Confirmado**). Cotejamos los registros de conexión de ambos extremos de la red interna con los registros de la base de datos. Las 29 conexiones a la base de datos de ese periodo pueden atribuirse a este nodo, y los inicios de sesión y las consultas de esas conexiones pueden rastrearse uno por uno: en total, 8.903 registros de operaciones. 3. A las 17:58 eliminamos este nodo.

<ConvergingChain
  title="Ruta del incidente"
  description="Las dos rutas convergen en la red interna. Junto a cada flecha figura la credencial o la carencia que el atacante aprovechó en ese paso."
  lanes={[
    {
      label: 'Ruta A　Clústeres compartidos y AWS',
      steps: [
        {
          zone: 'Punto de partida',
          title:
            'Ya tenía claves de AWS y el token de administración del clúster',
          detail: 'No se puede confirmar cómo los obtuvo',
        },
        {
          via: 'Token de administración sin caducidad, interfaz de administración abierta a Internet',
          zone: 'Clústeres compartidos de 9 regiones',
          title:
            'Variables de entorno de todos los servicios y 865 contenedores de bases de datos',
        },
        {
          via: 'Evaluado: una clave con permisos excesivos lee la copia de seguridad de un clúster antiguo',
          zone: 'AWS',
          title: 'Clave del servicio de gestión de secretos',
        },
        {
          via: 'Confirmado: lectura de secretos de producción',
          zone: 'Servicio de gestión de secretos de Zeabur',
          title: 'Unos 53 secretos de producción',
          detail:
            'Incluidas credenciales de administración de la red interna y cuentas de base de datos',
        },
      ],
    },
    {
      label: 'Ruta B　Servidores dedicados de GCP',
      steps: [
        {
          zone: 'Punto de partida',
          title: 'Una clave antigua de cuenta de servicio de GCP',
          detail: 'No se puede confirmar el origen de la filtración',
        },
        {
          via: 'Evaluado: lectura de la contraseña de root en la configuración de inicialización',
          zone: 'Servidores dedicados de GCP',
          title: 'Acceso root a 101 servidores',
        },
      ],
    },
  ]}
  merge={{
    via: 'En un servidor comprometido, unión de un nodo con credenciales de administración de la red interna',
    zone: 'Red interna de Zeabur',
    title: 'Un nodo con permisos de producción',
  }}
  after={[
    {
      via: 'Las reglas de la red interna permiten la conexión; inicio de sesión con una cuenta interna de solo lectura',
      zone: 'Base de datos de la plataforma Zeabur',
      title:
        'Variables de entorno, cuentas y datos de proyectos almacenados en Zeabur',
    },
  ]}
  caption="Figura 1: esta vez, el atacante unió el nodo desde un servidor comprometido en la ruta B, con las credenciales de la red interna obtenidas en la ruta A. Sin embargo, comprometer un servidor de cliente no era un requisito para unirse a la red interna."
/>

**Algunas credenciales rotadas durante el incidente se usaron después sin autorización.** La copia de seguridad diaria de los clústeres de Zeabur guarda todos los secretos, y el atacante leyó la clave de acceso a las copias de seguridad el 15 de octubre a las 15:04. La nueva clave que pusimos a las 15:40 quedó incluida en la copia de seguridad de las 16:00, y el atacante la utilizó a las 20:30. A las 18:51 eliminamos la clave de acceso a las copias de seguridad y a las 21:47 volvimos a rotar las credenciales afectadas. Está confirmado que la nueva clave quedó incluida en la copia de seguridad y que después se utilizó; que el atacante descargara esa copia de seguridad es una evaluación. El atacante pudo haber obtenido la copia antes de las 18:51, por lo que el uso de las 20:30 no significa que siguiera pudiendo descargarla después de las 18:51.

<div id="what-information" />

## Qué datos se vieron afectados

| Sistema                                           | Datos afectados                                                                                            | Alcance                                               | Grado de certeza                                    |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- | --------------------------------------------------- |
| Base de datos de la plataforma                    | Variables de entorno de servicios almacenadas en Zeabur (nombres y valores)                                | 3.218.965 registros                                   | Confirmado                                          |
| Base de datos de la plataforma                    | Cuentas (correo electrónico, nombre de usuario, número de teléfono, etc.), proyectos, entornos y servicios | 321.810 cuentas                                       | Confirmado                                          |
| Base de datos de la plataforma                    | Claves de API de zSend (en texto plano)                                                                    | 566, revocadas                                        | Confirmado                                          |
| Base de datos de la plataforma                    | Tokens de acceso a la plataforma                                                                           | 11.536, solo hashes, no recuperables; todos revocados | Confirmado                                          |
| Clústeres compartidos                             | Variables de entorno y secretos de todos los servicios                                                     | 9 regiones                                            | Confirmado en parte; el resto no se puede confirmar |
| Clústeres compartidos                             | Contenido de bases de datos                                                                                | 865 servicios de bases de datos                       | Evaluado (véase la explicación más abajo)           |
| Servidores dedicados de GCP                       | Todos los datos del servidor                                                                               | 101 servidores, 92 usuarios                           | Inicio de sesión confirmado                         |
| Servidores dedicados de Hetzner y DigitalOcean    | Permisos de administración de los servidores                                                               | 359 y 48 servidores                                   | No se puede confirmar si se utilizaron              |
| GitHub App                                        | Acceso a los repositorios de GitHub autorizados por los usuarios                                           | 15/10 de 15:05 a 18:54                                | No se ha detectado uso                              |
| Copias de seguridad de bases de datos de usuarios | Copias de seguridad de las regiones de Taipéi (tpe1) y Hong Kong (hkg1)                                    | Dos regiones                                          | No se puede confirmar si se descargaron             |

**Base de datos de la plataforma.** El 15 de octubre, de 16:10 a 16:47, el atacante leyó los datos de la tabla anterior. Los datos de cuenta incluyen la información de la página de perfil, como el correo electrónico, el nombre de usuario y el número de teléfono. El atacante también buscó claves de API y claves privadas en las variables de entorno y los archivos de configuración. A juzgar por el contenido de los comandos y el comportamiento posterior, el atacante buscaba sobre todo claves de API que pudiera usar directamente, en especial claves de servicios de IA: buscó claves en la base de datos de la plataforma, leyó de forma masiva las credenciales de n8n y de new-api／one-api, y también intentó llamar a Amazon Bedrock con las claves de AWS de Zeabur. Esto es solo una observación sobre la intención del atacante; el atacante también leyó los datos de cuenta, y seguimos tratando todos los datos leídos como filtrados. De las tablas de verificación en dos pasos y de llaves de acceso (passkeys) solo se consultaron estadísticas; no hay registros de lectura de su contenido. Hemos revocado los tokens de acceso a la plataforma de todos los usuarios, y ningún token antiguo puede volver a utilizarse.

**Las variables de entorno migradas quedan fuera del alcance de la lectura de la base de datos de la plataforma.** Después del incidente de agosto, Zeabur ofreció a los usuarios de servidores dedicados indicaciones y funciones para rotar credenciales, eliminar las variables de entorno y los archivos de configuración almacenados en Zeabur, y migrarlos con un clic a su propio servidor. En los proyectos que completaron la migración, estos datos solo se almacenan en el servidor del usuario y Zeabur no los guarda, por lo que no forman parte de los datos leídos de la base de datos de la plataforma en este incidente. En los proyectos que no han migrado, las variables de entorno siguen almacenadas en Zeabur y también se leyeron esta vez. Esto no descarta filtraciones causadas por el compromiso del host; a los servidores dedicados de GCP comprometidos se les siguen aplicando las recomendaciones que figuran más abajo.

**Suplantación de cuentas.** El atacante leyó la clave que se utiliza para emitir credenciales de inicio de sesión, y **evaluamos** que la utilizó para falsificar credenciales de inicio de sesión. El atacante no leyó de forma masiva los tokens de acceso a la plataforma hasta las 16:47, y los tokens solo se guardan como hashes, lo que no explica una suplantación que empezó ya a las 16:12. El 15 de octubre, de 16:12 a 17:19, el atacante llamó a la API de Zeabur con la identidad de dos cuentas para leer listas de cuentas y proyectos; una de ellas era la cuenta de un empleado de Zeabur. Estas solicitudes no modificaron ningún recurso. A las 20:25 rotamos la clave de firma y se cerró la sesión de todos los usuarios.

**Bases de datos de los clústeres compartidos.** El atacante ejecutó comandos de lectura dentro de los contenedores de 865 bases de datos. Los registros de auditoría solo recogen los comandos, no su salida, y algunos comandos fallaron por errores, por lo que no se puede confirmar cuántos datos se leyeron realmente de cada base de datos. Según el contenido de los comandos, estimamos:

| Objetivo                     |   Cantidad | Datos leídos                                                                             |
| ---------------------------- | ---------: | ---------------------------------------------------------------------------------------- |
| n8n con PostgreSQL           |        736 | Credenciales de terceros, usuarios, proyectos, variables y workflows                     |
| PostgreSQL (tabla por tabla) |        211 | Hasta 50.000 filas por tabla; ninguna en la región de Taipéi (tpe1)                      |
| new-api／one-api             |         10 | Claves de servicios de IA, tokens de acceso y usuarios                                   |
| Redis                        |          1 | Entradas cuyo nombre contiene palabras como token o secret                               |
| MongoDB, MariaDB             | 1 cada una | En Taipéi (tpe0) no hay contenido de los comandos; se tratan como filtradas por completo |

De las instancias de n8n con PostgreSQL, 602 (de las 607 revisadas) tenían la clave de cifrado en una variable de entorno, por lo que las credenciales de terceros dentro de n8n se filtraron, en la práctica, en texto plano. Como la lectura se produjo dentro del contenedor, la rotación de contraseñas de base de datos posterior al incidente de agosto no bloqueó esta vía de acceso.

Además, en la región de Tokio (hnd1), al menos 2 bases de datos PostgreSQL tenían instalado desde el 14 de octubre a las 01:51 un programa que se conectaba a un servidor externo, y una de ellas seguía conectándose el 15 de octubre a las 16:24. Si su punto de entrada fue una contraseña filtrada en agosto **no se puede confirmar** por ahora. En cuanto lo detectamos, avisamos a los usuarios afectados para que sustituyeran sus credenciales.

**Servidores dedicados de GCP.** La investigación confirmó que el atacante inició sesión con privilegios de root en 101 servidores; el último inicio de sesión fue el 15 de octubre a las 20:36. En 50 de ellos, el atacante añadió además claves públicas SSH bajo su control para mantener un acceso persistente. También creó 5 máquinas virtuales en el proyecto de GCP de Zeabur y montó en ellas 16 copias de discos de servidores de clientes.

Dado este alcance, los 101 servidores se clasifican como equipos afectados con posible filtración de datos y posibles mecanismos de acceso no autorizado. Hemos notificado por correo electrónico a los usuarios afectados y restablecido la contraseña de root de estos servidores.

**Hetzner y DigitalOcean.** Los tokens con los que se administran los servidores de clientes en estos dos proveedores estaban en código interno y en variables de entorno, y se filtraron junto con la base de datos de la plataforma. Con esos tokens se puede restablecer la contraseña, reinstalar el sistema o copiar discos. El 16 de octubre a la 01:09 revocamos todos los tokens. Ninguno de los dos proveedores tiene registros de auditoría de operaciones; todos los eventos de la cuenta de Hetzner pueden atribuirse al propio usuario o a tareas programadas del sistema, y los de DigitalOcean todavía se están cotejando.

**Linode y Tencent Cloud.** De los 890 servidores de Linode, en los 847 que tienen registros no hay inicios de sesión del atacante. No hay registros de uso de las credenciales de administración de Tencent Cloud.

**GitHub App.** El 15 de octubre a las 15:05, el atacante leyó la clave privada de la GitHub App de Zeabur. Con la clave privada se puede acceder a los repositorios a los que los usuarios han autorizado el acceso de Zeabur. A las 18:54 rotamos la clave privada y, por ahora, no hemos detectado que se utilizara. Hemos solicitado a GitHub Support los registros de auditoría completos y todavía no hemos recibido respuesta.

**Sistemas internos de Zeabur.** El atacante utilizó varias claves de AWS de Zeabur. La mayoría de las solicitudes se rechazaron, pero el atacante listó las copias de seguridad de bases de datos de usuarios de dos regiones y el contenido de las subidas de código fuente; si los descargó **no se puede confirmar**. El atacante intentó llamar a Amazon Bedrock, sin éxito en todos los casos y sin generar cargos.

<div id="what-we-did" />

## Qué hemos hecho

### Completado

| Hora (15 de octubre) | Medida                                                                                                                                       |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| 14:43–15:56          | La interfaz de administración de los clústeres compartidos solo admite conexiones de sistemas de Zeabur                                      |
| 15:32                | Revocación del token de administración del clúster utilizado; nueva rotación a las 21:47                                                     |
| 17:17, 17:31         | Desactivación de las dos claves de GCP que utilizó el atacante                                                                               |
| 17:58                | Eliminación del nodo del atacante en la red interna y revocación de la credencial con la que se creó                                         |
| 18:51                | Eliminación de la clave de acceso a las copias de seguridad de los clústeres                                                                 |
| 18:54                | Rotación de la clave privada de la GitHub App, la clave del servicio de pagos y el secreto de GitHub OAuth                                   |
| 18:55                | Eliminación de la contraseña de root de la configuración de inicialización de los servidores de GCP                                          |
| 20:05–21:22          | Desactivación de 24 claves de AWS filtradas o cuya filtración no puede descartarse, sustituidas por claves nuevas con menos permisos         |
| 20:25                | Rotación de la clave de firma de inicio de sesión; se cierra la sesión de todos los usuarios                                                 |
| 20:34–20:36          | Retirada de permisos a la cuenta de servicio predeterminada de los servidores de GCP; bloqueo del SSH desde Internet a los servidores de GCP |
| 20:47                | Revocación de las 566 claves de API de zSend                                                                                                 |
| 21:46                | Los clústeres dedicados gestionados por Zeabur solo admiten conexiones de sistemas de Zeabur                                                 |
| 16/10 01:09          | Revocación de los tokens filtrados de Hetzner y DigitalOcean                                                                                 |

También desactivamos las credenciales de Tencent Cloud, Alibaba Cloud y Linode que estaban escritas directamente en el código, eliminamos las claves SSH del atacante de los servidores de GCP y preservamos los registros de auditoría de cada sistema.

Después completamos además lo siguiente:

- Revocación de los tokens de acceso a la plataforma de todos los usuarios.
- Rotación del resto de secretos de producción leídos, incluidos la cuenta y la contraseña de la base de datos de la plataforma, y revocación de las demás credenciales filtradas.
- Envío de un correo a los usuarios de servidores dedicados de GCP y restablecimiento de la contraseña de root de los servidores.
- Restricción de las conexiones a la base de datos de la plataforma a servicios designados.
- Las copias de seguridad de los clústeres ya no guardan secretos en texto plano, y la clave de las copias de seguridad se guarda por separado del resto de secretos.
- Eliminación de las copias de discos, las instantáneas y los recursos de prueba que dejó el atacante.

### En curso

- Investigación del origen de la filtración del repositorio de configuración, de la clave de GCP antigua y de los inicios de sesión en servidores de principios de septiembre.
- Nuevas alertas: uso inusual de permisos de administración, ejecución de comandos dentro de contenedores, lecturas masivas de secretos o bases de datos, unión de nuevos nodos a la red interna y uso de claves de la nube desde orígenes desconocidos.

### Impacto en el servicio

| Función                                                                             | Periodo afectado (UTC)                                          | Estado actual                                                    |
| ----------------------------------------------------------------------------------- | --------------------------------------------------------------- | ---------------------------------------------------------------- |
| Inicio de sesión                                                                    | Desde el 15/10 a las 20:25 es necesario volver a iniciar sesión | Normal                                                           |
| zSend y correos del sistema (incluidos los enlaces de inicio de sesión)             | 15/10 20:00–22:02                                               | Restablecido; hay que volver a crear las claves de zSend         |
| Inicio de sesión con GitHub y despliegues                                           | 15/10 18:54–22:49                                               | Restablecido                                                     |
| Compilaciones                                                                       | 15/10 20:05–22:56; en la región de China, hasta el 16/10 01:44  | Restablecido                                                     |
| Copias de seguridad de bases de datos                                               | 15/10 20:33–22:13                                               | Restablecido                                                     |
| Administración de servidores dedicados de GCP                                       | 15/10 17:31–20:35                                               | Restablecido; solo mediante SSH web                              |
| Renovación automática de servidores dedicados                                       | Tencent Cloud, 15/10 22:55–16/10 01:08: 154 fallos              | Restablecido; los cargos se han devuelto como saldo de la cuenta |
| Restablecimiento de contraseña y registros de inicio de sesión SSH de Tencent Cloud | Desde el 15/10                                                  | Restablecido                                                     |
| Clústeres de Kubernetes dedicados de Linode                                         | Desde el 15/10                                                  | Restablecido                                                     |

<div id="user-actions" />

## Qué tienes que hacer

Hazlo ahora, sin esperar al correo de aviso. Las credenciales que ya cambiaste después del incidente de agosto también tienen que volver a cambiarse.

### Todos los usuarios

1. **Sustituye todas las credenciales de tus variables de entorno.** Incluye claves de API, claves de la nube, contraseñas de bases de datos y claves de firma y cifrado. Primero revoca las antiguas en el proveedor del servicio y, después, crea otras nuevas y vuelve a desplegar. En los proyectos que migraron después de agosto sus variables de entorno a su propio servidor dedicado, esas variables quedan fuera del alcance de esta lectura de la base de datos de la plataforma; si el propio host se ha visto comprometido, sigue siendo necesario sustituir las credenciales guardadas en él.
2. **Vuelve a iniciar sesión y crea de nuevo tus Access Tokens.** Todos los tokens de acceso a la plataforma antiguos se han revocado. Crea un token nuevo en la [página de gestión de Access Tokens](https://zeabur.com/account/api-keys) y comprueba si hay solicitudes que no reconozcas.
3. **Usuarios de zSend:** vuelve a crear tus claves de API de zSend.
4. **Usuarios de GitHub:** revisa en el registro de auditoría de GitHub las operaciones de la GitHub App de Zeabur del 15 de octubre de 15:05 a 18:54. Presta atención a lo siguiente:
   - clones o envíos (push) inesperados
   - deploy keys añadidas
   - webhooks modificados
5. **Revisa la facturación.** Revisa el uso y la facturación de cada servicio desde el 14 de octubre de 2026; si usas servidores dedicados de GCP, remóntate al 1 de septiembre. El 14 de octubre es el momento más temprano en el que, según lo que sabemos ahora, el atacante utilizó credenciales; no significa que las credenciales no se hubieran filtrado antes. Si tienes registros anteriores, revísalos también.

### Usuarios de clústeres compartidos

1. **Cambia las contraseñas dentro de la base de datos.** Cambiar solo las variables de entorno en Zeabur no cambia la contraseña dentro de la base de datos. Cambiar la contraseña tampoco invalida los datos ya filtrados; si la base de datos guarda hashes de contraseñas, sesiones de inicio de sesión o tokens de tus usuarios, revócalos y vuelve a generarlos también.
2. **n8n:** sustituye la clave de cifrado de n8n y vuelve a crear todas las credenciales de terceros dentro de n8n.
3. **new-api／one-api:** revoca las claves de los servicios de IA de origen y vuelve a generar los tokens de acceso.
4. **PostgreSQL:** comprueba si hay roles, funciones, triggers, tareas programadas o extensiones que no reconozcas. Si tienes dudas, crea una base de datos nueva e importa solo los datos.
5. **Regiones de Taipéi (tpe1) y Hong Kong (hkg1):** trata los datos de las copias de seguridad de bases de datos como filtrados.

### Usuarios de servidores dedicados de GCP

Trata el servidor como comprometido:

1. **Haz una copia de seguridad de los datos y reconstruye el servidor.** Es la forma más fiable de eliminar puertas traseras.
2. **Si por ahora no puedes reconstruirlo, como mínimo:**
   - Elimina de `/root/.ssh/authorized_keys` las claves con el comentario `@zeabur-pentest` o que no reconozcas.
   - Revisa el grupo `google-sudoers`, las cuentas del sistema, crontab, los servicios de systemd y las cargas de trabajo de k3s.
   - Cambia la contraseña de root y desactiva el inicio de sesión SSH con contraseña.
3. **Sustituye todas las credenciales del servidor**, incluidas tus propias credenciales de la nube, y revisa la facturación correspondiente.
4. **Revisa los registros de inicio de sesión con los [indicadores de compromiso](#indicators-of-compromise)**, remontándote al 1 de septiembre de 2026.

### Usuarios de servidores dedicados de Hetzner y DigitalOcean

Comprueba en la consola si después del 14 de octubre se restableció la contraseña de root o se reinstaló el sistema, y confirma, con las comprobaciones indicadas arriba para GCP, que no hay métodos de inicio de sesión desconocidos.

<div id="root-causes" />

## Por qué ocurrió

**Desencadenante:** el atacante tenía el token de administración de los clústeres de Zeabur y varias claves de la nube. Estas credenciales se guardaban en texto plano en el repositorio de configuración. Cómo las obtuvo el atacante no se puede confirmar por ahora; la vía más probable figura en [Hipótesis no demostradas](#hypotheses).

**Factores que ampliaron el impacto:**

- **Ciclo de vida de los tokens de administración y control de acceso a la interfaz.** Los tokens de administración no tenían caducidad, no se habían rotado desde su creación en enero de 2024 y no se incluyeron en la rotación posterior al incidente de agosto. La interfaz de administración era accesible desde Internet.
- **Almacenamiento de secretos y estado de las mejoras.** Había claves guardadas en texto plano en el repositorio de configuración, en el código y en la configuración de servicios y tareas de compilación de los clústeres compartidos. La configuración de inicialización de los servidores de GCP también guardaba contraseñas de root; el problema se identificó el 3 de septiembre, pero no se había corregido antes del incidente. El cambio de migración de secretos iniciado el 3 de octubre no se había fusionado en la rama principal cuando ocurrió el incidente.
- **Contenido de las copias de seguridad y aislamiento de claves.** Las copias de seguridad de los clústeres contenían todos los secretos, y la clave de acceso a las copias se guardaba en el mismo entorno que otros secretos, lo que abría una vía adicional hacia su contenido. Algunas credenciales rotadas durante el incidente quedaron además incluidas en copias posteriores.
- **Permisos de acceso y alcance de los recursos.**
  - Una clave que solo necesitaba leer un espacio de almacenamiento podía leer en realidad todos los de la cuenta de AWS.
  - La cuenta de servicio predeterminada de los servidores de GCP tenía permisos de modificación a nivel de proyecto.
  - Las reglas de la red interna permitían que los nodos con ciertas etiquetas se conectaran a la base de datos de la plataforma.
  - La cuenta interna de solo lectura de la base de datos podía leer todos los datos.
  - Una clave de despliegue de un servicio dado de baja seguía siendo válida cuatro meses después de su retirada.
- **Aislamiento entre servicios internos y servicios de usuarios.** Ambos estaban desplegados en el mismo clúster, por lo que al leer la configuración de los usuarios el atacante también podía obtener credenciales de servicios internos.
- **Cobertura de la detección y de los registros de auditoría.** Más de 16 horas de actividad del atacante el 14 de octubre no activaron alertas; el equipo identificó el incidente al día siguiente tras el informe de un usuario. Como los registros de acceso de almacenamiento, GCP y GitHub están incompletos, parte del acceso y del alcance del impacto aún no se puede confirmar.

<div id="august-relation" />

## Relación con el incidente de agosto

Este es el segundo incidente de seguridad de Zeabur en menos de dos meses. Muchos usuarios hicieron cambios después de agosto siguiendo nuestras indicaciones, y querrán saber por qué volvió a ocurrir pese a esas medidas y si los dos incidentes están relacionados.

**Qué se hizo después de agosto.** Rotamos las claves internas que entonces se confirmó que se habían filtrado y desactivamos las Legacy API Keys. En el producto, los proyectos de servidores dedicados pueden migrar sus variables de entorno y archivos de configuración a su propio servidor, eliminar las credenciales SSH que guarda Zeabur y consultar los registros de inicio de sesión SSH. En los avisos y el anuncio del incidente de agosto también recomendamos a los usuarios rotar sus credenciales, eliminar las variables de entorno y los archivos de configuración almacenados en Zeabur, y migrarlos a su propio servidor.

**Por qué volvió a ocurrir.** La rotación de agosto no cubrió el token de administración de los clústeres ni las claves de AWS guardadas en texto plano en el repositorio de configuración, y la contraseña de root de la configuración de inicialización de los servidores de GCP tampoco se había corregido. Esas son precisamente las credenciales que utilizó el atacante esta vez. El informe del incidente de agosto decía que se habían «desactivado o rotado todas las claves administrativas internas»; esa afirmación no era completa, y aquí la corregimos. Cómo obtuvo el atacante estas credenciales no se puede confirmar por ahora; nuestras hipótesis figuran en [Hipótesis no demostradas](#hypotheses).

**Lo que sí funcionó.** En los proyectos que completaron la migración siguiendo las indicaciones de agosto, las variables de entorno y los archivos de configuración solo se almacenan en el propio servidor del usuario, y no forman parte de los datos leídos de la base de datos de la plataforma en este incidente.

## Cronología

<ActivityTimeline
  legendLabels={{
    attacker: 'Actividad del atacante',
    presence: 'El atacante tenía acceso, sin registro continuo',
    response: 'Nuestra respuesta',
  }}
  title="Actividad del atacante y nuestra respuesta"
  description="Actividad del atacante en cada sistema y nuestras medidas, del 14 al 15 de octubre, en hora UTC"
  start="2026-10-14T00:00:00Z"
  end="2026-10-16T00:00:00Z"
  ticks={[
    { at: '2026-10-14T00:00:00Z', label: '14/10' },
    { at: '2026-10-14T06:00:00Z', label: '06:00' },
    { at: '2026-10-14T12:00:00Z', label: '12:00' },
    { at: '2026-10-14T18:00:00Z', label: '18:00' },
    { at: '2026-10-15T00:00:00Z', label: '15/10' },
    { at: '2026-10-15T06:00:00Z', label: '06:00' },
    { at: '2026-10-15T12:00:00Z', label: '12:00' },
    { at: '2026-10-15T18:00:00Z', label: '18:00' },
  ]}
  markers={[
    { at: '2026-10-15T13:56:00Z', label: 'Inicio de la investigación' },
  ]}
  lanes={[
    {
      label: 'Interfaz de administración de los clústeres compartidos',
      spans: [
        { from: '2026-10-14T01:40:00Z', to: '2026-10-14T01:52:00Z' },
        { from: '2026-10-14T12:39:00Z', to: '2026-10-14T13:34:00Z' },
        { from: '2026-10-15T14:17:00Z', to: '2026-10-15T14:48:00Z' },
      ],
      responses: [
        {
          from: '2026-10-15T14:43:00Z',
          to: '2026-10-15T15:56:00Z',
          label:
            'Restricción de los orígenes de conexión a la interfaz de administración',
        },
        {
          from: '2026-10-15T21:46:00Z',
          to: '2026-10-15T21:48:00Z',
          label:
            'Los clústeres dedicados solo admiten conexiones de sistemas de Zeabur; nueva rotación del token de administración',
        },
      ],
    },
    {
      label: 'Contenedores de bases de datos de usuarios',
      spans: [{ from: '2026-10-14T13:40:00Z', to: '2026-10-14T17:04:00Z' }],
    },
    {
      label: 'Claves y secretos de AWS',
      spans: [
        { from: '2026-10-14T01:36:00Z', to: '2026-10-14T01:50:00Z' },
        { from: '2026-10-14T14:47:00Z', to: '2026-10-14T17:53:00Z' },
        { from: '2026-10-15T14:36:00Z', to: '2026-10-15T17:04:00Z' },
        { from: '2026-10-15T19:06:00Z', to: '2026-10-15T19:11:00Z' },
        { from: '2026-10-15T19:57:00Z', to: '2026-10-15T20:04:00Z' },
        { from: '2026-10-15T20:30:00Z', to: '2026-10-15T20:34:00Z' },
        { from: '2026-10-15T21:05:00Z', to: '2026-10-15T21:06:00Z' },
      ],
      responses: [
        {
          from: '2026-10-15T18:51:00Z',
          to: '2026-10-15T18:52:00Z',
          label:
            'Eliminación de la clave de acceso a las copias de seguridad de los clústeres',
        },
        {
          from: '2026-10-15T20:05:00Z',
          to: '2026-10-15T21:22:00Z',
          label: 'Desactivación de 24 claves de AWS',
        },
      ],
    },
    {
      label: 'Servidores dedicados de GCP',
      spans: [
        { from: '2026-10-14T13:40:00Z', to: '2026-10-14T13:50:00Z' },
        {
          from: '2026-10-14T13:50:00Z',
          to: '2026-10-15T14:05:00Z',
          faint: true,
        },
        { from: '2026-10-15T14:05:00Z', to: '2026-10-15T17:42:00Z' },
        { from: '2026-10-15T19:50:00Z', to: '2026-10-15T20:53:00Z' },
      ],
      responses: [
        {
          from: '2026-10-15T17:17:00Z',
          to: '2026-10-15T17:18:00Z',
          label: 'Desactivación de la primera clave de GCP',
        },
        {
          from: '2026-10-15T17:31:00Z',
          to: '2026-10-15T17:32:00Z',
          label: 'Desactivación de la segunda clave de GCP',
        },
        {
          from: '2026-10-15T18:55:00Z',
          to: '2026-10-15T18:56:00Z',
          label:
            'Eliminación de la contraseña de root de la configuración de inicialización',
        },
        {
          from: '2026-10-15T20:34:00Z',
          to: '2026-10-15T20:36:00Z',
          label:
            'Retirada de permisos a la cuenta de servicio predeterminada y bloqueo del SSH desde Internet',
        },
      ],
    },
    {
      label: 'Red interna y base de datos de la plataforma',
      spans: [
        {
          from: '2026-10-15T15:30:00Z',
          to: '2026-10-15T17:58:00Z',
          faint: true,
        },
        { from: '2026-10-15T16:10:00Z', to: '2026-10-15T16:47:00Z' },
      ],
      responses: [
        {
          from: '2026-10-15T17:58:00Z',
          to: '2026-10-15T17:59:00Z',
          label: 'Eliminación del nodo del atacante en la red interna',
        },
      ],
    },
    {
      label: 'Cuentas y claves de terceros',
      spans: [
        {
          from: '2026-10-15T16:12:00Z',
          to: '2026-10-15T17:19:00Z',
          label: 'Llamadas a la API de Zeabur suplantando cuentas',
        },
      ],
      responses: [
        {
          from: '2026-10-15T18:54:00Z',
          to: '2026-10-15T18:55:00Z',
          label:
            'Rotación de la clave privada de la GitHub App, la clave del servicio de pagos y el secreto de GitHub OAuth',
        },
        {
          from: '2026-10-15T20:25:00Z',
          to: '2026-10-15T20:26:00Z',
          label:
            'Rotación de la clave de firma de inicio de sesión; se cierra la sesión de todos los usuarios',
        },
        {
          from: '2026-10-15T20:47:00Z',
          to: '2026-10-15T20:48:00Z',
          label: 'Revocación de todas las claves de API de zSend',
        },
      ],
    },
  ]}
  caption="Figura 2: en cada sistema, arriba figura la actividad del atacante y abajo nuestras medidas. El atacante usó credenciales válidas y las vías de acceso legítimas de Zeabur, por lo que las unas 36 horas transcurridas entre el primer uso conocido de credenciales (14/10 01:36) y el inicio de la investigación no activaron alertas. Unas 4 horas después de iniciar la investigación, el nodo del atacante en la red interna ya se había eliminado."
/>

| Hora (UTC)                     | Evento                                                                                                                                                    |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 10 de enero de 2024            | Se crea el token de administración de los clústeres compartidos, sin caducidad                                                                            |
| 20 de enero de 2026            | El token de administración se escribe en texto plano en el repositorio de configuración                                                                   |
| 27 de agosto                   | En el incidente de agosto se lee la clave privada de la GitHub App; su relación con este incidente es una hipótesis                                       |
| 30 de agosto y 2 de septiembre | El repositorio de configuración se descarga como archivo comprimido con la autorización de GitHub de un empleado; no se puede confirmar quién lo descargó |
| 31 de agosto                   | Sustitución de la clave privada de la GitHub App; las credenciales en texto plano del repositorio de configuración no se rotan                            |
| 1–5 de septiembre              | Un origen desconocido inicia sesión con la contraseña de root en unos 98 servidores dedicados de GCP                                                      |
| 3 de septiembre                | Se detecta que la configuración de inicialización de los servidores de GCP guarda la contraseña de root; no se corrige antes del incidente                |
| 10 de octubre, 18:27           | Una IP utilizada después en el abuso de credenciales aparece por primera vez en los registros de acceso de la API de Zeabur (sin iniciar sesión)          |
| 13 de octubre, 21:27           | Una IP del atacante intenta iniciar sesión por SSH en 3 servidores dedicados hasta las 23:04, sin éxito en todos los casos                                |
| 14 de octubre, 01:36           | El atacante utiliza por primera vez las claves de AWS de Zeabur                                                                                           |
| 14 de octubre, 01:40           | El atacante accede por primera vez a los clústeres compartidos con el token de administración                                                             |
| 14 de octubre, 12:39           | El atacante lee la configuración y los secretos de todos los servicios de los clústeres compartidos                                                       |
| 14 de octubre, 13:40           | El atacante empieza a leer datos dentro de los contenedores de bases de datos; a la vez, empieza a iniciar sesión en los servidores dedicados de GCP      |
| 14 de octubre, 17:04           | Último comando dentro de los contenedores de bases de datos                                                                                               |
| 15 de octubre, 13:56           | Tras recibir el informe de un usuario, se inicia la investigación                                                                                         |
| 15 de octubre, 14:43           | Empieza la restricción de los orígenes de conexión a la interfaz de administración de los clústeres compartidos                                           |
| 15 de octubre, 14:52           | El atacante empieza a leer unos 53 secretos de producción, hasta las 16:51                                                                                |
| 15 de octubre, 15:02           | La clave de despliegue de un servicio desactivado lee el repositorio de configuración (hipótesis: el atacante)                                            |
| 15 de octubre, 15:30           | El atacante une un nodo a la red interna de Zeabur                                                                                                        |
| 15 de octubre, 15:42           | El atacante descarga copias de seguridad de bases de datos de usuarios del almacenamiento de Zeabur                                                       |
| 15 de octubre, 16:06           | El atacante busca claves de API en los datos obtenidos, hasta las 18:13                                                                                   |
| 15 de octubre, 16:10           | El atacante empieza a leer la base de datos de la plataforma, hasta las 16:47                                                                             |
| 15 de octubre, 16:12           | El atacante empieza a llamar a la API suplantando cuentas, hasta las 17:19                                                                                |
| 15 de octubre, 17:58           | Se elimina el nodo del atacante en la red interna                                                                                                         |
| 15 de octubre, 19:50           | Segunda oleada de inicios de sesión del atacante en servidores dedicados de GCP, hasta las 20:36                                                          |
| 15 de octubre, 20:25           | Rotación de la clave de firma de inicio de sesión; se cierra la sesión de todos los usuarios                                                              |
| 15 de octubre, 20:36           | Se bloquea el SSH desde Internet a los servidores dedicados de GCP y cesan los inicios de sesión del atacante                                             |
| 15 de octubre, 20:48           | La página de estado se actualiza para indicar que también se vieron afectados la base de datos de la plataforma y los servidores dedicados                |
| 15 de octubre, 21:01           | El atacante intenta acceder a nodos de los clústeres compartidos y se le deniega el acceso                                                                |
| 15 de octubre, 21:05           | Última actividad del atacante observada hasta ahora (AWS)                                                                                                 |
| 16 de octubre, 01:09           | Revocación de los tokens de Hetzner y DigitalOcean                                                                                                        |
| 16 de octubre, 01:50           | Uso abusivo de la clave de OpenAI de un usuario, hasta las 02:56 (hipótesis: procede de esta filtración)                                                  |

<div id="investigation-limits" />

## Cuestiones pendientes y limitaciones de la investigación

Los siguientes puntos no se pueden confirmar todavía debido a limitaciones en la cobertura o la integridad de los registros disponibles. Para los datos y credenciales en los que no se puede descartar un acceso no autorizado, aplicamos medidas de respuesta como si se hubieran filtrado.

- **Cómo se obtuvieron las credenciales iniciales.** Los registros de auditoría de GitHub disponibles no cubren las operaciones de clone; solo registran descargas de archivos comprimidos. Muestran que el repositorio de configuración se descargó mediante la autorización de GitHub de un empleado el 30 de agosto y el 2 de septiembre, pero todavía no se puede confirmar quién lo hizo. Hemos pedido a GitHub los registros completos. Nuestra evaluación actual está en [Hipótesis no demostradas](#hypotheses).
- **Alcance real de la lectura de datos en las bases de datos de los clústeres compartidos.** Los registros de auditoría conservan los comandos ejecutados, pero no su salida, por lo que no se puede confirmar por completo qué datos se obtuvieron.
- **Alcance de las descargas de copias de seguridad y objetos de almacenamiento.** Las pruebas en un servidor comprometido confirman que el 15 de octubre a las 15:42 el atacante obtuvo una copia de seguridad de una base de datos de un cliente mediante una URL de descarga prefirmada. Esta prueba es distinta de la copia de seguridad del clúster que se evalúa como implicada en la filtración de credenciales internas; no se ha confirmado si esta última se descargó. Como en ese momento no estaba activado el registro de acceso a objetos, el alcance real de las descargas de otros objetos y de las copias de seguridad de los clústeres sigue sin poder confirmarse por completo.
- **Alcance de las lecturas en recursos de GCP.** Los registros disponibles del proyecto de GCP no cubren las operaciones de lectura; por ahora solo se pueden confirmar las de escritura.
- **Uso de los tokens de Hetzner y DigitalOcean.** Ninguno de los dos proveedores ofrece registros de auditoría de operaciones utilizables en esta investigación, por lo que no se puede confirmar si esos tokens se usaron.
- **Contenido devuelto por las consultas a la base de datos de la plataforma.** Están confirmadas las consultas que ejecutó el atacante y el número de registros devueltos por 7 de las consultas principales. Sin embargo, los registros de la base de datos no guardan el contenido devuelto, y tampoco se puede confirmar cómo guardó o usó después el atacante esos datos.
- **Alcance de la actividad en algunos clústeres.** Los registros de auditoría del clúster de Taipéi (tpe0) y del clúster dedicado en el que el atacante creó recursos están incompletos, lo que limita la verificación de esa actividad.
- **Actividad e impacto antes del 14 de octubre.** En los registros disponibles de los clústeres compartidos y de AWS no hay actividad con credenciales válidas antes del 14 de octubre a las 01:36. Algunas IP que después participaron en el abuso de credenciales aparecen desde el 10 de octubre en registros de acceso a la API de Zeabur sin sesión iniciada; no obstante, esas IP pueden estar compartidas por servicios de proxy, por lo que la coincidencia de IP no basta para confirmar la identidad del operador. El 13 de octubre hubo además intentos de inicio de sesión SSH en servidores dedicados, todos sin éxito. Todavía no se puede confirmar si hubo filtración de datos durante ese periodo.

<div id="hypotheses" />

## Hipótesis no demostradas

A continuación figuran las explicaciones que actualmente consideramos más probables. Están respaldadas por pruebas indirectas, pero carecen de registros directos y no deben citarse como hechos. Si obtenemos nuevas pruebas, las actualizaremos o las retiraremos.

**1. Las credenciales iniciales podrían proceder del incidente de agosto**

- **Hipótesis:** el atacante utilizó la clave privada de la GitHub App filtrada en el incidente de agosto para obtener el contenido del repositorio de configuración privado de Zeabur, incluidas las claves de AWS y el token de administración del clúster utilizados el 14 de octubre.
- **Por ahora no hay ninguna prueba que demuestre directamente esta vía.** Lo que sigue son solo indicios indirectos que coinciden en fechas y capacidades.
- **Qué se sustituyó y qué no:**
  - **Clave privada de la GitHub App: sustituida.** En el incidente de agosto, esta clave privada se leyó el 27 de agosto. Según el registro de auditoría de GitHub y las fechas de las versiones del servicio de gestión de secretos, la clave privada se sustituyó el 31 de agosto, por lo que pudo aprovecharse durante unos 4 días. Esta App está instalada en la organización de GitHub de Zeabur, y con la clave privada se pueden leer todos los repositorios de la organización.
  - **Credenciales en texto plano del repositorio de configuración: no sustituidas.** Las claves de AWS y el token de administración del clúster que el atacante utilizó primero el 14 de octubre ya estaban en texto plano en el repositorio de configuración el 27 de agosto. Después del incidente de agosto solo sustituimos la clave privada, no estas credenciales, que no se desactivaron hasta la respuesta al incidente del 15 de octubre. Por eso, aunque la clave privada ya se hubiera sustituido, si alguien obtuvo el contenido del repositorio entre el 27 y el 31 de agosto, las credenciales que contenía seguían siendo válidas en octubre.
- **Otros indicios indirectos:**
  - Algunos de los nombres de secretos internos que el atacante intentó leer solo aparecen en otro repositorio interno. El atacante podría tener el contenido de ambos repositorios, lo que encaja con los permisos de nivel de organización de la clave privada de la App.
  - Antes del 14 de octubre a las 01:36 no hay registros de uso de credenciales válidas en los clústeres compartidos ni en AWS, y las IP que después abusaron de las credenciales tampoco iniciaron sesión en la API de Zeabur. Esto encaja con la situación de «tener solo las credenciales del repositorio».
- **Indicios en contra:** las IP del atacante del incidente de agosto y de este incidente no coinciden.
- **Estado de la investigación forense:** hemos solicitado a GitHub Support los registros correspondientes, incluidos los tokens de acceso emitidos por esta App entre el 27 y el 31 de agosto, los registros de clones y descargas del repositorio de configuración, y el origen de las descargas del repositorio de configuración realizadas con la autorización de un empleado el 30 de agosto y el 2 de septiembre. A fecha de esta actualización, todavía no hemos recibido respuesta. Hasta obtener esos registros, esta vía es solo una hipótesis; tampoco puede descartarse que las descargas con la autorización del empleado sean otra vía de obtención.

**2. Los sondeos anteriores al 14 de octubre podrían ser un reconocimiento del mismo atacante**

- **Hipótesis:** los sondeos anónimos y los intentos de SSH del 10 al 13 de octubre fueron un reconocimiento del mismo atacante antes de usar las credenciales.
- **Pruebas a favor:**
  - `103.237.102.191`: el 10 de octubre a las 18:27 navegó por Zeabur sin iniciar sesión, y el 14 de octubre accedió a los clústeres compartidos con el token de administración.
  - `23.106.46.239`: desde el 12 de octubre a las 12:52 hizo numerosos intentos en la API de Zeabur sin iniciar sesión, el 13 de octubre intentó iniciar sesión por SSH en servidores dedicados y el 14 de octubre a las 01:36 utilizó por primera vez las claves de AWS filtradas.
- **Pendiente de demostrar:** el atacante utilizó de forma masiva servidores proxy, y una misma IP puede estar compartida por distintas personas; que la IP coincida no basta para confirmar que se trate de la misma persona.

**3. El acceso con la clave de despliegue del 15 de octubre podría ser del atacante**

- **Hipótesis:** el 15 de octubre a las 15:02, una clave de despliegue de un servicio desactivado leyó el repositorio de configuración; evaluamos que fue obra del atacante.
- **Pruebas a favor:** este acceso se produjo mientras el atacante leía secretos de producción (de 14:52 a 16:51); el servicio al que pertenece la clave llevaba cuatro meses desactivado y no debería tener accesos normales.
- **Pendiente de demostrar:** por ahora no hay registros que vinculen directamente este acceso con el atacante.

**4. Las claves de usuarios filtradas podrían haberse utilizado ya de forma abusiva**

- **Hipótesis:** el 16 de octubre, de 01:50 a 02:56, la clave de API de OpenAI que un usuario tenía almacenada en Zeabur se utilizó para enviar unas 1.107 solicitudes de generación de imágenes. Nuestra hipótesis es que esta clave procede de las variables de entorno filtradas en este incidente.
- **Pendiente de demostrar:** no se puede descartar que la clave se filtrara por otra vía. Este es también el motivo por el que este artículo recomienda a todos los usuarios sustituir sus claves; véase [Qué tienes que hacer](#user-actions).

<div id="indicators-of-compromise" />

## Indicadores de compromiso

Si encuentras alguno de los siguientes indicadores en tus sistemas o en los registros de tu proveedor de servicios, trata las credenciales relacionadas como filtradas y ponte en contacto con nosotros. El atacante utilizó de forma masiva servidores proxy rotativos; la tabla solo recoge direcciones representativas.

| Tipo       | Indicador                                                                                  | Dónde aparece                                                                                                                                               |
| ---------- | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| IP         | `23.106.46.239`                                                                            | Acceso a clústeres, API de la nube, inicios de sesión SSH                                                                                                   |
| IP         | `102.244.78.57`                                                                            | API de la nube, modificaciones de configuración de GCP                                                                                                      |
| IP         | `103.237.102.191`                                                                          | Acceso a clústeres, API de la nube                                                                                                                          |
| IP         | `103.112.139.162`                                                                          | Primer uso del token de administración del clúster                                                                                                          |
| IP         | `45.146.232.28`                                                                            | Validación de claves de AWS                                                                                                                                 |
| IP         | `216.98.11.198`, `45.58.38.175`                                                            | Inicios de sesión SSH en servidores dedicados                                                                                                               |
| IP         | `52.220.72.188`                                                                            | Dirección de conexión del programa instalado en PostgreSQL                                                                                                  |
| IP         | `31.57.201.201`                                                                            | Inicios de sesión con la contraseña de root en servidores dedicados de GCP a principios de septiembre; no se puede confirmar su relación con este incidente |
| Clave SSH  | Comentario `*@zeabur-pentest`, huella `SHA256:EdBc0uephoOMemIRKK0SRV2TRR45n52tJm1yErVU1iM` | Clave que el atacante añadió a los servidores dedicados                                                                                                     |
| User-Agent | `Boto3/1.43.111` (Linux 6.12.86)                                                           | Cliente con el que el atacante utilizó las claves de AWS                                                                                                    |

## Glosario

- **Clúster compartido (Shared Cluster):** clúster de Kubernetes en el que se ejecutan juntos los servicios de varios usuarios. [Anunciamos su retirada](/changelogs/phasing-out-shared-cluster) en febrero de 2026, y todos los servicios afectados se desplegaron antes de ese anuncio.
- **Servidor dedicado (Dedicated Server):** servidor gestionado por Zeabur que solo ejecuta los servicios de un único usuario.
- **Token de administración:** credencial con la que se puede administrar todo un clúster; quien la tiene puede leer la configuración de todos los servicios y ejecutar comandos en cualquier contenedor.
- **Servicio de gestión de secretos:** servicio de AWS que Zeabur utiliza para guardar de forma centralizada los secretos de producción.
- **Red interna:** red privada (Tailscale) que conecta los servicios de producción de Zeabur; la base de datos de la plataforma solo acepta conexiones desde esta red.
- **Base de datos de la plataforma:** base de datos de producción de Zeabur que guarda todas las cuentas, proyectos, servicios y variables de entorno.

## Más información

Si necesitas ayuda, o detectas accesos inusuales o cargos que no puedas explicar, ponte en contacto con nosotros a través de [Zeabur Support](https://zeabur.com/support). Antes de escribirnos, revoca las credenciales afectadas y facilita únicamente información enmascarada; no incluyas claves ni contraseñas todavía válidas en un ticket de soporte ni en ningún canal público.

Si tus claves de API de terceros o tus cuentas en la nube generaron cargos adicionales a causa de este incidente, solicita una compensación mediante un ticket de soporte. Revisaremos los registros de uso y los cargos del proveedor y te explicaremos el resultado de la revisión.

Zeabur ha [anunciado que cesará su actividad el 31 de diciembre de 2026](/blogs/zeabur-is-shutting-down), una decisión de carácter operativo. Hasta entonces, seguiremos tramitando las solicitudes de soporte y compensación relacionadas con este incidente, y seguiremos actualizando este artículo y la [página de estado](https://status.zeabur.com). Pedimos disculpas a todos los usuarios afectados.

Zeabur Team
