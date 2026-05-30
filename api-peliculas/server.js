const express = require('express');
const app = express();

app.use(express.json());

let peliculas = [
    {
        id: 1,
        titulo: "Avatar",
        genero: "Ciencia Ficcion"
    },
    {
        id: 2,
        titulo: "Titanic",
        genero: "Drama"
    }
];

app.get('/', (req, res) => {
    res.send('API de Peliculas funcionando');
});

app.get('/peliculas', (req, res) => {
    res.json(peliculas);
});

app.post('/peliculas', (req, res) => {
    const nueva = {
        id: peliculas.length + 1,
        titulo: req.body.titulo,
        genero: req.body.genero
    };

    peliculas.push(nueva);

    res.status(201).json(nueva);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor activo en puerto ${PORT}`);
});