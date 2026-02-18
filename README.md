# 🖥️ Servidor Web Básico con Node.js

## 📌 Descripción

Este proyecto consiste en la creación de un servidor web utilizando Node.js y el módulo nativo `http`, sin utilizar frameworks externos como Express.

El servidor maneja rutas manualmente, diferencia métodos HTTP (GET y PUT), genera contenido dinámico y responde con distintos códigos de estado según la solicitud realizada.

---

## 🚀 Cómo ejecutar el proyecto

1. Tener instalado Node.js.
2. Clonar o descargar el repositorio.
3. Abrir la carpeta en Visual Studio Code.
4. Ejecutar en la terminal: ```bash node server.js
5. Abrir el navegador en http://localhost:3000/

---

## 🧠 Tecnologías utilizadas

1. Node.js
2. Módulo HTTP nativo
3. JavaScript
4. HTML básico

---

## 🔎 Endpoints
🔹 / (GET)

Muestra la fecha y hora actual del servidor de manera dinámica, incluye:

Día
Número del día
Mes
Año
Hora
Minutos
Segundos

🔹 /random-data
✔ Método GET
Genera una palabra aleatoria entre 3 y 10 letras.

✔ Método PUT
Genera un número entero aleatorio entre 10 y 50.000.

❌ Otros métodos
Devuelve el mensaje: Aún no estoy preparado para responder al método X