const express = require('express');

// initialize express app
const app = express();

// middleware
app.use(express.json());

// routes
const empleadoRoutes = require('./routes/empleado.routes');
app.use('/empleados', empleadoRoutes);

// health check/root endpoint
app.get('/', (req, res) => {
    res.send('API de empleados funcionando');
});

module.exports = app;

