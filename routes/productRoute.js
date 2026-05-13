import { Router } from 'express';
import productController from '../controllers/productController.js';
import registerProductMiddleware from '../middlewares/productMiddleware.js';
import protectedAuthMiddleware from '../middlewares/protectedAuthMiddleware.js';

const router = Router();

/**
 * @swagger
 * /product/register:
 *   post:
 *     summary: Cadastra um novo produto
 *     tags: [Produtos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - descricao
 *               - id_usuario
 *             properties:
 *               descricao:
 *                 type: string
 *                 example: "Notebook Dell Inspiron"
 *               id_usuario:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Produto cadastrado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 201
 *                 message:
 *                   type: string
 *                   example: "Produto cadastrado com sucesso!"
 *       500:
 *         description: Erro interno do servidor
 */
router.post(
    '/register',
    protectedAuthMiddleware,
    registerProductMiddleware,
    productController.register
);

/**
 * @swagger
 * /product/list:
 *   get:
 *     summary: Lista todos os produtos
 *     tags: [Produtos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de produtos retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 1
 *                       descricao:
 *                         type: string
 *                         example: "Notebook Dell Inspiron"
 *                       id_usuario:
 *                         type: integer
 *                         example: 1
 *       500:
 *         description: Erro interno do servidor
 */
router.get(
    '/list',
    protectedAuthMiddleware,
    productController.list
);

export default router;