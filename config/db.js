const mongoose = require('mongoose'); //es para importar libreria mongoose ejemplo
require('dotenv').config({path: 'variables.env'})

const conectarDB = async () => {

    try{
        await mongoose.connect(process.env.DB_MONGO, {
            maxPoolSize: 10, // Número máximo de conexiones
            socketTimeoutMS: 45000, // Tiempo de espera para sockets
            serverSelectionTimeoutMS:5000 // Tiempo para seleccionar servidor
        })
        console.log('BD conectada!!!');


    } catch (error){
        console.log(error);
        process.exit(1) //detenemos la app
    }

}

module.exports = conectarDB