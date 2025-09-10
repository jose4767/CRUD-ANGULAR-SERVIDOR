const express = require('express');
const conectarDB = require('./config/db')
const cors = require("cors");

//Creamos el servidor
const app = express();

//Conectamos a la Base de Datos
conectarDB();
app.use(cors())

//habilitamos json
app.use(express.json());

app.use('/api/productos', require('./routes/producto'))

//Definimos ruta principal
/*app.get('/', (req, res) => {
    res.send('Hola Mundo');
}) */



//Haremos que la instancia la escuche por el puerto 4000
app.listen(4000, () => {
    console.log('El servidor esta corriendo perfectamente')
})