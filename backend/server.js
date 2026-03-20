const express = require('express');
const { MongoClient } = require('mongodb');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '..')));

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);
const dbName = 'Mecanica'; 

async function main() {
    try {
        await client.connect();
        console.log("✅ Conexión exitosa a MongoDB");
        const db = client.db(dbName);

        // 1. CLIENTES
        app.get('/api/clientes', async (req, res) => {
            res.json(await db.collection('clientes').find({}).toArray());
        });
        app.post('/api/clientes', async (req, res) => {
            const nuevo = { _id: parseInt(req.body.id), nombre: req.body.nombre, telefono: req.body.telefono, email: req.body.email };
            await db.collection('clientes').insertOne(nuevo);
            res.status(201).json({ mensaje: "Cliente guardado" });
        });

        // 2. VEHÍCULOS
        app.get('/api/vehiculos', async (req, res) => {
            res.json(await db.collection('vehiculos').find({}).toArray());
        });
        app.post('/api/vehiculos', async (req, res) => {
            const nuevo = { _id: parseInt(req.body.id), placa: req.body.placa, marca: req.body.marca, cliente_id: parseInt(req.body.cliente_id) };
            await db.collection('vehiculos').insertOne(nuevo);
            res.status(201).json({ mensaje: "Vehículo registrado" });
        });

        // 3. SERVICIOS (Nueva)
        app.get('/api/servicios', async (req, res) => {
            res.json(await db.collection('servicios').find({}).toArray());
        });
        app.post('/api/servicios', async (req, res) => {
            const nuevo = { _id: parseInt(req.body.id), descripcion: req.body.descripcion, precio: parseFloat(req.body.precio) };
            await db.collection('servicios').insertOne(nuevo);
            res.status(201).json({ mensaje: "Servicio guardado" });
        });

        // 4. ÓRDENES (Nueva)
        app.get('/api/ordenes', async (req, res) => {
            res.json(await db.collection('ordenes').find({}).toArray());
        });
        app.post('/api/ordenes', async (req, res) => {
            const nuevo = { _id: parseInt(req.body.id), vehiculo_id: parseInt(req.body.vehiculo_id), fecha: req.body.fecha, total: parseFloat(req.body.total), estado: req.body.estado };
            await db.collection('ordenes').insertOne(nuevo);
            res.status(201).json({ mensaje: "Orden guardada" });
        });

        // RUTA PRINCIPAL
        app.get('/', (req, res) => {
            res.sendFile(path.join(__dirname, '..', '/index.html'));
        });

        app.listen(PORT, () => console.log(`🚀 Servidor en: http://localhost:${PORT}`));

    } catch (e) {
        console.error("❌ Error de BD:", e);
    }
}
main();