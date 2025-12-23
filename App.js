const express = require('express');
const path = require('path');
const app = express();

// Définir le moteur de template
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Servir les fichiers statiques (CSS, images)
app.use(express.static(path.join(__dirname, 'public')));

// Middleware pour vérifier les heures de travail (9h-17h, lundi-vendredi)
app.use((req, res, next) => {
    const now = new Date();
    const day = now.getDay(); // 0 = dimanche, 1 = lundi, ..., 6 = samedi
    const hour = now.getHours();

    if (day === 0 || day === 6 || hour < 9 || hour >= 17) {
        return res.send('<h1>Service disponible uniquement du lundi au vendredi de 9h à 17h.</h1>');
    }
    next();
});

// Routes
app.get('/', (req, res) => {
    res.render('index');
});

app.get('/services', (req, res) => {
    res.render('services');
});

app.get('/contact', (req, res) => {
    res.render('contact');
});

// Démarrer le serveur
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Serveur en écoute sur http://localhost:${PORT}`);
});
