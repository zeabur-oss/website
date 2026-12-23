# Zeabur Agent Skills: su agente de programación ahora puede gestionar sus servidores

> Del Vibe Coding al Vibe Deploying: instale un plugin de Claude Code y Claude Code podrá alquilar servidores, desplegar aplicaciones, gestionar bases de datos y vincular dominios desde su terminal.

<AIHubShutdownNotice />

**TL;DR:** Zeabur Agent Skills es un conjunto de Claude Code skills (archivos de instrucciones en markdown) — una vez instalados, su Claude Code puede alquilar servidores, desplegar proyectos, activar modelos de IA, gestionar bases de datos y registrar dominios, todo sin salir de la terminal ni abrir un solo dashboard.

**Glosario rápido:**
- **Claude Code**: el agente de programación de Anthropic
- **Agent Skills**: la funcionalidad de Anthropic — archivos de instrucciones en markdown que enseñan nuevas capacidades a Claude Code
- **Zeabur Agent Skills**: nuestro conjunto de Agent Skills que enseña a Claude Code cómo operar Zeabur

---

## ¿Por qué su agente de programación todavía no puede desplegar por usted?

Cursor, [Claude Code](https://www.anthropic.com/claude-code) y GitHub Copilot han bajado la barrera para escribir código como nunca antes. Un desarrollador solitario acompañado de un agente de programación puede producir en horas lo que antes requería semanas de un equipo entero. El vibe coding — construir con lenguaje natural, iterar por intuición — se ha convertido en el flujo de trabajo diario de un número creciente de desarrolladores.

Pero una vez escrito el código, **las cosas se atascan con la misma rapidez de siempre**. A principios de 2026, 10.000+ desarrolladores en Zeabur ya están delegando el deploy y las operaciones a agentes de IA, y la cifra sigue subiendo.

Su agente puede escribir un sistema de ticketing completo pero no puede levantarle un servidor — usted todavía tiene que abrir la AWS Console para elegir el tipo de instancia, pegar variables de entorno en un dashboard, configurar el DNS en otro panel distinto, y luego volver a la terminal para comprobar si el servicio realmente está vivo. La brecha que la IA no ha cerrado no está en el código, **está en todo lo que viene después**.

Zeabur no es otra plataforma de deploy — es su **AI DevOps Engineer**, ese rol que hay en cada equipo encargado de resolver la infra, el deploy y las operaciones del día a día, solo que esta vez es la IA quien hace el trabajo. No un botón de deploy. Algo que juzga, debuggea, decide y actúa directamente sobre su infraestructura.

**Agent Skills** es el primer paso en esa dirección — un conjunto de skills construidas sobre la [funcionalidad Agent Skills de Anthropic](https://www.anthropic.com/news/skills) (archivos de instrucciones en markdown) que enseñan a su agente de programación cómo operar el CLI de Zeabur: alquilar servidores, desplegar aplicaciones, gestionar bases de datos, configurar dominios, todo mediante conversación en lenguaje natural.

---

## ¿Cómo se instala Zeabur Agent Skills?

El conjunto es un único plugin de Claude Code (se instala una sola vez con `claude plugin`) que agrupa 30+ skills individuales — cada una es un archivo SKILL.md que enseña a Claude Code una operación específica de Zeabur. Sin API key que registrar, sin archivo de configuración que vigilar, unos pocos segundos para darle a su agente de programación el know-how necesario para operar Zeabur. La [documentación de Zeabur Claude Code Skills](https://zeabur.com/docs/developer/claude-code-skills) cubre cada flag del CLI y cada opción de plugin; aquí tiene las rutas de instalación que usará en el día a día:

**Claude Code (recomendado):**

```bash
claude plugin marketplace add zeabur/agent-skills
claude plugin install zeabur@zeabur
```

También puede ejecutarlo desde dentro de Claude Code mediante el slash command `/plugin`.

> ¿Ya lo tiene instalado? Actualice a la última versión: `claude plugin update zeabur@zeabur`

Una vez instalado no tiene que elegir nada a mano: Claude Code detecta cuándo una tarea coincide con una de estas skills y carga el SKILL.md correspondiente bajo demanda. Las skills son solo la capa de know-how — le indican a Claude qué comando `npx zeabur` encaja con su petición, y la ejecución real sigue corriendo por su CLI de Zeabur.

---

## ¿Qué puede hacer Zeabur Agent Skills?

Una vez instalado, Claude Code gana **30+ skills que se leen bajo demanda** — ahí es donde arranca el vibe deploying (extender ese mismo flujo de lenguaje natural del vibe coding al deploy, las operaciones y la depuración). Un vistazo rápido a lo amplia que es la distancia entre vibe coding y vibe deploying:

| Tarea | Enfoque tradicional | Con Agent Skills |
|------|---------------------|-------------------|
| Alquilar un servidor | 5 pestañas comparando precios, configuración manual, 15 min | Una frase, 30 seg |
| Desplegar una app | Escribir Dockerfile + configurar CI/CD, más de 30 min | Una frase, 38 seg |
| Conectar una API de IA | Registrar OpenAI + añadir tarjeta + gestionar keys | Una frase, configurado automáticamente |
| Gestionar base de datos | Abrir pgAdmin, conectar, escribir queries | Una frase, ejecutada directamente en la terminal |
| Comprar + vincular dominio | Saltar entre 4 interfaces, 20 min | Una frase, 2 min |
| Debuggear | SSH + leer logs + editar config + reiniciar | Una frase, diagnóstico y reparación automáticos |

Cada escenario que verá a continuación es una porción del mismo arco — Claude Code pasando de agente de programación a AI DevOps Engineer, del vibe coding al vibe deploying.

### ¿Cómo comparar y alquilar un servidor desde la terminal?

La forma tradicional implica abrir cinco pestañas del navegador — AWS, Hetzner, Linode, DigitalOcean — comparando specs y precios en todas ellas, luego aprovisionando la instancia manualmente y configurando SSH, un proceso que se lleva por lo menos quince minutos.

Ahora basta con decir:
> "Muéstrame opciones de servidor de 2 vCPU / 4 GB RAM de Linode, GCP y Hetzner — compara precios y regiones disponibles"

Claude Code consulta en tiempo real los planes, regiones, precios y tráfico de salida de cada proveedor y los pone delante de usted. Cuando vea uno que encaje, otra frase como "alquila el de Hetzner en Helsinki" lo aprovisiona — sin dashboards, sin cambiar de pestaña, solo la terminal.

![Claude Code comparando planes y regiones de servidores de Hetzner, Linode y GCP desde la terminal](https://cdn.zeabur.com/blogs/zeabur-agent-skills-guide/1.png)

### ¿Cómo desplegar un proyecto de Claude Code en una sola frase?

Se ha pasado la tarde construyendo una app completa en Next.js con Claude Code, y ahora está en el paso del deploy donde tradicionalmente tendría que aprender Docker, montar un pipeline de CI/CD y averiguar los comandos de build correctos — fácilmente media hora de configuración antes de que algo salga realmente al aire.

Ahora basta con decir:
> "Despliega este proyecto en mi servidor de Hetzner"

Claude Code detecta automáticamente el framework, se encarga del build y del upload, y **38 segundos después su app está en vivo en `https://my-app.zeabur.app`**. Si hay un problema con el Dockerfile, Agent Skills lo genera o lo corrige automáticamente. Para un caso de estudio completo de vibe coding a producción, [este build de Next.js + Ghost SEO](https://zeabur.com/blogs/vibe-coding-ai-zeabur-nextjs-react-ghost-seo) lo recorre de principio a fin.

### ¿Cómo usar GPT-4o y Claude sin registrarse para obtener API keys?

Su app necesita capacidades de IA pero preferiría no registrar otra cuenta más de OpenAI, añadir una tarjeta de crédito y gestionar un conjunto más de API keys — todo lo cual suma otra interrupción en su flujo de trabajo.

Basta con decir:
> "Mi app necesita funcionalidades de IA, configúrame la API"

Claude Code activa Zeabur AI Hub y configura automáticamente las variables de entorno `OPENAI_API_KEY` y `OPENAI_BASE_URL`, de modo que su app puede usar el SDK estándar de OpenAI para llamar a GPT-4o, Claude, [Gemini](https://deepmind.google/technologies/gemini/), DeepSeek y más — **sin cambios en el código, facturado directamente a su cuenta de Zeabur**. La dirección inversa también funciona: [apunte el propio Claude Code a AI Hub](https://zeabur.com/blogs/use-claude-code-with-ai-hub) para un consumo de tokens de pago por uso, sin gasto desperdiciado.

### ¿Cómo consultar su base de datos directamente desde la terminal?

El enfoque tradicional significa encontrar la connection string, abrir pgAdmin o DBeaver, conectar, y finalmente escribir su query — solo dejar el entorno listo ya lleva varios minutos.

Ahora basta con decir:
> "¿Qué hay en mi base de datos? Añade un usuario de prueba"

Claude Code entra en su contenedor de PostgreSQL, lista las tablas, ejecuta el INSERT y reporta los resultados. Las queries más complejas también funcionan en lenguaje natural — "lista los usuarios que se registraron la semana pasada pero nunca pagaron", "agrupa los eventos con duración superior a 5 segundos" — Claude arma el SQL, lo ejecuta y le devuelve una tabla limpia. `mongosh`, `redis-cli` y `mysql` siguen exactamente el mismo patrón — **su terminal es su herramienta de gestión de bases de datos**.

### ¿Qué pasa cuando su app lanza errores — puede el agente debuggearla?

Es medianoche, llega la notificación, su app sigue devolviendo 500. La respuesta tradicional implica hacer SSH al contenedor, leer logs, encontrar la causa raíz, editar la config y reiniciar — el ciclo completo toma al menos media hora, suponiendo que recuerde todos los comandos correctos.

Basta con decir:
> "La app sigue devolviendo 500, ayúdame a revisar"

Claude Code extrae automáticamente los logs de runtime, identifica el error (digamos que `JWT_SECRET` está vacío), establece el valor correcto, reinicia el servicio y ejecuta un test para confirmar — **todo el flujo de debugging resuelto en una sola conversación**.

### ¿Cómo comprar un dominio, configurar el DNS y vincularlo todo de una vez?

La forma tradicional es comprar el dominio en Namecheap, añadir un registro A en el panel de DNS, volver a la plataforma de deploy para vincularlo, y esperar a que se emita el certificado SSL — cuatro pasos repartidos entre al menos cuatro interfaces diferentes.

Basta con decir:
> "Compra myapp.dev y apúntalo a mi app"

Claude Code busca dominios disponibles, completa el registro (8,99 $/año), configura los registros DNS, lo vincula a su servicio y activa el SSL — **una conversación, los cuatro pasos hechos**.

<BlogSignupCTA
  title="¿Quiere enterarse primero cuando se lancen nuevas skills?"
  description="Cada vez que Agent Skills incorpora una nueva skill, publica una actualización importante, o conecta una nueva integración con Claude, usted se entera primero. Nada más."
  buttonText="Recibir actualizaciones de skills"
  note="Un correo de confirmación, después silencio hasta que haya novedades."
  surveyId="019da9c2-70d6-0000-a7aa-8afc367124a9"
/>

---

## ¿Qué pasa cuando las cosas salen mal? ¿Hasta qué punto es capaz el agente de debuggear?

Todos los escenarios anteriores se ven suaves, pero los deploys del mundo real siempre implican tropiezos, y el valor real de Agent Skills no está solo en ahorrar tiempo cuando las cosas funcionan — **está en encontrar respuestas cuando no lo hacen**.

Tres de las trampas más comunes en un deploy:

**Port Mismatch — deploy exitoso pero no se puede conectar**

Su app escucha en el 8080 pero el proxy apunta por defecto al 3000, lo que resulta en `dial tcp: connection refused` — esta es la trampa más común para quienes se inician en el deploy. El diagnóstico `port-mismatch` de Agent Skills compara automáticamente el puerto de escucha de la app con la configuración del proxy, encuentra el desajuste y lo corrige. Usted solo dice "mi servicio no conecta".

**Startup order — la base de datos no está lista cuando arranca la app**

Su app intenta conectarse a PostgreSQL al arrancar pero el contenedor de la base de datos aún se está inicializando, lanzando `connection refused`. Reiniciar puede solucionarlo una vez, pero chocará con el mismo problema en el próximo deploy. La capacidad `startup-order` de Agent Skills reconoce este patrón y configura el orden correcto de dependencias entre servicios, resolviendo el problema de raíz en lugar de solo esquivarlo.

**Migration stuck — el servicio muestra "waiting" indefinidamente**

Su app espera que un servicio migrator separado complete las migraciones de base de datos antes de arrancar, pero Zeabur no conoce esta dependencia, así que el servicio se queda atascado en estado de espera. Agent Skills detecta el patrón de migration-waiting y o bien le guía para configurar correctamente el servicio migrator o ejecuta el comando de migración directamente dentro del contenedor.

Estos no son problemas hipotéticos — son casos reales que el equipo de soporte de Zeabur gestiona cada día, y Agent Skills convierte esa experiencia acumulada de troubleshooting en flujos de diagnóstico automatizados.

---

## ¿Qué hay dentro de Zeabur Agent Skills? El mapa completo de 30+ skills

| Categoría | Skills | Descripción |
|----------|--------|-------------|
| **Deployment** | deploy, dockerfile, template-deploy, deployment-logs, template-backup, database, object-storage | Desplegar proyectos locales o repositorios de GitHub, auto-generar Dockerfiles, desplegar templates del marketplace, desplegar bases de datos / object storage, ver logs |
| **Servers** | server-catalog, server-rent, server-list | Navegar planes y precios de proveedores, aprovisionar servidores, comprobar estado / reiniciar / SSH |
| **Service Mgmt** | service-list, service-delete, service-exec, service-metric, restart, update-service | Listar servicios, entrar a contenedores, comprobar CPU/Memoria, reiniciar, actualizar config |
| **Domains & DNS** | domain-url, domain-register, domain-dns, email | Vincular dominios, buscar y registrar dominios, gestionar registros DNS, configurar Zeabur Email (ZSend) |
| **Env Variables** | variables | CRUD para variables de entorno |
| **AI Services** | ai-hub | Gestionar tenants de AI Hub, API keys, recarga de saldo, consultas de uso |
| **Projects** | project-create, project-delete | Crear o eliminar proyectos |
| **Templates** | template, template-publish | Escribir y validar el YAML de template, publicar al marketplace |
| **Debugging** | port-mismatch, startup-order, migration, auth | Reparar desajustes de puerto, orden de arranque de servicios, migraciones atascadas, problemas de auth |

Las 30+ skills están disponibles como código abierto en [github.com/zeabur/agent-skills](https://github.com/zeabur/agent-skills) (MIT). ¿Falta alguna skill que necesite, o cree que alguna podría funcionar mejor? Los PRs son bienvenidos.

---

## ¿Qué significa Zeabur Agent Skills para usted?

Formas distintas de equipo, puntos de entrada distintos — las dos rutas que siguen son paralelas, no una escalera de upgrade.

### Self-Serve Builder: su equipo tiene ingenieros y solo quiere que el deploy esté resuelto

Puede que sea un desarrollador full-stack solo o una pequeña startup de IA de tres a cinco personas — en cualquier caso, **alguien en su equipo sabe escribir código, pero nadie debería estar gastando su tiempo en DevOps**.

Está corriendo varios proyectos a la vez, cada uno requiriendo su propio ciclo de "aprovisionar → configurar → desplegar → vincular dominio", y cada minuto gastado en infra es un minuto no gastado en producto. Agent Skills le permite delegar el asunto completo a la IA — una conversación por proyecto, y una suscripción al Team Plan cubre a todo el equipo.

Haga las cuentas: un servidor Hetzner a 9 $/mes, un dominio a 8,99 $/año, AI Hub en pago por uso — la factura completa de infra de un MVP se queda cómodamente por debajo de 15 $/mes. Un ingeniero DevOps junior cuesta varios miles al mes. Las horas que usted personalmente pierde dentro de dashboards no aparecen en ninguna factura, pero ya sabe que el número no es pequeño.

### Enterprise Client: el dolor es específico, pero no hay ingenieros en el equipo

Puede nombrar el problema en una frase — automatizar el flujo de atención al cliente, reemplazar la hoja de cálculo de reporting interno, convertir los datos de ventas en un dashboard en vivo — pero nadie en su equipo ejecuta `npx` ni lee salida de terminal. Hasta ahora ese tipo de necesidad tenía dos rutas: hacer cola detrás de IT, o subcontratarlo como un proyecto de seis cifras.

¿Las 30+ skills de arriba? No tiene que aprenderlas. Agent Skills no solo cambió el flujo de trabajo de ingeniería — cambió cómo Zeabur entrega Enterprise. Una vez al mes, usted se sienta a un workshop de medio día con un Forward Deployed Engineer (FDE — el rol de origen Palantir del ingeniero que entrega el producto en el propio entorno del cliente). Usted trae la petición. El FDE maneja la terminal en vivo con Agent Skills. El producto está en su dominio al final del día. No un "entréguenos una spec, espere tres meses" — una primera versión funcional dentro de medio día.

Esto no es outsourcing de proyecto — la infraestructura, el repo, las cuentas, todo se queda de su lado. El trabajo del FDE es conectar el agente al lenguaje de su negocio, no escribir código por usted. Después de un ciclo o dos, su equipo de operaciones maneja el agente por sí mismo para las iteraciones del día a día, de modo que no se queda esperando a que alguien cambie una línea de código.

---

## ¿Cómo le lleva Zeabur Agent Skills de cero a producción en una sola conversación?

Copie esto directamente a su Claude Code:

```
Rent me a 2 vCPU / 4 GB server on Hetzner Helsinki, then deploy my current project to it.
After deployment, enable AI Hub for API access, add email sending capability, buy myapp.dev
and bind it to the service, and finally deploy a PostgreSQL database linked to my app.
```

Claude Code ejecuta en orden: aprovisionar servidor (9 $/mes) → detectar framework y desplegar → activar AI Hub y fijar variables de entorno → crear Zeabur Email e inyectar las credenciales SMTP → registrar dominio, configurar DNS y SSL → desplegar base de datos y vincular automáticamente `DATABASE_URL`.

**Coste total:** Servidor 9 $/mes + dominio 8,99 $/año. Un mensaje, cero dashboards.

---

## ¿Cómo empieza con Zeabur Agent Skills?

```bash
claude plugin marketplace add zeabur/agent-skills && claude plugin install zeabur@zeabur
```

Una vez instalado, abra Claude Code y empiece a hablar con su infraestructura. La demo completa de capacidades y la biblioteca de ejemplos viven en [zeabur.com/skills](https://zeabur.com/skills).

<BlogSignupCTA
  title="¿Skills instaladas? Despliega tu primer servicio"
  description="Una conversación para alquilar un servidor, desplegar y gestionar la base de datos — Free Plan para empezar, Team Plan cuando tu equipo crezca."
  buttonText="Empezar gratis"
  note="Sin tarjeta de crédito."
  secondaryHref="/pricing"
  secondaryText="¿Escalar al equipo? Ver planes"
/>
