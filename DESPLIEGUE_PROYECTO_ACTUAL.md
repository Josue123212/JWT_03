# PASO A PASO

## 1. Qué pasa con este proyecto actual

El proyecto actual sí se puede desplegar, pero hay un detalle importante:

- el frontend está en React
- el backend está en Node.js + Express
- la base de datos MySQL está local

En este momento la base de datos está configurada así:

```js
HOST: "localhost"
```

Eso significa que si subo el backend a Render, Railway o cualquier hosting, ese servidor remoto va a intentar conectarse a su propio `localhost`, no a la base de datos de mi computadora.

Entonces:

- el frontend sí se puede desplegar
- el backend también se puede desplegar
- pero el backend no va a funcionar bien mientras la base de datos siga local

Por eso, para desplegar de verdad este proyecto, primero hay que mover la base de datos a un servicio en la nube.

## 2. Qué opción sí conviene hacer

Para este proyecto, la forma correcta es:

1. subir la base de datos MySQL a la nube
2. adaptar el backend para usar variables de entorno
3. subir el backend a Render
4. subir el frontend a Vercel o a Render Static Site

Si el profesor pide despliegue real del proyecto completo, esta es la opción correcta.

## 3. Preparar la base de datos para la nube

Como la base de datos está local, primero hay que exportarla.

En MySQL Workbench se puede hacer así:

1. abrir MySQL Workbench
2. entrar a la base de datos `jwt_db`
3. ir a `Server`
4. elegir `Data Export`
5. seleccionar la base de datos `jwt_db`
6. exportarla en un archivo `.sql`

También se puede hacer por consola:

```bash
mysqldump -u root -p jwt_db > jwt_db.sql
```

## 4. Crear una base de datos remota

Se necesita crear una base de datos MySQL en la nube. Puede ser en uno de estos servicios:

- Railway
- Aiven
- Clever Cloud
- cualquier hosting que entregue MySQL remoto

Cuando se crea la base de datos remota, normalmente el servicio entrega estos datos:

- host
- puerto
- usuario
- contraseña
- nombre de la base de datos

Luego se importa el archivo `jwt_db.sql` a esa nueva base de datos.

## 5. Cambiar la configuración del backend

Ahora mismo el backend tiene los datos de conexión escritos directamente en:

- [db.config.js](file:///e:/Desarrollo_web_Avanzado/JWT03/app/config/db.config.js)

Para despliegue eso no conviene. Lo correcto es usar variables de entorno.

La idea es que el archivo quede así:

```js
export default {
  HOST: process.env.DB_HOST,
  USER: process.env.DB_USER,
  PASSWORD: process.env.DB_PASSWORD,
  DB: process.env.DB_NAME,
  PORT: process.env.DB_PORT,
  dialect: "mysql",
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  }
};
```

## 6. Instalar y usar dotenv

Si todavía no está instalado:

```bash
npm install dotenv
```

Después, al inicio de `server.js` se carga:

```js
import "dotenv/config";
```

Con eso el backend puede leer el archivo `.env` en local y también las variables que Render tenga configuradas.

## 7. Crear el archivo `.env`

En local se puede usar algo así:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=jwt_db
DB_PORT=3306
FRONTEND_URL=http://localhost:5173
```

Y para producción, en Render se configuran esas mismas variables, pero con los datos de la base de datos remota.

## 8. Ajustar CORS para local y producción

Como el frontend se va a desplegar aparte, conviene que `server.js` no tenga una URL fija.

En vez de dejar esto:

```js
const corsoptions = {
  origin: "http://localhost:5173",
};
```

Conviene dejarlo así:

```js
const corsoptions = {
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
};
```

Así en producción se cambia solo la variable `FRONTEND_URL`.

## 9. Preparar el frontend para producción

En el frontend ahora mismo la URL del backend está fija en:

- [auth.service.js](file:///e:/Desarrollo_web_Avanzado/JWT03/frontend/src/services/auth.service.js)

Lo correcto para desplegar es usar variable de entorno de Vite:

```js
const API_URL = import.meta.env.VITE_API_URL;
```

Y crear un archivo `.env` dentro de `frontend`:

```env
VITE_API_URL=http://localhost:3000/api
```

Luego, en producción, Vercel o Render usará la URL pública del backend, por ejemplo:

```env
VITE_API_URL=https://mi-backend.onrender.com/api
```

## 10. Crear `.gitignore`

Antes de subir el proyecto a GitHub, conviene ignorar archivos sensibles y pesados.

En la raíz:

```gitignore
node_modules
frontend/node_modules
.env
frontend/.env
frontend/dist
```

## 11. Subir el proyecto a GitHub

En la raíz del proyecto:

```bash
git init
git add .
git commit -m "Proyecto listo para despliegue"
git branch -M main
git remote add origin TU_REPOSITORIO
git push -u origin main
```

## 12. Desplegar el backend en Render

Pasos:

1. entrar a [Render](https://render.com/)
2. elegir `New`
3. seleccionar `Web Service`
4. conectar el repositorio de GitHub
5. elegir la carpeta raíz del backend
6. configurar:

- Build Command:

```bash
npm install
```

- Start Command:

```bash
npm start
```

7. agregar las variables de entorno:

- `PORT`
- `DB_HOST`
- `DB_USER`
- `DB_PASSWORD`
- `DB_NAME`
- `DB_PORT`
- `FRONTEND_URL`

8. desplegar

Al final Render va a dar una URL como esta:

```text
https://mi-backend.onrender.com
```

## 13. Desplegar el frontend

El frontend se puede subir en Vercel o en Render Static Site.

### Opción recomendada: Vercel

1. entrar a [Vercel](https://vercel.com/)
2. importar el repositorio
3. indicar que el proyecto del frontend está en:

```text
frontend
```

4. agregar la variable:

```env
VITE_API_URL=https://mi-backend.onrender.com/api
```

5. desplegar

Al final queda una URL pública del frontend.

## 14. Prueba final del proyecto desplegado

Después del despliegue hay que revisar:

1. que el frontend cargue correctamente
2. que el login funcione
3. que el token se guarde
4. que la ruta `/user` consuma el backend desplegado
5. que el backend responda con la base de datos remota
6. que el header `Authorization: Bearer TOKEN` se siga enviando

## 15. Si quiero entregar algo honesto con la BD local

Si el profesor pregunta por qué no se dejó todo funcionando solo con la base de datos local, la respuesta correcta es esta:

> El proyecto no puede desplegarse completamente en la nube manteniendo la base de datos en `localhost`, porque el servidor remoto no puede acceder a la base de datos de la máquina local. Para un despliegue real fue necesario migrar la base de datos a un servicio remoto o, en su defecto, dejar únicamente una demostración local.

## 16. Qué capturas conviene tomar para la tarea

Estas capturas sí sirven para justificar el despliegue:

1. repositorio en GitHub
2. variables de entorno del backend en Render
3. despliegue exitoso del backend
4. variables de entorno del frontend en Vercel o Render
5. despliegue exitoso del frontend
6. pantalla de login funcionando desde la URL pública
7. vista de usuario funcionando
8. pestaña `Network` mostrando la petición al backend desplegado
9. base de datos remota creada o panel del servicio de MySQL

## 17. Resumen práctico

Para este proyecto actual, no conviene intentar desplegarlo "tal como está" porque la base de datos local lo impide.

Lo correcto sería:

1. exportar la BD local
2. crear una BD remota
3. cambiar la configuración del backend a variables de entorno
4. desplegar backend
5. desplegar frontend

Ese sería el flujo correcto para presentar el proyecto actual como despliegue real.
