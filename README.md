# Kahoot Navideño Ren

## Archivos
- `index.html`: aplicación web completa, responsive y con ranking compartido mediante Supabase.
- `supabase.sql`: tabla protegida y función RPC para registrar/consultar puntajes.

## Publicación
1. En GitHub, reemplaza el archivo de la raíz por `index.html` (debe llamarse exactamente así).
2. Conserva `supabase.sql` en el repositorio para tener el esquema documentado.
3. En Vercel, configura el proyecto como sitio estático: Framework Preset `Other`, Build Command vacío y Output Directory `.` si `index.html` está en la raíz.
4. Haz commit en la rama conectada y espera un deployment `Ready`.

## Supabase (una sola vez)
1. Abre el proyecto Supabase correspondiente.
2. En SQL Editor, ejecuta todo el archivo `supabase.sql`.
3. En `index.html`, `SUPABASE_URL` apunta al proyecto configurado y `SUPABASE_KEY` contiene la clave pública `sb_publishable_...`.
4. No pegues claves `sb_secret_...` ni `service_role` en el HTML, GitHub o Vercel como variable pública. Si una clave secreta se compartió anteriormente, revócala/ rótala desde Supabase.

## Qué se corrigió en esta versión
- Se recupera el cabello del niño mediante la función de cabello que ya estaba definida pero no se estaba dibujando.
- Se mantiene el diseño original de la cara y la forma de los personajes; se conservan los detalles navideños existentes.
- El ranking guarda y consulta puntajes usando la función `kahoot_score` de Supabase.
- Se conserva el modo sin bots y el diseño responsive para móvil, tablet y escritorio.

## Nota de capacidad
La aplicación está preparada para que varios jugadores compartan el ranking. La capacidad real de 100 jugadores simultáneos depende de los límites del plan y la configuración del proyecto Supabase/Vercel; debe confirmarse con una prueba de carga antes de prometer ese volumen en producción.
