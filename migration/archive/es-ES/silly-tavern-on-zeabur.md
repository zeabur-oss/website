# Creando un Bot de IA Personalizado con Silly Tavern en Zeabur

> Una guía paso a paso para desplegar tu propio compañero de rol con IA sin mantenimiento.

<AIHubShutdownNotice />

## Crea tu comunidad de Chatbots de IA: Guía paso a paso para Silly Tavern en Zeabur

¿Alguna vez has soñado con tener tu propio servidor de chat privado poblado con personajes de IA únicos? Imagina elaborar tramas intrincadas, participar en conversaciones grupales dinámicas o simplemente tener una charla amistosa con un bot de tu propia creación. Con el poder de Silly Tavern y la facilidad de **Zeabur**, esto no es solo un sueño: puedes hacerlo realidad en segundos.

Esta guía te llevará a través de todo el proceso, desde la creación de una clave API de IA (API Key) en [Zeabur AI Hub](https://zeabur.com/ai-hub) hasta la creación de animados chats grupales. Seguiremos un caso de uso práctico para ilustrar cada paso.

### **Paso 1: Desplegar tu instancia de Silly Tavern en Zeabur**

El primer paso es poner en marcha tu instancia de Silly Tavern.

1. Ve a la [página de plantillas de Zeabur](https://zeabur.com/templates).
2. Busca "Silly Tavern" y haz clic en desplegar (deploy).
3. Durante la configuración, elige un nombre de dominio (ej: `mi-taberna.zeabur.app`).
4. Una vez que el estado del despliegue muestre "Running" (En ejecución), haz clic en tu nombre de dominio para abrir tu nuevo sitio de Silly Tavern.

**[👉 Nota de navegación: ¡Importante! Mantén tu nuevo sitio web de Silly Tavern abierto en una pestaña. Volveremos a él en el Paso 3.]**

### **Pasos 2 y 3: La clave de la conversación - Configurar tu API Key**

Este es el paso más crucial. Tu chatbot necesita un "cerebro", lo cual requiere una API Key (Clave API). Usaremos Zeabur AI Hub para esto.

### **Parte A: Obtener la clave de Zeabur**

**[👉 Nota de navegación: Deja abierta la pestaña de Silly Tavern. Abre una NUEVA pestaña del navegador para este paso.]**

1. Ve a la página de [Zeabur AI Hub](https://zeabur.com/ai-hub).
2. Haz clic en **"Create API Key"** (Crear clave API).
3. Ponle un nombre a tu clave y haz clic en **"Create Key"** (Crear clave).
4. **Copia la API Key** inmediatamente y guárdala en un lugar seguro (no se volverá a mostrar).
5. En la misma página, busca la **Endpoint URL** (URL del punto final). Copia la más cercana a tu ubicación (ej: `https://sfo1.aihub.zeabur.ai/`).

### **Parte B: Conectar la clave a Silly Tavern**

**[👉 Nota de navegación: Ahora, cierra la pestaña de Zeabur AI Hub y vuelve a tu pestaña de Silly Tavern.]**

1. En la interfaz de Silly Tavern, mira en la barra superior y busca el **icono de conexión API** (generalmente parece un **Enchufe 🔌**).
2. En el menú que se abre:
    - **API Type (Tipo de API):** Selecciona **"OpenAI Compatible"**.
    - **API Key (Clave API):** Pega la clave que acabas de crear.
    - **Custom Endpoint (Endpoint personalizado):** Pega la URL que copiaste (ej: `https://sfo1.aihub.zeabur.ai/`).
3. Haz clic en **Connect** (Conectar). Una luz verde o un mensaje de éxito indica que estás listo.

### **Paso 4: Ajustar la mente de tu IA**

Ahora que el cerebro está conectado, ajustemos cómo piensa.

**[👉 Nota de navegación: Quédate en el menú de API/Enchufe 🔌, o busca el icono de la "A" / Deslizadores para la configuración de generación de texto.]**

- **Token Context (Memory / Memoria de contexto):** Configúralo entre **4096 y 8192**. Esto determina cuánto de la conversación recuerda la IA.
- **Max Response Length (Longitud máxima de respuesta):** Configúralo entre **200 y 400 tokens**. Esto controla cuánto habla la IA de una sola vez.
- **Top K (Creativity / Creatividad):** Configúralo entre **20 y 50**.

### **Paso 5: Poblar tu mundo - Importar personajes**

¡Una taberna vacía no es divertida! Consigamos algunos personajes.

### **Parte A: Encontrar una tarjeta de personaje**

**[👉 Nota de navegación: Abre una NUEVA pestaña y ve a un sitio web de biblioteca de personajes.]**

1. Navega por [aicharactercards.com](http://aicharactercards.com/) o [chub.ai](http://chub.ai/).
2. Encuentra un personaje que te guste.
3. Busca el botón **"Copy URL"** (Copiar URL) (o haz clic derecho en el botón "Download" y selecciona "Copiar dirección del enlace").

### **Parte B: Importar en Silly Tavern**

**[👉 Nota de navegación: Vuelve a tu pestaña de Silly Tavern.]**

1. Haz clic en el **icono de Gestión de Personajes** (generalmente parece una **Persona 👤** o una tarjeta de identificación) en la parte superior derecha.
2. Haz clic en el botón **"Import Character"** (parece una nube subiendo o un icono de descarga de archivo).
3. Selecciona **"Import from URL"** (Importar desde URL).
4. Pega el enlace que copiaste del otro sitio web y dale a Importar.

¡Tu personaje aparecerá ahora en tu lista!

### **Paso 6: ¡Que comiencen las conversaciones!**

**[👉 Nota de navegación: Haz clic en la tarjeta del personaje que acabas de importar en la lista.]**

Con tus personajes importados y tu configuración lista, ya está todo preparado. Selecciona un personaje, escribe un saludo en la barra de chat de la parte inferior, ¡y observa cómo ocurre la magia!

### **Paso 7: Cuantos más, mejor - Crear chats grupales**

¿Quieres ver a los personajes hablar entre ellos?

1. **Iniciar un grupo:**
    - **Opción A:** En la barra de chat inferior, haz clic en el **"Menú Hamburguesa" (tres líneas)** y selecciona **"Turn into a group chat"** (Convertir en chat grupal).
    - **Opción B:** En el menú de Gestión de Personajes (👤), haz clic en el icono **"Create Group"** (Crear grupo).
2. **Añadir miembros:**
    - **[👉 Nota de navegación: Mira el panel del lado derecho]**. Haz clic en el signo **"+"** junto a los personajes para añadirlos al chat actual.
3. **Controles de chat:**
    - Puedes dejar que hablen automáticamente activando **"Allow self-respond"** (Permitir autorespuesta) en la configuración del grupo, o hacer que hablen manualmente cuando tú decidas.

### **Tu viaje comienza aquí**

¡Felicidades!

Has navegado con éxito las transiciones entre Zeabur, AI Hub y bibliotecas externas para construir tu configuración perfecta.

Ahora estás listo para construir tus propias historias. ¡Feliz charla!
