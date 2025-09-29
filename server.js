const express = require('express');
const multer = require('multer');
const path = require('path');
const app = express();
const PORT = 3000;

// Configuração do armazenamento do multer
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

// Middleware para servir arquivos estáticos
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

// Simulação de autenticação simples
let isAuthenticated = false;

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    if (username === 'user' && password === 'password') {
        isAuthenticated = true;
        res.redirect('/');
    } else {
        res.send('Login falhou!');
    }
});

app.get('/', (req, res) => {
    if (isAuthenticated) {
        res.sendFile(path.join(__dirname, 'public', 'index.html'));
    } else {
        res.sendFile(path.join(__dirname, 'public', 'login.html'));
    }
});

// Rota para upload de imagem
app.post('/upload', upload.single('signature'), (req, res) => {
    if (isAuthenticated) {
        res.send('Arquivo enviado: ' + req.file.filename);
    } else {
        res.status(403).send('Acesso negado');
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});