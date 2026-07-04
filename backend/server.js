const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Proyecto = require('./models/Proyecto'); // Importamos el modelo de la evaluación

const app = express();

// ==========================================
// MIDDLEWARES
// ==========================================
app.use(cors()); // Permite que tu frontend se comunique con el backend sin bloqueos
app.use(express.json()); // Permite a Express entender los datos en formato JSON que envía formulario.js

// ==========================================
// CONFIGURACIÓN DE LA NUEVA CONEXIÓN A MONGO
// ==========================================
const DB_NAME = "eva3_proyectos_db"; // Nombre único para la base de datos de esta evaluación

mongoose.connect(`mongodb://localhost:27017/${DB_NAME}`)
    .then(() => {
        console.log(`====================================================`);
        console.log(`¡CONEXIÓN EXITOSA A MONGO COMPASS!`);
        console.log(`Base de datos activa: [${DB_NAME}]`);
        console.log(`====================================================`);
    })
    .catch(err => {
        console.error('❌ Error crítico al conectar a MongoDB:', err.message);
    });

// ==========================================
// ENDPOINTS / RUTAS DE LA API
// ==========================================

// 1. RUTA POST: Guardar un nuevo proyecto enviado desde el formulario
app.post('/api/proyectos', async (req, res) => {
    try {
        const nuevoProyecto = new Proyecto(req.body);
        await nuevoProyecto.save();
        res.status(201).json({ 
            mensaje: '¡Proyecto guardado con éxito en la nueva BD!', 
            proyecto: nuevoProyecto 
        });
    } catch (error) {
        res.status(400).json({ 
            error: 'No se pudo guardar el proyecto', 
            detalle: error.message 
        });
    }
});

// 2. RUTA GET: Obtener todos los proyectos (servirá para tu tabla de datos.html)
app.get('/api/proyectos', async (req, res) => {
    try {
        // .populate('usuario') intentará traer datos legibles si hay relación, si no, trae el ID
        const proyectos = await Proyecto.find();
        res.json(proyectos);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener los proyectos de la base de datos' });
    }
});

// 3. RUTA GET SIMULADA: Para poblar el select de usuarios en el formulario
// ==========================================
// 3. RUTA PARA OBTENER LOS USUARIOS DE MONGO
// ==========================================
app.get('/api/usuarios', async (req, res) => {
    try {
        // Consultar directamente la colección nativa de MongoDB
        const usuarios = await mongoose.connection.db.collection('usuarios').find().toArray();
        
        // Mapeamos asegurando capturar la propiedad 'Nombre' (con N mayúscula)
        const listaLimpia = usuarios.map(u => ({
            _id: u._id.toString(),
            Nombre: u.Nombre || u.nombre // Respaldo por si acaso
        }));
        
        // Enviamos la respuesta correcta al frontend
        res.json(listaLimpia);
    } catch (error) {
        console.error("Error al obtener usuarios:", error);
        res.status(500).json({ error: 'Error al leer la colección de usuarios desde MongoDB' });
    }
});

// ==========================================
// LEVANTAR EL SERVIDOR
// ==========================================
const PUERTO = 3000;
app.listen(PUERTO, () => {
    console.log(`🚀 Servidor de la evaluación corriendo en http://localhost:${PUERTO}`);
});