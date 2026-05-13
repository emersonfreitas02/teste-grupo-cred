function registerProductMiddleware(req, res, next) {
    const { descricao, id_usuario } = req.body;

  if (!descricao) {
    return res.status(400).json({
      error: 'Descrição do produto é obrigatória'
    });
  }

  if (!id_usuario) {
    return res.status(400).json({
      error: 'ID do usuário é obrigatório'
    });
  }

  next();
}

export default registerProductMiddleware;