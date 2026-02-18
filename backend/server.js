// Se importa el módulo http 
const http = require('http');

// Puerto donde va a correr el servidor
const PORT = 3000;

// Se crea el servidor
const server = http.createServer((req, res) => {

    // Se guarda la ruta y el método
    const url = req.url;
    const method = req.method;
    

    // ============================
    // ENDPOINT PRINCIPAL "/"
    // ============================
   if (url === '/' && method === 'GET') {

    const fecha = new Date();

    const dias = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

    const dia = dias[fecha.getDay()];
    const numeroDia = fecha.getDate();
    const mes = fecha.getMonth() + 1;
    const año = fecha.getFullYear();
    const hora = fecha.getHours();
    const minutos = fecha.getMinutes();
    const segundos = fecha.getSeconds();

    res.writeHead(200, { "Content-Type": "text/html" });

    res.end(`
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Servidor Node</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background-color: #f2f2f2;
                    margin: 0;
                    padding: 40px;
                }

                h1 {
                    color: #333;
                }

                p {
                    font-size: 18px;
                }

            </style>
        </head>
        <body>
            <h1> Servidor Node.js </h1>
            <p>Hoy es ${dia}, ${numeroDia}/${mes}/${año}</p>
            <p>La hora actual es: ${hora}:${minutos}:${segundos}</p>
        </body>
        </html>
    `);
    }
    

    // ============================
    // ENDPOINT /random-data
    // ============================
    
    else if (url === '/random-data') {

    if (method === 'GET') {

        const letras = "abcdefghijklmnopqrstuvwxyz";
        const largo = Math.floor(Math.random() * 8) + 3;
        let palabra = "";

        for (let i = 0; i < largo; i++) {
            const randomIndex = Math.floor(Math.random() * letras.length);
            palabra += letras[randomIndex];
        }

        res.writeHead(200, { "Content-Type": "text/html" });

        res.end(`
            <html>
            <body style="font-family: Arial; padding:40px; background:#f2f2f2;">
                <h1> Palabra aleatoria </h1>
                <p>${palabra}</p>
            </body>
            </html>
        `);
    }

    else if (method === 'PUT') {

        const numero = Math.floor(Math.random() * (50000 - 10 + 1)) + 10;

        res.writeHead(200, { "Content-Type": "text/html" });

        res.end(`
            <html>
            <body style="font-family: Arial; padding:40px;">
                <h1>Número aleatorio</h1>
                <p>${numero}</p>
            </body>
            </html>
        `);
    }

    else {
        res.writeHead(405, { "Content-Type": "text/plain" });
        res.end(`Aún no estoy preparado para responder al método ${method}`);
    }
    }
});

server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
