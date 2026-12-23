# Por qué deberías usar Open Web UI con Zeabur AI Hub

> Gestiona LLMs locales e interfaces de chat con un despliegue de un solo clic.

<AIHubShutdownNotice />

Aquí tienes la traducción del contenido al español de España (es-ES):

Open Web UI es una potente interfaz web autoalojada que te ofrece una plataforma unificada para interactuar con múltiples modelos de IA —tanto locales como basados en API— a través de una interfaz limpia al estilo ChatGPT. Piénsalo como tu centro de mando personal de IA: una interfaz para dominarlos a todos, con control total sobre tus datos, costes y selección de modelos.

## TL;DR (Resumen rápido):

### ¿Por qué deberías usarlo?

-   **Privacidad y Propiedad de los Datos:** El mayor punto fuerte. Si ejecutas modelos locales, tus datos nunca salen de tu red (Bajo Tu Control). Si usas API, sigues controlando la interfaz y la base de datos del historial de chat localmente.
-   **Agnóstico del Modelo (Todo en uno):** No estás atado a un solo proveedor. Puedes tener un menú desplegable que te permite cambiar instantáneamente entre GPT-4o, Claude 3.5 Sonnet, Llama 3 y DeepSeek sin cambiar de pestaña ni iniciar sesión en diferentes sitios web.
-   **Control de Costes:** Puedes usar modelos gratuitos de código abierto (como Llama 3 o Mistral) para tareas sencillas y pagar solo por modelos de API "inteligentes" (como GPT-4) cuando realmente los necesites.
-   **Funcionalidades Potentes:** Incluye características avanzadas que a menudo están bloqueadas tras planes empresariales en otros lugares, como **RAG** (subir documentos para chatear con ellos), capacidades de búsqueda web e integración de generación de imágenes.

---

