# Zeabur OSS: sigue usando Zeabur en tu propio servidor

> Gratis, se usa como Zeabur y suma confianza cero y cifrado por defecto. Dale una frase a un asistente de IA y trasladará tus servicios.

**TL;DR:** Abre un asistente de IA que pueda trabajar en tu ordenador, como Claude Code o Codex, y pega esta frase:

```text
Lee https://oss.zeabur.com/docs/zeabur/get-started/from-zeabur-com.md y traslada mis servicios de Zeabur a mi propio servidor, gestionados con Zeabur OSS.
```

El asistente de IA primero enumera tus servicios en Zeabur, te elige un servidor y te dice cuánto cuesta al mes. Después instala Zeabur OSS y traslada tus servicios y tus datos. Antes de cualquier paso que cueste dinero o cambie algo, como contratar un servidor o cambiar tu dominio, te pregunta.

<Note label="Primero, comprueba tu fecha límite">
  Según el [anuncio de cierre](/es-ES/blogs/zeabur-is-shutting-down): a partir del 1 de diciembre, los servidores dedicados se apagan en sus respectivas fechas de vencimiento. Los servicios de los clústeres compartidos se suspenden desde el 1 de diciembre, aunque puedes reanudarlos manualmente para hacer copias de seguridad. El 31 de diciembre se detienen todos los servicios. Planifica según tu propia fecha de vencimiento y no esperes al último día.
</Note>

---

## ¿Por qué existe Zeabur OSS?

El servicio Zeabur va a terminar, pero no queremos que por eso pierdas la forma de trabajar que ya conoces. El deseo de Zeabur OSS es sencillo: seguir desplegando servicios a la manera de Zeabur, en tu propio servidor.

Si vas a ejecutar Zeabur por tu cuenta, quizá te preocupe: ¿será más fácil que me hackeen? Por eso rediseñamos cómo te protege Zeabur OSS:

- **Sin llave maestra**: una plataforma típica guarda una llave que abre todos los servicios. Si la roban, los servicios de todos quedan expuestos. Zeabur OSS no tiene esa llave. Solo puede usar el pase que recibes al iniciar sesión, para hacer lo que ya tienes permitido, y ese pase caduca pronto. Esta forma de trabajar, "no confiar en nadie por defecto y comprobar cada paso", se llama confianza cero.
- **Contraseñas y claves de API cifradas por defecto**: las contraseñas y claves de API que guardas en variables secretas se cifran automáticamente al almacenarse en tu servidor. Las personas de tu equipo sin permiso no pueden ver sus valores.
- **Tu panel, protegido por defecto**: queremos que tu plataforma esté protegida desde el primer día. Los administradores inician sesión con dos factores: una llave de acceso, es decir, huella, rostro o desbloqueo del móvil, o una contraseña más un código de un solo uso de una app de autenticación en el móvil. Aunque se filtre una contraseña, nadie más puede entrar.
- **Tus datos se quedan contigo**: tus servicios y datos están en tu propio servidor, y tú eliges la región y el proveedor.

![Comparación entre una plataforma típica y Zeabur OSS: una plataforma típica guarda una llave maestra que abre todos los servicios. Zeabur OSS no tiene llave maestra, y cada persona lleva su propio pase, que solo abre su propio proyecto](/images/blogs/migrate-to-zeabur-oss/keys-es-ES.svg)

