const swaggerJsdoc = require('swagger-jsdoc');

const options = {
    definition: {
      openapi: '3.0.0',
      info: {
        title: 'CRM API',
        version: '1.0.0',
        description: 'Swagger documentation for CRM Backend',
      },
    },
    apis: ['./src/routes/*.js', './src/controllers/*.js'],
  };

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;