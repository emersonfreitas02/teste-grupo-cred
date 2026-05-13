import ClientModel from '../models/clientModel.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

class ClientController {
    async register(req, res) {
        try {
            const { cpf, rg, nome, idade, email, login, senha } = req.body;
            const model = new ClientModel();
            
            const result = await model.register(
                cpf,
                rg,
                nome,
                idade,
                email,
                login,
                senha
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

    async remove(req, res) {
        try {
            const id = req.user.id;
            const model = new ClientModel();
            const result = await model.remove(id);

            return res.status(result.statusCode).json({
                message: result.message
            });
        } catch (error) {
            return res.status(500).json({
                error: error.message
            });
        }
    }

    async edit(req, res) {
            try {
                const { cpf, rg, nome, idade, email, login, senha } = req.body;
                const id = req.user.id;
                const model = new ClientModel();

                let senhaHash = null;

                if (senha) {
                    senhaHash = await bcrypt.hash(senha, 10);
                }

                const result = await model.edit(
                    id,
                    cpf,
                    rg,
                    nome,
                    idade,
                    email,
                    login,
                    senhaHash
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
            const model = new ClientModel();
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

    async login(req, res) {
        try {
            const { login, senha } = req.body;

            const model = new ClientModel();
            const result = await model.auth(login, senha);

            const usuario = result.data;

            console.log(usuario);

            if (!usuario) {
                return res.status(401).json({
                    message: 'Usuário não encontrado'
                });
            }

            const senhaValida = await bcrypt.compare(senha, usuario.senha);

            if (!senhaValida) {
                return res.status(401).json({
                    message: 'Credenciais inválidas'
                });
            }

            const token = jwt.sign(
                { id: usuario.id },
                process.env.JWT_SECRET,
                { expiresIn: '1d' }
            );

            return res.json({ token });

        } catch (error) {
            return res.status(500).json({
                error: error.message
            });
        }
    }
}

export default new ClientController();