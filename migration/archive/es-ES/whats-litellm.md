# ¿Qué es LiteLLM? El Gateway Universal de IA

> Evita el bloqueo de proveedores (vendor lock-in). Orquesta OpenAI, Anthropic y modelos locales con una única API lista para producción.

<AIHubShutdownNotice />

Tras el lanzamiento de ChatGPT 3.5, es posible que hayas experimentado lo duro que trabajan los ingenieros de IA: el modelo lanzado hoy es el modelo de ayer, y otros proveedores de IA lanzarán otro modelo al día siguiente.

Por lo general, cambiar de proveedor implica reescribir código, romper funcionalidades y desperdiciar semanas de tiempo de desarrollo.

Esa es la razón por la que lanzamos [Zeabur AI hub](https://zeabur.com/ai-hub), una solución de modelos unificada para cada desarrollador.

**LiteLLM** es el proxy subyacente para Zeabur AI hub y también se puede alojar por cuenta propia en [Zeabur](https://zeabur.com).

## **¿Qué es LiteLLM?**

Piensa en LiteLLM como un **Adaptador de Viaje Universal** para la Inteligencia Artificial.

Imagina este escenario: cuando viajas, no recableas tu portátil para la toma de corriente de cada país; simplemente usas un adaptador. LiteLLM funciona de la misma manera para tu software. Se sitúa entre tu aplicación y los modelos de IA.

Convierte los modelos de IA en *commodities* intercambiables. Puedes cambiar de GPT-5 a Claude 4.5 Opus en segundos, no en semanas.

---

## **Por qué podrías necesitar un servidor Proxy de IA**

Para un desarrollador en solitario, una clave API de IA es suficiente. Pero para una empresa, necesitas control. Aquí es donde entra el **Proxy LiteLLM**.

En lugar de dar a cada desarrollador de tu equipo acceso directo a la tarjeta de crédito de la empresa y a las claves API (una pesadilla de seguridad), configuras este centro de control unificado.

## **¿Qué puede hacer LiteLLM por mí?**

Más allá de simplemente enrutar el tráfico, LiteLLM actúa como un conjunto de herramientas técnicas integral. Maneja la lógica de infraestructura "aburrida" pero difícil para que tu equipo pueda centrarse en el código real de la aplicación.

### **1. El "Traductor Universal" (Formato OpenAI)**

Esta es la característica estrella. LiteLLM estandariza **más de 100 proveedores de LLM** en el formato de Entrada/Salida de OpenAI.

- **Cómo ayuda:** No necesitas aprender los SDKs de Anthropic, Google Vertex, Azure o Bedrock. Simplemente puedes usar la biblioteca estándar de Python/Node.js de OpenAI para *todo*. Cambiar de modelo es literalmente cambiar una línea de configuración.

### **2. Caché Inteligente**

LiteLLM puede almacenar automáticamente las respuestas en caché utilizando Redis.

- **Cómo ayuda:** Si un usuario hace una pregunta que ya ha sido respondida recientemente, LiteLLM sirve el resultado desde la caché. Esto significa **0ms de latencia** y **0$ de coste** para esa solicitud.

### **3. Fallbacks Automáticos (Red de Seguridad)**

Puedes definir una lógica de "Red de Seguridad" en tu configuración.

- **Cómo ayuda:** Puedes decirle a LiteLLM: *"Prueba primero con OpenAI GPT-4. Si da error, prueba con Azure GPT-4. Si eso falla, prueba con Claude 3 Opus"*. Esto asegura que tu aplicación nunca se caiga solo porque un proveedor tenga un mal día.

### **4. Balanceo de Carga**

Si tienes mucho tráfico, puedes proporcionar a LiteLLM múltiples claves API o múltiples puntos de despliegue (por ejemplo, Azure East US, Azure West Europe y OpenAI Direct).

- **Cómo ayuda:** Distribuye automáticamente el tráfico entre estas claves, evitando los límites de velocidad (errores HTTP 429) y asegurando el máximo rendimiento.

---

## **Construir vs. Comprar: La ventaja de Zeabur AI Hub**

Una vez que decides usar LiteLLM, te enfrentas a una nueva decisión: **¿Cómo lo ejecutamos?**

### **Opción A: Self-Hosting (Alojamiento propio)**

Puedes ejecutar LiteLLM en tus propios servidores.

- **Pros:** Control total.
- **Contras:** Requiere mantenimiento de ingeniería. Necesitas gestionar actualizaciones, parches de seguridad, escalado para picos de tráfico y tiempo de actividad del servidor.

### **Opción B: Zeabur AI Hub**

[**Zeabur AI Hub**](https://zeabur.com/ai-hub) ofrece lo mejor de ambos mundos. Proporciona toda la potencia del motor LiteLLM, pero gestionado como un servicio llave en mano (*turnkey*).

**Por qué deberías elegir Zeabur AI Hub:**

- **Velocidad de comercialización:** Despliega un Proxy de IA listo para producción en un clic. Sin configuraciones DevOps complejas.
- **Rendimiento Global:** Zeabur optimiza la conexión de red, asegurando que tu IA responda rápido, independientemente de dónde se encuentren tus usuarios.
- **Eficiencia de Costes:** A diferencia de los servicios "intermediarios" que cobran una prima en cada solicitud de IA, Zeabur te permite usar tus propias claves API directamente. Pagas por la infraestructura, no un "impuesto" sobre tu uso.

---

## **Resumen: La Comparación**

Si estás evaluando cómo orquestar tu estrategia de IA, este es el panorama:

| Característica | LiteLLM Self-Hosted | **Zeabur AI Hub** |
| --- | --- | --- |
| **Mejor para...** | Grandes equipos de ingeniería con recursos DevOps. | **Startups y empresas que buscan velocidad y control.** |
| **Privacidad de Datos** | **Alta.** Eres dueño de la tubería. | **Alta.** Eres dueño de la infraestructura. |
| **Tiempo de Configuración** | Días (Configuración y Pruebas). | **Minutos (Despliegue en un clic).** |
| **Mantenimiento** | Alto (Tú lo arreglas si se rompe). | **Gestionado (Zeabur lo mantiene funcionando).** |

### **Conclusión**

Hay muchos otros modelos en el mercado, no deberías bloquearte por la suscripción con proveedores de IA particulares. **LiteLLM** proporciona esa separación.

No obstante, **Zeabur AI Hub** te permite aprovechar el poder estándar de la industria de LiteLLM de inmediato, asegurando que tu equipo invierta su tiempo construyendo funcionalidades, no gestionando servidores.
