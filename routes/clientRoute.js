import { Router } from 'express';
import clientController from '../controllers/clientController.js';
import registerClientMiddleware from '../middlewares/clientMiddleware.js';
import authClientMiddleware from '../middlewares/authMiddleware.js';
import protectedAuthMiddleware from '../middlewares/protectedAuthMiddleware.js';

const router = Router();

/**
 * @swagger
 * /client/register:
 *   post:
 *     summary: Registra um novo cliente
 *     tags: [Clientes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - cpf
 *               - rg
 *               - nome
 *               - idade
 *               - email
 *               - login
 *               - senha
 *             properties:
 *               cpf:
 *                 type: string
 *                 example: "12345678901"
 *               rg:
 *                 type: string
 *                 example: "123456789"
 *               nome:
 *                 type: string
 *                 example: "João da Silva"
 *               idade:
 *                 type: integer
 *                 example: 25
 *               email:
 *                 type: string
 *                 example: "joao@email.com"
 *               login:
 *                 type: string
 *                 example: "joaosilva"
 *               senha:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       201:
 *         description: Cliente cadastrado com sucesso!
 *       500:
 *         description: Erro interno do servidor
 */
router.post(
    '/register',
    registerClientMiddleware,
    clientController.register
);

/**
 * @swagger
 * /client/edit:
 *   put:
 *     summary: Atualiza um cliente
 *     tags: [Clientes]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - cpf
 *               - rg
 *               - nome
 *               - idade
 *               - email
 *               - login
 *               - senha
 *             properties:
 *               cpf:
 *                 type: string
 *                 example: "12345678901"
 *               rg:
 *                 type: string
 *                 example: "123456789"
 *               nome:
 *                 type: string
 *                 example: "João da Silva"
 *               idade:
 *                 type: integer
 *                 example: 30
 *               email:
 *                 type: string
 *                 example: "joao@email.com"
 *               login:
 *                 type: string
 *                 example: "joaosilva"
 *               senha:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       201:
 *         description: Cliente atualizado com sucesso!
 *       404:
 *         description: Cliente não encontrado
 *       500:
 *         description: Erro interno do servidor
 */
router.put(
    '/edit',
    protectedAuthMiddleware,
    clientController.edit
);

/**
 * @swagger
 * /client/list:
 *   get:
 *     summary: Lista todos os clientes
 *     tags: [Clientes]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de clientes retornada com sucesso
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
 *                       cpf:
 *                         type: string
 *                         example: "12345678901"
 *                       rg:
 *                         type: string
 *                         example: "123456789"
 *                       nome:
 *                         type: string
 *                         example: "João da Silva"
 *                       idade:
 *                         type: integer
 *                         example: 30
 *                       email:
 *                         type: string
 *                         example: "joao@email.com"
 *                       login:
 *                         type: string
 *                         example: "joaosilva"
 *       500:
 *         description: Erro interno do servidor
 */
router.get(
    '/list',
    protectedAuthMiddleware,
    clientController.list
);

/**
 * @swagger
 * /client/login:
 *   post:
 *     summary: Realiza login do cliente
 *     tags: [Autenticação]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - login
 *               - senha
 *             properties:
 *               login:
 *                 type: string
 *                 example: "joaosilva"
 *               senha:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       200:
 *         description: Login realizado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                       example: 1
 *                     login:
 *                       type: string
 *                       example: "joaosilva"
 *                 token:
 *                   type: string
 *                   example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *       401:
 *         description: Usuário ou senha inválidos
 *       500:
 *         description: Erro interno do servidor
 */
router.post(
    '/login',
    authClientMiddleware,
    clientController.login
);

/**
 * @swagger
 * /client/remove:
 *   delete:
 *     summary: Remove um cliente
 *     tags: [Clientes]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - id
 *             properties:
 *               id:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       200:
 *         description: Cliente removido com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: "Cliente removido com sucesso!"
 *       404:
 *         description: Cliente não encontrado
 *       500:
 *         description: Erro interno do servidor
 */
router.delete(
    '/remove',
    protectedAuthMiddleware,
    clientController.remove
);

export default router;