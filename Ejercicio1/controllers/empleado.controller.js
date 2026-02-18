const Empleado = require('../models/empleado.model');
exports.getAllEmpleados = async (req, res) => {
    try {
        const empleados = await Empleado.findAll();
        res.json(empleados);
    } catch (error) {
        console.error('Error al obtener empleados:', error);
        res.status(500).json({ error: 'Error al obtener empleados' });
    }
};
exports.createEmpleado = async (req, res) => {
    try {
        const { nombre, puesto, salario } = req.body;
        const nuevoEmpleado = await Empleado.create({ nombre, puesto, salario });
        res.status(201).json(nuevoEmpleado);
    } catch (error) {
        console.error('Error al crear empleado:', error);
        res.status(500).json({ error: 'Error al crear empleado' });
    }
};
exports.updateEmpleado = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, puesto, salario } = req.body;
        const empleado = await Empleado.findByPk(id);
        if (!empleado) {
            return res.status(404).json({ error: 'Empleado no encontrado' });
        }
        empleado.nombre = nombre || empleado.nombre;
        empleado.puesto = puesto || empleado.puesto;
        empleado.salario = salario || empleado.salario;
        await empleado.save();
        res.json(empleado);
    } catch (error) {
        console.error('Error al actualizar empleado:', error);
        res.status(500).json({ error: 'Error al actualizar empleado' });
    }
};
exports.deleteEmpleado = async (req, res) => {
    try {
        const { id } = req.params;
        const empleado = await Empleado.findByPk(id);
        if (!empleado) {
            return res.status(404).json({ error: 'Empleado no encontrado' });
        }
        await empleado.destroy();
        res.json({ message: 'Empleado eliminado correctamente' });
    } catch (error) {
        console.error('Error al eliminar empleado:', error);
        res.status(500).json({ error: 'Error al eliminar empleado' });
    }
};
exports.getEmpleadoById = async (req, res) => {
    try {
        const { id } = req.params;
        const empleado = await Empleado.findByPk(id);
        if (!empleado) {
            return res.status(404).json({ error: 'Empleado no encontrado' });
        }
        res.json(empleado);
    } catch (error) {
        console.error('Error al obtener empleado:', error);
        res.status(500).json({ error: 'Error al obtener empleado' });
    }
};
exports.updateEmpleadoByID = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, puesto, salario } = req.body;
        const empleado = await Empleado.findByPk(id);
        if (!empleado) {
            return res.status(404).json({ error: 'Empleado no encontrado' });
        }
        empleado.nombre = nombre || empleado.nombre;
        empleado.puesto = puesto || empleado.puesto;
        empleado.salario = salario || empleado.salario;
        await empleado.save();
        res.json(empleado);
    } catch (error) {
        console.error('Error al actualizar empleado:', error);
        res.status(500).json({ error: 'Error al actualizar empleado' });
    }
};