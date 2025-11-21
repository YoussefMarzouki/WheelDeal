exports.validateCar = (req, res, next) => {
  const { marque, modele, annee, kilometrage, carburant, couleur } = req.body;
  if (!marque || !modele || !annee || !kilometrage || !carburant || !couleur) {
    return res.status(400).json({ message: 'Missing required car fields' });
  }
  next();
};
