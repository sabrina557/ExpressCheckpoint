// Capture l'instant courant au chargement du middleware
const date = new Date();
const day = date.getDay(); // 0 (Sunday) to 6 (Saturday)
const hour = date.getHours(); // 0 to 23

// Vérifie que la requête arrive pendant les heures ouvrables (lun-ven, 9h-17h)
const disponible = (req, res, next) => {
    if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
        next();
    } else {
        res.render('erreur');
    }
};
module.exports = disponible;