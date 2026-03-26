const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 3000;

const routes = {
    '/': 'index.html',
    '/index.html': 'index.html',
    '/filmes': 'filmes.html',
    '/sobre': 'sobre.html',
    '/contato': 'contato.html',
    '/datas': 'datas.html',
    '/carrinho': 'carrinho.html'
};

const server = http.createServer((req, res) => {

    let url = req.url;

    
    if (url.length > 1 && url.endsWith('/')) {
        url = url.slice(0, -1);
    }

    const fileName = routes[url];

    if (!fileName) {
        res.writeHead(404);
        return res.end('<h1>Página não encontrada</h1>');
    }

    const filePath = path.join(__dirname, 'public', fileName);

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(500);
            return res.end('Erro no servidor');
        }

        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(data);
    });

});

server.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});