Para saber más, lee [Building a zero-trust PaaS](https://oss.zeabur.com/blog/zero-trust-platform/?utm_source=zeabur&utm_medium=blog&utm_campaign=migrate-to-zeabur-oss&utm_content=zero-trust).

Zeabur OSS también gestiona los servicios con formatos de uso común en el sector, así que no solo Zeabur puede entenderlos. Un asistente de IA puede leer cómo están configurados tus servicios y ajustarlos. Por eso puedes pedirle ayuda con la mudanza, con los problemas y con el mantenimiento de cada día, sin esperar a que nosotros creemos una función nueva para cada cosa.

También escribimos una guía de mudanza pensada para asistentes de IA, que es el enlace de la frase de arriba. Cuando un asistente de IA la lee, sabe cómo llevar tus proyectos de Zeabur a tu servidor y, en lo posible, conservar tu forma de trabajar de siempre.

Nosotros mismos seguimos esa guía para trasladar, uno a uno, los servicios que aún teníamos en Zeabur a Zeabur OSS, y todo fue muy bien.

---

## ¿Qué es Zeabur OSS?

[Zeabur OSS](https://github.com/zeabur-oss/zeabur?utm_source=zeabur&utm_medium=blog&utm_campaign=migrate-to-zeabur-oss&utm_content=github) es Zeabur para instalar en tu propio servidor. Proyectos, servicios, dominios, variables de entorno y plantillas funcionan igual que en Zeabur. La diferencia es que el servidor lo alquilas tú, y tú decides a quién y qué plan.

![Un proyecto en Zeabur OSS: my-apps ejecuta ghost, n8n y wordpress con una base de datos MySQL, todo en buen estado](/images/blogs/migrate-to-zeabur-oss/project-en-US.webp)

| | Zeabur | Zeabur OSS |
| --- | --- | --- |
| Cómo se despliega | Desde GitHub, una plantilla o una carpeta subida | Igual |
| Dominios, variables, registros, volver a la versión anterior | En la página del servicio | Igual |
| Dónde están tus servicios | En los servidores de Zeabur | En un servidor que alquilas tú |
| Coste | Se paga a Zeabur | Zeabur OSS es gratis. El alquiler del servidor se paga al proveedor que elijas |
| Quién se ocupa | Zeabur | Las actualizaciones, las copias de seguridad y el servidor son cosa tuya o de tu equipo |
| Inicio de sesión del equipo | Una cuenta de Zeabur | Cada persona entra con su propia llave de acceso o contraseña y solo ve los proyectos que se le asignan. Los administradores necesitan dos factores por defecto |

![La página de un servicio en Zeabur OSS: el resumen de n8n, con pestañas para registros, despliegues, red y variables](/images/blogs/migrate-to-zeabur-oss/service-en-US.webp)

Además de las funciones conocidas, la página de inicio reúne en un solo lugar lo que necesita atención en todos tus proyectos. Cuando un servicio se cae una y otra vez, explica la causa con palabras sencillas y qué hacer. También te avisa si una base de datos no tiene copia de respaldo, o si al servidor le queda poca memoria o espacio.

![La página de inicio de Zeabur OSS: un disco casi lleno, una tarea fallida y un servicio que se cae, en una sola lista y explicados con palabras sencillas](/images/blogs/migrate-to-zeabur-oss/home-en-US.webp)

Los proyectos no se trasladan solos. Cada servicio y sus datos hay que trasladarlos una vez, ya sea con un asistente de IA o por tu cuenta.

---

## ¿Cómo es la mudanza?

![La mudanza de Zeabur a Zeabur OSS: hacer inventario de los proyectos y copiar datos y variables de entorno en Zeabur. En tu propio servidor, instalar Zeabur OSS, reconstruir servicios y plantillas, restaurar los datos y probar, y por último cambiar el dominio](/images/blogs/migrate-to-zeabur-oss/flow-es-ES.svg)

Los dos primeros pasos se hacen en Zeabur y los cuatro siguientes en tu propio servidor. Hasta que cambies el dominio, tus servicios en Zeabur no se tocan, así que puedes parar en cualquier momento.

Antes de empezar, conviene saber dos cosas:

- La dirección `.zeabur.app` que te dio Zeabur no se puede llevar contigo. Después de la mudanza tendrás que usar tu propio dominio.
- Las copias de seguridad diarias de Zeabur no se trasladan. Cuando termines, vuelve a configurar las copias en Zeabur OSS.

---

## Cuéntale tu situación a tu asistente de IA: n8n como ejemplo

Supón que desplegaste n8n con una plantilla de Zeabur, en un proyecto llamado n8n en el clúster compartido (por ejemplo, AWS Taipéi).

Con pegar solo la primera frase ya se puede trasladar, pero si añades unas líneas sobre tu situación, el asistente de IA no tiene que volver a preguntarte cada cosa:

```text
Lee https://oss.zeabur.com/docs/zeabur/get-started/from-zeabur-com.md y traslada mis servicios de Zeabur a mi propio servidor, gestionados con Zeabur OSS.
Esta vez traslada solo el proyecto n8n. Está en un clúster compartido.
Todavía no tengo servidor: recomiéndame uno y dime primero el plan, la región y el precio mensual.
Mi fecha de vencimiento es el 1 de diciembre y quiero cambiar el dominio después de las 11 de la noche.
```

Cada línea responde a algo que el asistente de IA preguntaría antes de empezar:

- **Qué servicios trasladar:** si solo escribes n8n, el asistente de IA no toca tus otros proyectos.
- **Dónde están:** al decir que es un clúster compartido, el asistente de IA sabe cómo leer tus servicios. Después del 1 de diciembre los servicios de los clústeres compartidos se suspenden, así que reanúdalos manualmente antes de copiar los datos.
- **El servidor:** si ya has alquilado uno, añade los datos de conexión que te dio el proveedor. Si no, el asistente de IA enumera primero planes y precios y no alquila nada hasta que aceptes.
- **Fecha límite y ventana de parada:** el asistente de IA planifica según tu fecha de vencimiento y te pregunta una vez más antes de cambiar.

A partir de ahí, el asistente de IA elige la forma adecuada de reconstruir cada servicio y restaurar sus datos según de qué tipo sea. Todo eso está en la guía de mudanza que lee, así que no tienes que explicárselo.

---

## ¿Prefieres hacerlo tú?

Si prefieres hacer la mudanza por tu cuenta, o quieres saber qué hace el asistente de IA en cada paso, consulta la documentación [Llegar desde Zeabur](https://oss.zeabur.com/docs/zeabur/get-started/from-zeabur-com/?utm_source=zeabur&utm_medium=blog&utm_campaign=migrate-to-zeabur-oss&utm_content=docs). Si antes quieres copiar tus datos de Zeabur, mira [Salir de Zeabur](/es-ES/blogs/migrate-from-zeabur).

---

## ¿Y si hay un problema?

Primero, pide al asistente de IA que resuma la situación y los mensajes de error. Para problemas de Zeabur OSS, búscanos en nuestro [Discord](https://zeabur.com/dc). Para los servicios en Zeabur, la exportación de datos o la facturación, sigue usando [Zeabur Support](https://zeabur.com/support).

El servicio Zeabur va a terminar, pero la forma de desplegar que conoces puede quedarse contigo en tu propio servidor. Pruébalo y sigue enviándonos tus sugerencias.
