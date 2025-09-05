# Proxy EDS para Google Sheets

Este proxy expone tu hoja REGISTRO como CSV usando Google OAuth2.

## Variables de entorno necesarias
- CLIENT_ID
- CLIENT_SECRET
- REFRESH_TOKEN
- SPREADSHEET_ID
- SHEET_NAME (por defecto: REGISTRO)

## Despliegue en Render
1. Crea un nuevo Web Service en Render.
2. Conecta este repositorio de GitHub.
3. Configura las variables de entorno con tus valores.
4. Render generará una URL pública como:
   ```
   https://tu-proxy.onrender.com/getSheetAsCSV
   ```
