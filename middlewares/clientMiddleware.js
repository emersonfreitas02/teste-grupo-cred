function registerClientMiddleware(req, res, next) {
  const { cpf, rg, nome, idade, email, login, senha } = req.body;

  if (!cpf) {
    return res.status(400).json({
      error: 'CPF é obrigatório'
    });
  }

  if (!rg) {
    return res.status(400).json({
      error: 'RG é obrigatório'
    });
  }

  if (!nome) {
    return res.status(400).json({
      error: 'Nome é obrigatório'
    });
  }

  if (!idade) {
    return res.status(400).json({
      error: 'Idade é obrigatória'
    });
  }

  if (!email) {
    return res.status(400).json({
      error: 'Email é obrigatório'
    });
  }

  if (!login) {
    return res.status(400).json({
      error: 'Login é obrigatório'
    });
  }

  if (!senha) {
    return res.status(400).json({
      error: 'Senha é obrigatória'
    });
  }

  next();
}

export default registerClientMiddleware;