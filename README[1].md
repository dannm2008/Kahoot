# Kahoot Navideño Ren

## Archivos
- `index.html`: juego web, con selección de nombre y un personaje (sin accesorios).
- `supabase.sql`: tabla y función RPC para guardar y consultar el ranking.

## 1. Configurar Supabase
1. Abre el proyecto Supabase correspondiente.
2. En **SQL Editor**, crea una consulta nueva.
3. Copia todo el contenido de `supabase.sql` y pulsa **Run**.
4. En **Settings → API Keys**, copia la clave **Publishable** (`sb_publishable_...`) o la clave pública `anon` heredada.
5. Abre `index.html` y pega esa clave pública en `SUPABASE_KEY`.

La URL del proyecto ya está configurada en el HTML. No pegues una clave `sb_secret_...` ni `service_role` en el HTML, GitHub o el navegador. La clave publishable es la destinada al cliente; la función SQL es la que atiende el ranking.

## 2. Publicar en GitHub y Vercel
1. En la raíz del repositorio, reemplaza el archivo principal por este `index.html` (exactamente ese nombre).
2. Conserva `supabase.sql` en el repositorio.
3. Haz commit y push a la rama conectada con Vercel.
4. En Vercel, confirma que **Root Directory** sea la raíz del repositorio y que el proyecto esté configurado como sitio estático. No requiere `npm install` ni comando de build para este HTML.
5. Espera el nuevo deployment y abre la URL de producción.

## 3. Qué se modificó
- La pantalla de inicio pide el nombre y permite elegir un solo personaje.
- Se quitaron las opciones de gorro, gafas, cuello, cara, color mágico y aura.
- Los bots quedaron desactivados: el ranking se basa en jugadores reales que hayan enviado puntajes.
- Se conserva el minijuego de memoria con cartas y el resto de retos.
- La conexión usa el RPC `kahoot_score` definido en `supabase.sql`.

## Nota de seguridad
La clave secreta compartida anteriormente debe rotarse en Supabase. No la reutilices. Después de crear una clave publishable nueva, úsala en `SUPABASE_KEY`.
