# 🤖 Chatbot de IA - Guía de Despliegue en Vercel

## ✅ Qué se ha implementado

Tu sitio ahora tiene:
- **Widget de chat flotante** (esquina inferior derecha)
- **Chatbot inteligente** que filtra hoteles en tiempo real usando Google Gemini
- **Función serverless** en Vercel (Python) que procesa los mensajes
- **Recomendaciones automáticas** de hoteles según lo que el usuario pida

## 📋 Archivos nuevos creados

```
api/
  └─ chat.py          (Función serverless que llama a Gemini)
vercel.json           (Configuración de Vercel)
requirements.txt      (Dependencias Python)
```

## 🚀 Pasos para desplegar en Vercel

### 1. Obtener API Key de Google Gemini

1. Ve a [Google AI Studio](https://aistudio.google.com/app/apikeys)
2. Haz clic en **"Create API Key"**
3. Copia la clave que se genera (formato: `AIzaSy...`)

### 2. Conectar tu repo a Vercel

1. Sube todos los archivos a un repositorio de GitHub (public o private)
2. Ve a [vercel.com](https://vercel.com)
3. Haz clic en **"Import Project"** o **"Add New"** → **"Project"**
4. Selecciona tu repositorio de GitHub

### 3. Agregar variable de entorno

Dentro de Vercel:
1. Ve a **Project Settings** → **Environment Variables**
2. Agrega una nueva variable:
   - **Name:** `GEMINI_API_KEY`
   - **Value:** `AIzaSy...` (tu clave de Google Gemini)
3. Selecciona los ambientes: Production, Preview, Development
4. Haz clic en **Save**

### 4. Desplegar

1. Vercel detectará automáticamente los cambios en GitHub
2. Haz clic en **Deploy**
3. Espera a que se complete (2-3 minutos)

Tu chatbot estará en vivo en: `https://tudominio.vercel.app`

## 🧪 Cómo probar localmente (antes de desplegar)

### Opción A: Solo probar el frontend (sin IA)

```powershell
cd "c:\Users\santi\OneDrive\Documentos\web viajes"
python -m http.server 8000
```

Luego abre `http://localhost:8000` en tu navegador.

El chatbot dirá "error" porque no hay backend, pero verás que la interfaz funciona.

### Opción B: Probar con backend local (para desarrolladores avanzados)

1. Instala dependencias:
```powershell
pip install -r requirements.txt
```

2. Crea un archivo `.env` en la raíz del proyecto:
```
GEMINI_API_KEY=tu_clave_aqui
```

3. Usa `pip install vercel` y `vercel dev` para emular Vercel localmente

## 💬 Cómo funciona el chatbot

**Flujo:**
1. Usuario escribe: "Busco hotel con piscina en Piriápolis, presupuesto $100 por noche"
2. JavaScript envía mensaje a `/api/chat` (función serverless)
3. La función Python procesa el mensaje con Google Gemini
4. Gemini analiza la solicitud y sugiere hotels automáticamente
5. El chatbot devuelve:
   - Respuesta conversacional
   - Lista de hoteles sugeridos (clickeables)

**Ejemplos de preguntas que el chatbot entiende:**
- "Quiero algo económico en Colonia"
- "Hotel con spa y acceso a playa"
- "¿Cuál es el mejor hotel en Piriápolis?"
- "Busco hospedaje familiar con estacionamiento"

## 🔧 Personalización

### Cambiar las instrucciones del chatbot
Edita `api/chat.py` - la sección `system_prompt` (línea ~60)

### Agregar más información a los hoteles
En `script.js`, expande el array `hotelesData` con más detalles.

### Cambiar proveededor de IA
Reemplaza `google.generativeai` por `openai` o `anthropic` en `api/chat.py`

## ⚠️ Limitaciones y consideraciones

- **Rate limiting:** Google Gemini API tiene límites de uso (gratis: 60 req/min)
- **Costo:** Si excedes el límite gratuito, Google cobrará
- **Latencia:** Primera respuesta puede tardar 1-2 segundos

## 🆘 Solucionar problemas

### Error: "GEMINI_API_KEY no está definido"
→ Verifica que agregaste la variable en Vercel Environment Variables

### Error: "No se puede conectar a /api/chat"
→ El deploy en Vercel aún está en progreso. Espera a que termine.

### El chatbot no sugiere hoteles
→ Revisa la consola (F12 → Console) para ver el error exacto
→ Verifica que `hotelesData` en `script.js` tenga todos los hoteles

## 📞 Soporte

Si necesitas ayuda:
1. Revisa los logs en Vercel → Deployments → tu deploy → Logs
2. Prueba el endpoint directamente:
   ```
   POST https://tudominio.vercel.app/api/chat
   {"message": "hola", "hotelData": [], "conversationHistory": []}
   ```

---

**¡Tu chatbot de IA está listo para desplegar! 🚀**
