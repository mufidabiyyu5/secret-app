import express from 'express';
import bodyParser from 'body-parser';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = 8000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
let auth = false;


function getData(req, res, next) {
    if (req.method !== 'POST') {
        return next();
    }

    console.log(req.body);
    const password = req.body.password;
    if (password === 'ILoveProgramming') {
        auth = true;
        console.log('Authentication successful');
    }

    next();
}

app.use(bodyParser.urlencoded({ extended: true }));
app.use(getData);

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/submit', (req, res) => {
    if (auth) {
        res.status(201).send('Authentication successful. You can now access the secret data.');
    } else {
        res.status(401).sendFile(path.join(__dirname, 'public', 'index.html'));
    }
})

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});