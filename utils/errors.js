const {
  BAD_REQUEST,
  NOT_FOUND,
  INTERNAL_SERVER_ERROR,
} = require('./constants');

const handleError = (err, res, notFoundMessage) => {
  if (err.name === 'ValidationError') {
    return res.status(BAD_REQUEST).send({ message: 'Dados inválidos fornecidos' });
  }

  if (err.name === 'CastError') {
    return res.status(BAD_REQUEST).send({ message: 'ID inválido' });
  }

  if (err.name === 'DocumentNotFoundError' || err.statusCode === NOT_FOUND) {
    return res.status(NOT_FOUND).send({ message: notFoundMessage });
  }

  return res
    .status(INTERNAL_SERVER_ERROR)
    .send({ message: 'Ocorreu um erro no servidor' });
};

module.exports = handleError;
