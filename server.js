// server.js
const express = require('express');
const mongoose = require('mongoose');
const { graphqlHTTP } = require('express-graphql');
const schema = require('./graphql/schema');
const root = require('./graphql/resolvers');

const URI = 'mongodb+srv://agpozo14_db_user:U3yOL4SRDFP3SNTi@cluster0.q2ujaqg.mongodb.net/usuarios_db?appName=Cluster0';  

const startServer = async () => {
  // Conexión a MongoDB
  //await mongoose.connect(URI, {  useNewUrlParser: true,  useUnifiedTopology: true  });
  await mongoose.connect(URI);
  console.log('✅ MongoDB conectado');

  const app = express();

  app.use('/graphql', graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true
  }));

  app.set('nombreApp','GraphQL con Mongo Atlas DB');

  const PORT = process.env.PORT|| 4000;
  app.listen(PORT, () => {
    console.log('',app.get('nombreApp'));    
    console.log(`🚀 Servidor escuchando en http://localhost:${PORT}/graphql`);
  });
};

startServer().catch(err => {
  console.error('❌ Error al iniciar el servidor:', err);
});
