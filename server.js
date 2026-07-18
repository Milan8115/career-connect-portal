const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const PUBLIC_DIR = __dirname;

const MIME_TYPES = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.mp4': 'video/mp4',
    '.json': 'application/json'
};

const server = http.createServer((req, res) => {
    // 1. Handle API Endpoints (POST requests)
    if (req.method === 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        
        req.on('end', () => {
            let data = {};
            try {
                data = JSON.parse(body);
            } catch (e) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: false, error: 'Invalid JSON' }));
                return;
            }

            // Save Login Credentials to users.json
            if (req.url === '/api/login') {
                const filePath = path.join(PUBLIC_DIR, 'users.json');
                let fileData = [];
                if (fs.existsSync(filePath)) {
                    try {
                        fileData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
                    } catch (e) {
                        fileData = [];
                    }
                }
                fileData.push({
                    type: 'login',
                    email: data.email,
                    password: data.password,
                    timestamp: new Date().toISOString()
                });
                fs.writeFileSync(filePath, JSON.stringify(fileData, null, 4), 'utf8');
                
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true, message: 'User stored in users.json' }));
                return;
            } 
            
            // Save Contact messages to users.json (same place as login info)
            else if (req.url === '/api/contact') {
                const filePath = path.join(PUBLIC_DIR, 'users.json');
                let fileData = [];
                if (fs.existsSync(filePath)) {
                    try {
                        fileData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
                    } catch (e) {
                        fileData = [];
                    }
                }
                fileData.push({
                    type: 'contact',
                    name: data.name,
                    email: data.email,
                    message: data.message,
                    timestamp: new Date().toISOString()
                });
                fs.writeFileSync(filePath, JSON.stringify(fileData, null, 4), 'utf8');
                
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true, message: 'Message stored in users.json' }));
                return;
            }
        });
        return;
    }

    // 2. Serve Static Files (GET requests)
    if (req.method === 'GET') {
        let filePath = path.join(PUBLIC_DIR, req.url === '/' ? 'index.html' : req.url.split('?')[0]);
        const ext = path.extname(filePath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';

        fs.readFile(filePath, (err, content) => {
            if (err) {
                if (err.code === 'ENOENT') {
                    res.writeHead(404, { 'Content-Type': 'text/html' });
                    res.end('<h1>404 Not Found</h1>', 'utf-8');
                } else {
                    res.writeHead(500);
                    res.end(`Server Error: ${err.code}`);
                }
            } else {
                res.writeHead(200, { 'Content-Type': contentType });
                res.end(content, 'utf-8');
            }
        });
    }
});

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log(`Open http://localhost:${PORT}/index.html in your browser to test!`);
});
