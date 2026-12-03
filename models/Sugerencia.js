const mongoose = require('mongoose');

const sugerenciaSchema = new mongoose.Schema({
    nombreUsuario: { type: String, required: true, trim: true },
    tituloAnime: { type: String, required: true, trim: true },
    descripcion: { type: String, required: true, trim: true },   
    fecha: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Sugerencia', sugerenciaSchema);