Hace unas semanas lanzamos nuestra nueva funcionalidad, [Zeabur AI Hub](https://zeabur.com/changelogs/aihub), una herramienta increíble con muchos modelos extraordinarios de los principales proveedores de IA de todo el mundo. No es otra alternativa más a OpenRouter/LiteLLM; sirve para reforzar nuestra funcionalidad en Zeabur, y Open Web UI será un gran exponente de ello. Cuando estos dos se combinan, Open Web UI será la cara de la IA, AI Hub será el motor de más de 20 modelos de IA, y Zeabur se convertirá en la columna vertebral de todo. ¿No te parece suficiente? Aquí tienes el poder específico de este *stack*:

### 1. El "Traductor Universal": Acceso Unificado para Pruebas Multimodelo

Aunque Open Web UI es compatible con varios de los principales proveedores de IA, el proceso de configuración de todo requiere cierta cantidad de tiempo y trámites: ir a la plataforma de la API de IA, rellenar los datos de la tarjeta de crédito, adquirir las claves API, pegarlas en Open Web UI y repetir el proceso varias veces.

-   **Sin Zeabur AI Hub:** Incluso si configuras todo correctamente, el siguiente dolor de cabeza que puedes encontrar es cuando finalmente llegan las facturas: te quedas con costes dispersos y sin una visibilidad clara de cuánto estás gastando en cada modelo. ¿Suena bastante caótico, verdad?
-   **Con Zeabur AI Hub:** Esta es tu solución todo en uno. **Zeabur AI Hub** actúa como una capa gestionada de LiteLLM, ofreciéndote al instante más de [20 modelos de IA de primer nivel](https://zeabur.com/ai-hub) listos para conectar directamente en Open Web UI. Lo mejor de todo es que consolida todo en tu facturación existente de Zeabur.
-   **El Poder: Comparación Simultánea de Modelos.**
    Dado que Zeabur AI Hub te da acceso instantáneo a todo el ecosistema de modelos, maximizas la fortaleza de ser "Agnóstico del Modelo" de Open Web UI. Puedes alternar entre **GPT-5, Claude 3.5 Sonnet y Gemini 3 pro** en la misma ventana de chat para comparar respuestas una al lado de la otra. Obtienes la flexibilidad de los modelos BYO (*Bring Your Own* o "Trae tu propio modelo") sin la fatiga de gestionar cuentas BYO.

### 2. Soberanía de la Privacidad y Redundancia "Indestructible"

Esta configuración te otorga dos ventajas críticas: aislamiento total de la base de datos y, a diferencia de otros proveedores de IA, estos no adquirirán datos de chats anteriores como solían hacer (ya no sentirás eso de "¿por qué me conoce tan bien?"). Otro problema es: ¿Qué pasa si el principal proveedor de la nube falla de nuevo? Tal como hemos cubierto antes con la caída de [cloudflare](https://zeabur.com/blogs/what-is-cloudflare-and-why-it-broke) y [AWS](https://zeabur.com/blogs/aws-latest-outage), esto también causó la caída mayor de montones de proveedores de IA. No te preocupes, también tenemos una solución para ti.

-   **El Escudo de Privacidad:** A diferencia de las interfaces web públicas gratuitas donde tus conversaciones a menudo se usan para entrenar los modelos, conectarse a través de API mediante **Zeabur AI Hub** garantiza privacidad de nivel empresarial. Tu historial de chat, documentos sensibles y contexto se almacenan de forma segura dentro de tu propia **base de datos del proyecto Zeabur**, no en el servidor de un proveedor. Tú eres dueño de tus datos y estos permanecen aislados de los proveedores de IA.
-   **El Escenario:** Estás trabajando con una fecha límite usando GPT-4o, y OpenAI sufre una caída global. En una interfaz web estándar, te quedarías atascado mirando una pantalla de error.
-   **La Solución:** Con **Zeabur AI Hub**, nunca te quedarás tirado. Como ofrecemos **más de 20 modelos de IA diferentes**, si un gigante cae, tienes un ejército de reservas listo. Simplemente puedes cambiar a Claude 3.5, Gemini o Llama 3 dentro de Open Web UI y seguir trabajando al instante. Nunca tienes que preocuparte por no tener "ninguna IA que usar".

### 3. La "Vista Dividida" (Chatear con Dos Modelos a la vez)

Esta es la mejor funcionalidad individual para demostrar el poder de la combinación de Zeabur AI Hub y Open Web UI.

![Vista Dividida](https://cdn.zeabur.com/open%20Web%20UI/side%20by%20side%20comparison.png)

-   **Qué es:** Puedes dividir tu pantalla y hacer el *mismo prompt* a varios modelos diferentes simultáneamente.
-   **Por qué probarlo:** Configura el lado izquierdo con Gemini 3 Pro Preview y el derecho con GPT-5. Pídeles que escriban un fragmento de código o un correo de marketing. Se ejecutarán en paralelo y verás al instante qué "cerebro" es mejor para tu tarea específica. Te convierte de usuario en juez.

## Cómo configurar Open Web UI con Zeabur AI Hub

Integrar Open Web UI con Zeabur AI Hub te permite gestionar tus LLMs locales e interfaces de chat sin problemas. Sigue esta guía para tener tu instancia funcionando y conectada en minutos.

### Paso 1: Desplegar Open Web UI

Primero, necesitas una instancia en ejecución de Open Web UI. Puedes desplegarla al instante usando la plantilla preconfigurada de Zeabur.

-   Haz clic en el botón **Deploy** (Desplegar) en la [página de la Plantilla Open Web UI](https://zeabur.com/templates/OSWTT7).
-   Espera a que termine el despliegue y luego abre el dominio proporcionado por Zeabur.

### Paso 2: Acceder al Panel de Administración

Una vez que tu sitio esté activo, abre la URL. Si es la primera vez que accedes a la instancia, se te pedirá que crees una cuenta de administrador.

1.  Regístrate/Inicia sesión en tu instancia de Open Web UI.
2.  Haz clic en el **Icono de tu Perfil** en la esquina inferior izquierda o superior derecha (dependiendo de tu versión).
3.  Selecciona **Admin Panel** (Panel de Administración) en el menú.

![Panel de Administración](https://cdn.zeabur.com/open%20Web%20UI/step%201%20for%20embed%20api%20key.png)

### Paso 3: Ir a Ajustes

Dentro del panel de control de Administración:

-   Busca el botón **Settings** (Ajustes), generalmente representado por un icono de engranaje en la barra de navegación.
-   Haz clic para abrir el menú de configuración.

### Paso 4: Configurar Conexiones

Para conectar con Zeabur AI Hub, necesitamos modificar los ajustes de conexión externa.

1.  Haz clic en la pestaña **Connections** (Conexiones) dentro del menú de Ajustes.
2.  Localiza la sección compatible con OpenAI.
3.  Haz clic en el signo **+ (Más)** o en el interruptor para añadir una nueva fuente de conexión API.

![Ajustes](https://cdn.zeabur.com/open%20Web%20UI/open%20web%20ui%20embed%20api%20key%20step%202.png)

### Paso 5: Generar Credenciales de Zeabur AI Hub

Necesitas una clave API para permitir que Open Web UI hable con los modelos de Zeabur.

1.  Abre una nueva pestaña del navegador y ve a tu **Panel de Control de Zeabur**.
2.  Navega a la sección **AI Hub**.
3.  Crea una nueva Clave API (si aún no lo has hecho) y copia tanto la **API Key** (Clave API) como la **API Endpoint / Base URL** (URL Base).

### Paso 6: Incrustar las Credenciales

Vuelve a tu pestaña de **Connections** en Open Web UI y pega las credenciales que acabas de generar en los campos correspondientes:

-   **Base URL:** Pega aquí la URL del Endpoint de Zeabur AI Hub (ej., `https://hnd1.aihub.zeabur.ai/`).
-   **API Key:** Pega aquí tu Clave API única de Zeabur AI Hub.

![Incrustar Credenciales](https://cdn-console.zeabur.com/f/MNqsx/embed%20ai%20api%20key%20step%203.png)

### Paso 7: Guardar y Verificar

1.  Haz clic en el botón **Save** (Guardar) en la parte inferior de la pantalla.
2.  Para verificar la conexión, haz clic en el botón **Verify** (Verificar) si está disponible, o vuelve a la interfaz principal de chat.
3.  Selecciona un modelo del menú desplegable; ahora deberías ver los modelos disponibles a través de Zeabur AI Hub.

Ya estás listo para chatear usando Open Web UI impulsado por Zeabur AI Hub.

![Verificar Conexión](https://cdn.zeabur.com/open%20Web%20UI/multi%20models%20step%204.png)

## Resumen: El Stack

-   **Open Web UI** proporciona la **Experiencia** (Chat, RAG, Historial, Voz, Generación de Imágenes).
-   **Zeabur AI Hub** proporciona la **Infraestructura** (Estandarización, Fiabilidad, Control de Costes, Seguridad).

**En resumen:** Usar Open Web UI sin Zeabur AI Hub es como tener un buen plato con condimentos limitados. Usarlos juntos es como tener un gran filete con varios aderezos, que cambia de sabor automáticamente cuando quieras, y todo gestionado por ti.

**Open Web UI** es una interfaz de usuario de código abierto y autoalojada diseñada para permitirte interactuar con Modelos Grandes de Lenguaje (LLMs) totalmente bajo tus propios términos. Aquí es donde entra Zeabur: un clic y listo para empezar.

Piénsalo como una plataforma de modelos "BYO" (Trae tu propio modelo). En lugar de ir a `chatgpt.com` para usar los modelos de OpenAI o a `claude.ai` para los de Anthropic, instalas Open Web UI en tu propio ordenador o servidor. Luego lo conectas a cualquier modelo de IA que desees, ya sea ejecutándose localmente en tu máquina (a través de herramientas como Ollama) o alojado en la nube (a través de APIs de OpenAI, Anthropic, Groq, etc.).

---

### Comparativa: Open Web UI vs. Versiones Web Oficiales de ChatGPT/Claude

| Característica | Open Web UI | Web UIs Oficiales (ChatGPT / Claude) |
| --- | --- | --- |
| **Privacidad** | **Alta.** El historial de chat se almacena localmente en tu dispositivo. | **Baja/Media.** Tus chats se almacenan en sus servidores y pueden usarse para entrenamiento (a menos que lo desactives). |
| **Modelos** | **Ilimitados.** Mezcla y combina modelos locales (Ollama) y APIs en la nube (OpenAI, Anthropic, Google). | **Bloqueados.** Solo puedes usar los modelos que esa compañía específica proporciona. |
| **Coste** | **Software Libre.** Pagas solo por tu propio hardware o tokens de uso de API. | **Suscripción.** Generalmente ~$20/mes para acceder a los mejores modelos. |
| **Experiencia** | **Personalizable.** Puede parecer "técnica". Tú gestionas las conexiones. Genial para usuarios avanzados. | **Pulida.** "Simplemente funciona". Extremadamente fluida, no requiere configuración. |
| **Tecnología Única** | **Pipelines.** Puedes escribir scripts para alterar cómo responde la IA (ej., "traducir siempre al francés"). | **Funciones Nativas.** Los "Artifacts" de Claude (previsualizaciones de código en vivo) o el "Modo de Voz" de ChatGPT suelen ser más fluidos que los equivalentes de código abierto. |

## **El Veredicto:**

Usa **Open Web UI** si eres desarrollador, entusiasta de la privacidad o un usuario avanzado (*power user*) que quiere control total. Usa la **Web de ChatGPT/Claude** si quieres una experiencia fácil, sin fricción y no te importa la cuota de suscripción.
