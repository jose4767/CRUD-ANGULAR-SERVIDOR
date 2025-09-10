//Rutas para producto
const express = require('express');
const router = express.Router();
const productoController = require('../controllers/productoController');

//api/productos
/*prueba de ruta
router.post('/', () => {
    console.log('Creando producto..')
})*/

//ruta a los metodos
router.post('/', productoController.crearProducto);
router.get('/', productoController.obtenerProductos);
router.put('/:id', productoController.actualizarProducto);
router.get('/:id', productoController.obtenerProducto);
router.delete('/:id', productoController.eliminarProducto);

module.exports = router;