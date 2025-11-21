# 🌐 Proyecto: Análisis de CORS y Peticiones HTTP

## 📁 Estructura del Proyecto
```
proyecto-cors/
│
├── index.html          # Interfaz de usuario
├── styles.css          # Estilos de la aplicación
├── app.js             # Lógica de peticiones HTTP
└── README.md          # Documentación del proyecto
```

---

## 🚀 Cómo iniciar el proyecto

### **Paso 1: Clonar el repositorio**
```bash
git clone https://github.com/JhonaLude/SimulacionHTTPS.git
cd proyecto-cors
```

### **Paso 2: Iniciar servidor local**

**Con Visual Studio Code (recomendado):**
1. Instalar extensión **Live Server**
2. Clic derecho en `index.html` → **"Open with Live Server"**
3. Se abrirá automáticamente en `http://127.0.0.1:5500`


### **Paso 3: Verificar funcionamiento**
1. ✅ Deberías ver la interfaz con el botón "📥 Realizar GET"
2. ✅ Haz clic en el botón
3. ✅ Deben aparecer 5 posts de la API
4. ✅ Abre DevTools (F12) → Network → Verifica código `200 OK`

**Si ves los posts, ¡todo funciona correctamente!** 🎉

---

## 🔍 Análisis de CORS (opcional)

Para analizar los headers CORS:
1. Abre **DevTools** (F12) → pestaña **Network**
2. Haz clic en "Realizar GET"
3. Clic en la petición `posts` → pestaña **Headers**
4. Verifica `Access-Control-Allow-Origin` en Response Headers

---

## 📋 Registro de Peticiones HTTP

| Método | URL | Código de estado | Tiempo respuesta | Observaciones CORS |
|:------:|-----|:----------------:|:----------------:|-------------------|
| `GET` | `https://jsonplaceholder.typicode.com/posts` | ✅ `200 OK` | ⏱️ 640 ms | ✅ **CORS habilitado**<br>• `Access-Control-Allow-Origin: http://127.0.0.1:5500`<br>• `Access-Control-Allow-Credentials: true`<br>• Sin errores de política de origen cruzado |

---

## 📡 Detalles Técnicos de la Petición

### 📤 Request Headers
```http
GET /posts HTTP/1.1
Host: jsonplaceholder.typicode.com
Accept: */*
Accept-Encoding: gzip, deflate, br, zstd
Accept-Language: en-us;0.7
Origin: http://127.0.0.1:5500
Referer: http://127.0.0.1:5500/
Sec-Fetch-Mode: cors
Sec-Fetch-Site: cross-site
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)
```

### 📥 Response Headers
```http
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Access-Control-Allow-Origin: http://127.0.0.1:5500
Access-Control-Allow-Credentials: true
Cache-Control: max-age=43200
Server: cloudflare
X-Ratelimit-Limit: 1000
X-Ratelimit-Remaining: 999
```

### 🔐 Política CORS Detectada
```
Access-Control-Allow-Origin: http://127.0.0.1:5500
Access-Control-Allow-Credentials: true
```

**✅ Interpretación:**
- La API permite peticiones desde `http://127.0.0.1:5500`
- CORS está configurado correctamente
- No hay errores de cross-origin
- Se permiten credenciales en las peticiones

---

## 📊 Códigos de Estado HTTP Observados

# Tabla de Endpoints

| Método |                   URL                      | Código de estado | Tiempo respuesta | Observaciones CORS  |
|--------|--------------------------------------------|------------------|------------------|---------------------|
| GET    | https://jsonplaceholder.typicode.com/posts |      200 OK      |    1425.00 ms    |     Sin problemas   |

---


