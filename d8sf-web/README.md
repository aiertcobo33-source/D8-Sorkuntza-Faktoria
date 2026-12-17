# D8 Sorkuntza Faktoria · web

Sitio estático (HTML + CSS + JS) con un panel de edición en `/admin` conectado a GitHub.

## Estructura
- `data/eventos.json` · todos los eventos (se edita desde el panel o a mano)
- `data/sitio.json` · textos principales y datos de contacto
- `admin/` · panel de edición (Sveltia CMS) · `admin/config.yml` es su configuración
- `js/layout.js` · menú y pie · `css/styles.css` · estilos · `img/uploads/` · imágenes subidas desde el panel

Para verla en local hay que usar un servidor (extensión Live Server de Visual Studio Code, o `npx serve`);
abriendo el HTML con doble clic no cargan los datos.

## Puesta en marcha con GitHub (una sola vez)
1. Crea un repositorio en GitHub (público: GitHub Pages gratis no funciona con repos privados) y sube esta carpeta.
2. En el repositorio: Settings > Pages > "Deploy from a branch" > rama `main`, carpeta `/ (root)`.
   La web quedará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.
3. Edita `admin/config.yml` y cambia `TU-USUARIO/NOMBRE-DEL-REPO` (y `site_url`) por los reales.
4. Autoriza a las personas editoras: Settings > Collaborators > Add people, con permiso **Write**.
   Quitar a alguien de esa lista le quita el acceso al panel.

## Cómo entra cada editor
1. Tener cuenta de GitHub con verificación en dos pasos (2FA) activada.
2. GitHub > Settings > Developer settings > Personal access tokens > **Fine-grained tokens** > Generate:
   - Repository access: *Only select repositories* → solo este repositorio.
   - Permissions: *Contents* → **Read and write**.
   - Caducidad recomendada: 90 días.
3. Abrir `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/admin/` > "Sign in with token" > pegar el token.
4. Editar. Al pulsar Guardar/Publicar, el cambio se sube a GitHub y la web se actualiza en 1-2 minutos.

## Opcional: botón "Entrar con GitHub" (sin tokens)
Hay que desplegar un pequeño servicio gratuito en Cloudflare (sveltia-cms-auth), registrar una OAuth App en GitHub y poner
su URL en `base_url` de `admin/config.yml`. Es más cómodo para personas no técnicas.

## Seguridad
- Quien puede editar = quien tiene permiso Write en el repositorio. GitHub lo comprueba, no la página.
- Con ese permiso también se podría modificar el código, así que da acceso solo a personas de confianza.
- El repositorio es público: no guardes en él datos privados.
- Cualquier cambio queda registrado (quién y cuándo) en el historial de GitHub y se puede deshacer.
- Si pierdes un token, bórralo en GitHub (Settings > Developer settings) y crea otro.
