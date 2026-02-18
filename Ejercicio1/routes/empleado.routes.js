const express = require('express');
const router = express.Router();
const empleadoController = require('../controllers/empleado.controller');   
const { body } = require('express-validator');
const validateRequest = require('../middleware/empleado.middleware');
router.get('/', empleadoController.getAllEmpleados);
router.post('/',
    validateRequest([
        body('nombre').notEmpty().withMessage('El nombre es obligatorio'),
        body('puesto').notEmpty().withMessage('El puesto es obligatorio'),
        body('salario').isDecimal().withMessage('El salario debe ser un número decimal')
    ]),
    empleadoController.createEmpleado
);
router.put('/:id',
    validateRequest([
        body('nombre').optional().notEmpty().withMessage('El nombre no puede estar vacío'),
        body('puesto').optional().notEmpty().withMessage('El puesto no puede estar vacío'),
        body('salario').optional().isDecimal().withMessage('El salario debe ser un número decimal')
    ]),
    empleadoController.updateEmpleado
);
router.delete('/:id', empleadoController.deleteEmpleado);
router.get('/:id', empleadoController.getEmpleadoById);
module.exports = router;