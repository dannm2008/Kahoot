# Kahoot Navideño Ren

## Archivos para publicar
- `index.html`: juego web responsive.
- `supabase.sql`: tabla y función RPC para guardar y consultar el ranking.

## Conectar Supabase
1. En Supabase abre SQL Editor, crea una consulta y ejecuta todo `supabase.sql`.
2. En Settings → API Keys copia la clave pública `sb_publishable_...`.
3. En `index.html`, busca `SUPABASE_KEY` y pega esa clave pública entre las comillas. La URL del proyecto ya está configurada.
4. Nunca pegues una clave `sb_secret_` o `service_role` en el navegador, GitHub ni este archivo. Rota cualquier clave secreta que se haya compartido.

## Publicar en Vercel
1. Sube `index.html` y `supabase.sql` a la raíz del repositorio GitHub, con esos nombres exactos.
2. Vercel debe usar la rama `main` y la raíz del repositorio. Para este HTML estático no se necesita comando de build ni instalación.
3. Espera el deployment nuevo y abre el dominio de producción.

## Cambios incluidos
- Papá Noel ahora tiene traje rojo, gorro y barba blanca; la cara queda visible.
- El reto «Encuentra a Papá Noel» presenta a Papá Noel como único objetivo; los animales aparecen sin gorro ni barba.
- Ajustes responsive para móvil, tablet y escritorio.
- El ranking de Supabase conserva puntajes de jugadores reales y se añadió un índice para ordenar mejor el ranking.

## Capacidad de jugadores
La tabla y el ranking no limitan el total a 100 registros y el juego guarda los resultados individuales en Supabase. Esto permite registrar al menos 100 participantes, pero no equivale a una sala multijugador sincronizada en tiempo real ni constituye una prueba de carga. La concurrencia real depende del plan y límites del proyecto Supabase y debe probarse antes de un evento grande.
