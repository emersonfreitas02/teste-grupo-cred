import knex from '../database/connection.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

class ClientModel {
    async register(cpf, rg, nome, idade, email, login, senha) {
        try {
            const encryptedPassword = await bcrypt.hash(senha, 10);

            await knex('clients').insert({
                cpf,
                rg,
                nome,
                idade,
                email,
                login,
                senha: encryptedPassword
            });

            return {
                statusCode: 201,
                message: 'Cliente cadastrado com sucesso!'
            }
        } catch (error) {
            return {
                statusCode: 500,
                message: error.message
            }
        }
    }

    async remove(id) {
        try {
            const existsUser = await knex('clients')
                .where({ id })
                .first();

            if (!existsUser) {
                return {
                    statusCode: 404,
                    message: 'Cliente não encontrado'
                };
            }

            await knex('clients').where({ id }).delete();

            return {
                statusCode: 200,
                message: 'Cliente removido com sucesso!'
            };
        } catch (error) {
            return {
                statusCode: 500,
                message: error.message
            };
        }
    }

    async edit(id, cpf, rg, nome, idade, email, login, senha) {
        try {
            const existsUser = await knex('clients')
                .where({ id })
                .first();

            if (!existsUser) {
                return {
                    statusCode: 404,
                    message: 'Cliente não encontrado'
                };
            }

            const encryptedPassword = await bcrypt.hash(senha, 10);

            await knex('clients').where({ id }).update({
                cpf,
                rg,
                nome,
                idade,
                email,
                login,
                senha: encryptedPassword
            });

            return {
                statusCode: 201,
                message: 'Cliente atualizado com sucesso!'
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
            const clients = await knex('clients').select('*');
            return {
                statusCode: 200,
                data: clients
            };
        } catch (error) {
            return {
                statusCode: 500,
                message: error.message
            };
        }
    }

    async auth(login, senha) {
        try {
            const user = await knex('clients')
                .column('id', 'login', 'senha')
                .where({ login })
                .first();

            if (!user) {
                return {
                    statusCode: 401,
                    message: 'Usuário não encontrado'
                };
            }

            const senhaValida = await bcrypt.compare(senha, user.senha);

            if (!senhaValida) {
                return {
                    statusCode: 401,
                    message: 'Senha inválida'
                };
            }

            const token = jwt.sign(
                {
                    id: user.id,
                    login: user.login
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: '1d'
                }
            );

            return {
                statusCode: 200,
                data: user,
                token
            };

        } catch (error) {
            return {
                statusCode: 500,
                message: error.message
            };
        }
    }
}

export default ClientModel;