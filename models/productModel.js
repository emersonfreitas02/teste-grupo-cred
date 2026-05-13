import knex from '../database/connection.js';

class ProductModel {
    async register(descricao, id_usuario) {
        try {
            await knex('products').insert({
                descricao, id_usuario
            });

            return {
                statusCode: 201,
                message: 'Produto cadastrado com sucesso!'
            }
        } catch (error) {
            return {
                statusCode: 500,
                message: error.message
            }
        }
    }

    async list() {
        try {
            const products = await knex('products').select('*');
            return {
                statusCode: 200,
                data: products
            };
        } catch (error) {
            return {
                statusCode: 500,
                message: error.message
            };
        }
    }
}

export default ProductModel;