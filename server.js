const express = require('express');
const app = express();

// Configuration de base de l'application Express
// (moteur de vues, dossier des vues et fichiers statiques)

app.set('view engine', 'ejs');
app.set('views', './views');
app.use(express.static('./public'));

// Middleware personnalisé qui contrôle la disponibilité temporelle
const disponible = require('./middleware/disponible');
app.use(disponible);


// Les routes principales du site

// Route Home : rend la page d'accueil
app.get('/', (req, res) => {
    res.render('home');
});

// Route Contact : rend le formulaire ou les informations de contact
app.get('/contact', (req, res) => {
    res.render('contact');
});

// Route Services : rend la page listant les prestations
app.get('/services', (req, res) => {
    res.render('services');
});

require('dotenv').config();

const PORT = process.env.PORT;
app.listen(PORT, (err) => {
    err ? console.log(err) : console.log(`Server is running on port ${PORT}`);
});