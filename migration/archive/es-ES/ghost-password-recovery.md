# Recupera tu Acceso a Ghost

> Solución Rápida para tus Despliegues en Zeabur

## ¿Has olvidado la contraseña de tu blog de Ghost en Zeabur? ¡Que no cunda el pánico! Así puedes restablecerla

Para cualquier creador que utilice el despliegue en un clic de Ghost en Zeabur, uno de los momentos más frustrantes es darse cuenta de que ha olvidado la contraseña de administrador. Si no puedes acceder, no puedes publicar contenido nuevo ni gestionar tu sitio.

Pero no te preocupes. En esta guía te explicaremos cómo restablecer de forma segura tu contraseña de administrador de Ghost accediendo directamente a la base de datos desde la plataforma de Zeabur.

### **Pasos a seguir**

#### Paso 1: Localiza tu servicio de MySQL

Primero, inicia sesión en tu panel de control de Zeabur y ve al proyecto donde tienes desplegado tu blog de Ghost. Verás una lista de todos los servicios asociados. Haz clic en el servicio **`mysql`**.

#### Paso 2: Accede a la interfaz de gestión de la base de datos

Una vez en la página del servicio MySQL, selecciona la pestaña "Base de datos" (Database). Verás una base de datos llamada `zeabur`, que es la que utiliza tu instalación de Ghost.

![Localiza la base de datos zeabur](https://cdn.zeabur.com/ghost-forgot-password.png)

#### Paso 3: Genera una nueva contraseña cifrada (hash)

Por motivos de seguridad, Ghost no guarda tu contraseña en texto plano. En su lugar, utiliza un algoritmo de cifrado robusto llamado bcrypt. Por lo tanto, primero debemos convertir tu "nueva contraseña" a este formato cifrado.

1.  Ve a una herramienta online de bcrypt: [Bcrypt Generator](https://bcrypt-generator.com/)
2.  En el campo "Password to hash", introduce la **nueva contraseña** que deseas establecer.
3.  Haz clic en "Hash". La herramienta generará una cadena de texto cifrada que suele empezar por `$2a$`. Copia esta cadena completa, la necesitarás en el siguiente paso.

#### Paso 4: Ejecuta el comando SQL para actualizar la contraseña

Vuelve a la página de la base de datos en Zeabur y haz clic en el botón **"Ejecutar Comando SQL"** (Execute SQL Command).

En el cuadro de texto, pega el siguiente comando:

```sql
UPDATE zeabur.users SET password='PEGA_AQUÍ_TU_CONTRASEÑA_CIFRADA' WHERE email = 'tu_email_de_acceso@ejemplo.com';
```
**Asegúrate de modificar dos partes de este comando:**

1. `PEGA_AQUÍ_TU_CONTRASEÑA_CIFRADA`: Reemplázalo con el hash de bcrypt que generaste en el paso anterior.
2. `tu_email_de_acceso@ejemplo.com`: Cámbialo por la dirección de correo electrónico que usas para iniciar sesión en tu panel de administrador de Ghost.

Una vez revisado, pulsa "Ejecutar". Cuando el comando se complete con éxito, tu contraseña se habrá restablecido.

¡Ya puedes volver a la página de inicio de sesión de Ghost y acceder con tu email y la **nueva contraseña** que acabas de configurar!

Más información:
[https://zeabur.com/blogs/vibe-coding-ai-zeabur-nextjs-react-ghost-seo](https://zeabur.com/blogs/vibe-coding-ai-zeabur-nextjs-react-ghost-seo)
