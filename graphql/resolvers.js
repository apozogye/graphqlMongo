// graphql/resolvers.js
const Empleado = require('../models/Empleado');

const root = {
  // Query con paginación y filtros
  empleados: async ({ page = 1, limit = 100, nombre, departamento, cargo ,sueldo }) => {
    const filtro = {};

    if (nombre) {
      // búsqueda parcial, case-insensitive
      filtro.nombre = new RegExp(nombre, 'i');
    }
    if (departamento) {
      filtro.departamento = departamento;
    }
    if (cargo) {
      filtro.cargo = cargo;
    }
    if (sueldo) {
      filtro.sueldo = sueldo;
    }
        
    const skip = (page - 1) * limit;

    const [items, totalCount] = await Promise.all([
      Empleado.find(filtro)      
        .skip(skip)
        .limit(limit),
      Empleado.countDocuments(filtro)
    ]);

    return { items, totalCount };
  },

  listarempleados: async () => {
    return await Empleado.find();
  },
  
  empleado: async ({ id }) => {
    return await Empleado.findById(id);
  },

  crearEmpleado: async ({ input }) => {
    const nuevoEmpleado = new Empleado(input);
    return await nuevoEmpleado.save();
  },

  actualizarEmpleado: async ({ id, input }) => {
    const actualizado = await Empleado.findByIdAndUpdate(
      id,
      input,
      { new: true }
    );
    return actualizado;
  },

  eliminarEmpleado: async ({ id }) => {
    const eliminado = await Empleado.findByIdAndDelete(id);
    return !!eliminado;
  }
};

module.exports = root;
