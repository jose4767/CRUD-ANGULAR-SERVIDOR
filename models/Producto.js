const mongoose = require('mongoose');

//AQUI DEFINIMOS EL MODELO A RECIBIR LOS DATOS
const ProductoSchema = mongoose.Schema({
    //aQUI CONFIGURAMOS LAS VALIDACIONES QUE HICIMOS EN EL FRONT
    nombre: {
        type: String,
        required: true
    },
    categoria: {
        type: String,
        required: true
    },
    ubicacion: {
        type: String,
        required: true
    },
    precio: {
        type: String,
        required: true
    },
    fechaCreacion: {
        type: Date,
        default: Date.now()
    }
});

//uSAMOS PRODUCTO Y EL ESQUEMA
module.exports = mongoose.model('Producto', ProductoSchema)