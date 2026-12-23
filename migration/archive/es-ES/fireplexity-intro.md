# Fireplexity: la respuesta de código abierto a la búsqueda impulsada por IA

> Despliega y personaliza tu propio motor de respuestas con IA usando Fireplexity y Zeabur.

### Fireplexity: la respuesta de código abierto a la búsqueda impulsada por IA

¿Cansado de examinar un sinfín de enlaces para encontrar una respuesta sencilla? Fireplexity está aquí para cambiar eso. Como un «motor de respuestas» de código abierto, proporciona respuestas directas y resumidas a tus preguntas, con citas de sus fuentes. Es una potente alternativa a herramientas como Perplexity AI, con una diferencia clave: puedes alojarlo tú mismo, lo que te da un control total sobre tus datos y su funcionamiento.

Desarrollado por el equipo detrás del servicio de web scraping Firecrawl, Fireplexity está diseñado para desarrolladores y para cualquiera que quiera crear una experiencia de búsqueda con IA personalizada.

**Características principales:**

- **Código abierto y autohospedado:** obtienes todo el código base, lo que permite una personalización completa y la libertad de ejecutarlo en tus propios servidores.
- **Búsqueda web en tiempo real:** gracias a la API de Firecrawl, Fireplexity rastrea la web en tiempo real para ofrecer la información más actualizada disponible.
- **Respuestas sintetizadas por IA con citas:** utiliza modelos de IA como GPT-4o-mini para generar respuestas claras, con cada dato vinculado a su fuente para facilitar la verificación. Incluso puedes intercambiar otros modelos compatibles con OpenAI.
- **Rápido y fácil de implementar:** con una pila de tecnología moderna, puedes tener tu propio motor de respuestas en funcionamiento en cuestión de minutos.

**¿Qué puedes hacer con él?**

Las posibilidades son enormes. Puedes crear una potente búsqueda interna para la base de conocimientos de tu empresa, crear una herramienta de investigación especializada para un campo específico o incluso desarrollar un motor de búsqueda de nicho para tu comunidad. En resumen, Fireplexity te da el poder de crear tu propia experiencia de búsqueda inteligente y personalizada.

## Cómo implementar Fireplexity en Zeabur: una guía completa

Zeabur es una plataforma pensada para desarrolladores que permite implementar aplicaciones con el mínimo esfuerzo. En esta guía, te explicaré cómo implementar la plantilla de Fireplexity en Zeabur en sencillos pasos.

### Requisitos previos

- Una cuenta de Zeabur
- Clave de API de Groq
- Clave de API de Firecrawl

### Paso 1: Primeros pasos con Zeabur

Primero, crea una cuenta en Zeabur si aún no la tienes. Zeabur ofrece una interfaz fácil de usar en la que puedes implementar varias aplicaciones sin tener que lidiar con configuraciones complejas.

### Paso 2: Implementar la plantilla de Fireplexity

- Encuentra la plantilla de Fireplexity en el mercado de plantillas de Zeabur.
- Toca el botón «Deploy» (Implementar) para comenzar el proceso de implementación.
- Sigue las instrucciones que aparecen en pantalla para proceder con la implementación.

