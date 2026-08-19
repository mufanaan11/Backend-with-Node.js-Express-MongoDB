import swaggerJsdoc from 'swagger-jsdoc';

const servers = [{ url: `http://localhost:${process.env.PORT || 4100}`, description: 'Local server' }];

if (process.env.RENDER_EXTERNAL_URL) {
  servers.push({ url: process.env.RENDER_EXTERNAL_URL, description: 'Render deployment' });
}

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Personal Finance Tracker API',
      version: '1.0.0',
      description: 'Track income, expenses, categories, and profile uploads behind JWT-protected endpoints.'
    },
    servers,
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    }
  },
  apis: ['./routes/*.js']
};

export default swaggerJsdoc(options);
