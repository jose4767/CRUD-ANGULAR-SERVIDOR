const Producto = require("../models/Producto");

//AQUI ESTAN LOS METODOS CREAR, LISTAR

//Asyn metodo asincrono debido a que puede llegar a tardar un poco
exports.crearProducto = async(req, res) => {
    //Con esto se puede hacer pruebas de injeccion de json al servicio
    //console.log(req.body);

    
    try {
        let producto;
        //Creamos nuestro producto
        producto = new Producto(req.body);

        await producto.save();
        res.send(producto);
        
    } catch (error) {
        console.log(error);
        res.status(500).send('Hubo un error');
    }
}

exports.obtenerProductos = async (req, res) => {

    try {

        const productos = await Producto.find();
        res.json(productos);

        
    } catch (error) {
        console.log(error);
        res.status(500).send('Hubo un error');
    }
}

exports.actualizarProducto = async (req, res) => {

    try {
        const { nombre, categoria, ubicacion, precio } = req.body;
        let producto = await Producto.findById(req.params.id);

        if (!producto) {
            res.status(404).json({ msg: 'No existe el producto' })
        }

        producto.nombre = nombre;
        producto.categoria = categoria;
        producto.ubicacion = ubicacion;
        producto.precio = precio;

        producto = await Producto.findOneAndUpdate({ _id: req.params.id },producto, { new: true });
        res.json(producto);

        
    } catch (error) {
        console.log(error);
        res.status(500).send('Hubo un error');
    }
}

exports.obtenerProducto = async (req, res) => {

    try {
        let producto = await Producto.findById(req.params.id);

        if (!producto) {
            res.status(404).json({ msg: 'No existe el producto' })
        }
        res.json(producto);

    } catch (error) {
        console.log(error);
        res.status(500).send('Hubo un error');
    }
}

exports.eliminarProducto = async (req, res) => {

    try {
        let producto = await Producto.findById(req.params.id);

        if (!producto) {
            res.status(404).json({ msg: 'No existe el producto' })
        }
        //De acuerdo a moongose 7 ya no hay findOneAndRemove 
        await Producto.findOneAndDelete({ _id: req.params.id });
        res.json({ msg: 'Producto eliminado exitosamente'});

    } catch (error) {
        console.log(error);
        res.status(500).send('Hubo un error');
    }
}