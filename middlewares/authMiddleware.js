function authClientMiddleware(req, res, next) {
  const { login, senha } = req.body;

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

export default authClientMiddleware;