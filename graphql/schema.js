// graphql/schema.js
const { buildSchema } = require('graphql');

const schema = buildSchema(`
  type Empleado {
    id: ID!
    nombre: String!
    cargo: String!
    departamento: String!
    sueldo: Float!
    createdAt: String
    updatedAt: String
  }

  type EmpleadoList {
    totalCount: Int!
    items: [Empleado!]!
  }

  input EmpleadoInput {
    nombre: String!
    cargo: String!
    departamento: String!
    sueldo: Float!
  }

  type Query {
    empleados(
      page: Int 
      limit: Int 
      nombre: String
      departamento: String
      cargo: String
      sueldo: Float
    ): EmpleadoList!

    listarempleados: [Empleado!]!
    
    empleado(id: ID!): Empleado
  }



  type Mutation {
    crearEmpleado(input: EmpleadoInput!): Empleado!
    actualizarEmpleado(id: ID!, input: EmpleadoInput!): Empleado
    eliminarEmpleado(id: ID!): Boolean!
  }
`);

module.exports = schema;