![](https://cdn-console.zeabur.com/f/MJgTx/Screenshot%202025-09-09%20at%209.09.55%E2%80%AFAM.png)

### Paso 3: Configurar las claves de API de Groq

Deberás configurar tu clave de API de Groq para que Fireplexity funcione correctamente:

- Ve a https://console.groq.com/home y regístrate para obtener una cuenta.
  ![](https://cdn-console.zeabur.com/f/qk3tW/Screenshot%202025-09-08%20at%203.36.46%E2%80%AFPM.png)
- Una vez que hayas iniciado sesión, crea tu propia clave de API de Groq a través del panel de control.
  ![](https://cdn-console.zeabur.com/f/40ETq/Screenshot%202025-09-08%20at%203.38.19%E2%80%AFPM.png)
- Copia la clave de API, ya que la necesitarás durante la configuración de Fireplexity en Zeabur.

### Paso 4: Configurar las claves de API de Firecrawl

Del mismo modo, deberás configurar las claves de API de Firecrawl:

- Crea una nueva cuenta en Firecrawl a través de su página de registro.
  ![](https://cdn-console.zeabur.com/f/xyrcy/Screenshot%202025-09-08%20at%203.32.57%E2%80%AFPM.png)
- Ve al panel izquierdo del panel de control de usuario y busca el botón «API keys» (Claves de API).
  ![](https://cdn-console.zeabur.com/f/5JWsW/Screenshot%202025-09-08%20at%203.33.13%E2%80%AFPM.png)
- Genera y copia tu clave de API de Firecrawl.
  ![](https://cdn-console.zeabur.com/f/JYdhk/Screenshot%202025-09-08%20at%203.33.18%E2%80%AFPM.png)

### Paso 5: Configurar la implementación

Después de obtener ambas claves de API:

- Vuelve a la configuración de implementación de Zeabur.
- Introduce las claves de API de Groq y Firecrawl cuando se te solicite.
- Configura cualquier ajuste adicional que necesites para tu caso de uso específico.
  ![](https://cdn-console.zeabur.com/f/nRNCa/Screenshot%202025-09-08%20at%203.30.47%E2%80%AFPM.png)

### Paso 6: Completar la implementación

Una vez que todas las configuraciones estén establecidas:

- Finaliza el proceso de implementación.
  ![](https://cdn-console.zeabur.com/f/a5Kfp/Screenshot%202025-09-08%20at%203.41.29%E2%80%AFPM.png)
- Zeabur se encargará automáticamente del proceso de implementación, incluida la creación y el alojamiento de tu instancia de Fireplexity.
- Espera a que se complete la implementación, lo que normalmente solo tarda unos minutos.
  ![](https://cdn-console.zeabur.com/f/BkGUz/Screenshot%202025-09-08%20at%209.54.36%E2%80%AFPM.png)

### Paso 7: Acceder a tu instancia de Fireplexity

Después de una implementación exitosa:

- Zeabur te proporcionará una URL para acceder a tu instancia de Fireplexity.

![](https://cdn-console.zeabur.com/f/gRbT3/Screenshot%202025-09-08%20at%209.54.28%E2%80%AFPM.png)

- Opcionalmente, puedes configurar un dominio personalizado a través del sistema de gestión de dominios de Zeabur.

![](https://cdn-console.zeabur.com/f/7yDfG/Screenshot%202025-09-09%20at%209.20.20%E2%80%AFAM.png)

### Paso 8: Empezar a usar Fireplexity

- Ahora puedes acceder a Fireplexity a través de [Zeabur.com](http://Zeabur.com).

![](https://cdn-console.zeabur.com/f/WrBTO/Screenshot%202025-09-08%20at%209.54.46%E2%80%AFPM.png)

- Puedes buscar contenido utilizando la API de Firecrawl para el web scraping y ver los resultados generados por Groq.

![](https://cdn-console.zeabur.com/f/w6kC6/Screenshot%202025-09-08%20at%209.55.32%E2%80%AFPM.png)

### Beneficios de implementar en Zeabur

Zeabur ofrece varias ventajas para tu implementación de Fireplexity:

- Escalado automático en función de la demanda.
- CI/CD integrado sin configuraciones complejas.
- Modelo de precios de pago por uso.
- Gestión de dominios sencilla.
- Gestión de archivos a través de una consola web con GUI.

**Experiencia para desarrolladores**

- Panel de control intuitivo para gestionar proyectos y servicios.
- Registros de implementación y supervisión del estado en tiempo real.
- Generación automática de dominios para aplicaciones web.
- Compatibilidad con múltiples lenguajes de programación (Node.js, Python, Go, PHP, Rust, .NET y más).

**Infraestructura flexible**

- Clústeres compartidos con un modelo de precios de pago por uso.
- Opción de conectar tus propios servidores dedicados para tener precios fijos.
- Regiones globales disponibles para un rendimiento óptimo.

**Precios rentables**

- Plan para desarrolladores: 5 $/mes + cargos basados en el uso para los recursos compartidos.
- Servidores dedicados: precios mensuales fijos para tener costes predecibles.
- Paga solo por lo que realmente utilizas.

**Amplia biblioteca de plantillas**

- Plantillas preconfiguradas para servicios populares (bases de datos, herramientas autohospedadas).
- Implementación rápida de servicios como PostgreSQL, MySQL, n8n, Supabase y más.
- No es necesario configurar manualmente sistemas complejos.

**Escalabilidad y fiabilidad**

- Escalado automático en función de la demanda.
- Supervisión y comprobaciones de estado integradas.
- Gestión de infraestructuras profesionales.

**Sencillez y velocidad**

- Implementación directa desde repositorios de GitHub o código fuente cargado.
- Detección automática de frameworks y generación de Dockerfile.
- Implementación con un solo clic con una configuración mínima requerida.

Tanto si estás implementando un simple sitio web estático, una aplicación compleja de pila completa o necesitas servicios de apoyo como bases de datos, Zeabur agiliza todo el proceso de implementación para que puedas centrarte en desarrollar en lugar de en gestionar la infraestructura.

Con estos pasos, deberías tener una instancia de Fireplexity totalmente funcional ejecutándose en la plataforma de Zeabur. Todo el proceso está diseñado para ser sencillo, lo que te permite centrarte en usar Fireplexity en lugar de en gestionar su infraestructura de implementación.
