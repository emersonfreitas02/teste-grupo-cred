import express from 'express';
import clientRoutes from './routes/clientRoute.js';
import productRoute from './routes/productRoute.js';

import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';

const app = express();
const port = 3000;

app.use(express.json());

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API Teste Técnico',
            version: '1.0.0',
            description: 'Documentação da API'
        },
        servers: [
            {
                url: 'http://localhost:3000'
            }
        ],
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

const specs = swaggerJsdoc(options);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

app.use('/client', clientRoutes);
app.use('/product', productRoute);

app.listen(port, () => {
    console.log(`Servidor rodando na porta: ${port}`);
});