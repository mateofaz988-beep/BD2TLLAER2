const express = require('express');
const { MongoClient } = require('mongodb');
const path = require('path');

const app = express();
const PORT = 3000;

// Middlewares
app.use(express.json());

// CONFIGURACIÓN DE RUTAS ESTÁTICAS
// Como server.js está en /backend, subimos un nivel ('..') para encontrar index, css y js
app.use(express.static(path.join(__dirname, '..')));

// Conexión a MongoDB
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);
const dbName = 'Mecanica'; 

async function main() {
    try {
        await client.connect();
        console.log("✅ Conexión exitosa a MongoDB");
        const db = client.db(dbName);

        // --- RUTAS DE LA API ---

        // 1. Obtener Clientes
        app.get('/api/clientes', async (req, res) => {
            try {
                const clientes = await db.collection('clientes').find({}).toArray();
                res.json(clientes);
            } catch (err) {
                res.status(500).json({ error: "Error al obtener clientes" });
            }
        });

        // 2. Guardar Cliente
        app.post('/api/clientes', async (req, res) => {
            try {
                const nuevoCliente = {
                    _id: parseInt(req.body.id),
                    nombre: req.body.nombre,
                    telefono: req.body.telefono,
                    email: req.body.email
                };
                await db.collection('clientes').insertOne(nuevoCliente);
                res.status(201).json({ mensaje: "Cliente guardado con éxito" });
            } catch (err) {
                res.status(500).json({ error: "Error al guardar cliente (ID duplicado)" });
            }
        });

        // 3. Obtener Vehículos
        app.get('/api/vehiculos', async (req, res) => {
            try {
                const vehiculos = await db.collection('vehiculos').find({}).toArray();
                res.json(vehiculos);
            } catch (err) {
                res.status(500).json({ error: "Error al obtener vehículos" });
            }
        });

        // 4. Registrar Vehículo
        app.post('/api/vehiculos', async (req, res) => {
            try {
                const nuevoVehiculo = {
                    _id: parseInt(req.body.id),
                    placa: req.body.placa,
                    marca: req.body.marca,
                    cliente_id: parseInt(req.body.cliente_id)
                };
                await db.collection('vehiculos').insertOne(nuevoVehiculo);
                res.status(201).json({ mensaje: "Vehículo registrado con éxito" });
            } catch (err) {
                res.status(500).json({ error: "Error al registrar vehículo" });
            }
        });

        // RUTA PRINCIPAL (Carga tu index.html)
        app.get('/', (req, res) => {
            res.sendFile(path.join(__dirname, '..', '/index.html'));
        });

        app.listen(PORT, () => {
            console.log(`🚀 Servidor funcionando en: http://localhost:${PORT}`);
        });

    } catch (e) {
        console.error("❌ Error conectando a la base de datos:", e);
    }
}

main();