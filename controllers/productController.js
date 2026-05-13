import ProductModel from '../models/productModel.js';

class ProductController {
    async register(req, res) {
        try {
            const { descricao, id_usuario } = req.body;
            const model = new ProductModel();
            
            const result = await model.register(
                descricao,
                id_usuario
            );

            return res.status(result.statusCode).json({
                message: result.message
            });    
        } catch (error) {
            return res.status(500).json({
                error: error.message
            });
        }
    }

    async list(req, res) {
        try {
            const model = new ProductModel();
            const result = await model.list();

            return res.status(result.statusCode).json({
                data: result.data
            });
        } catch (error) {
            return res.status(500).json({
                error: error.message
            });
        }
    }
}

export default new ProductController();