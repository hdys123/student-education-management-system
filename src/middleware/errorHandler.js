function errorHandler(error, req, res, next) {
  console.error(error);

  if (error?.code === 'ECONNREFUSED' && Number(error?.port) === 5432) {
    return res.status(503).json({
      message: 'Database is unavailable. The backend cannot connect to 127.0.0.1:5432. Start openGauss or enable MOCK_DB=true for local demo mode.',
    });
  }

  if (error?.code === '23505') {
    return res.status(409).json({
      message: 'A record with the same unique value already exists.',
      field: error.constraint || null,
    });
  }

  if (error?.code === '23503') {
    return res.status(409).json({
      message: 'The selected related record does not exist or is still in use.',
      field: error.constraint || null,
    });
  }

  if (error?.code === '23514') {
    return res.status(400).json({
      message: 'Some field values are outside the allowed range.',
      field: error.constraint || null,
    });
  }

  if (error?.code === '22P02') {
    return res.status(400).json({
      message: 'Request parameters are invalid.',
    });
  }

  const status = error.status || 500;
  res.status(status).json({
    message: status >= 500 ? 'Internal server error.' : error.message || 'Request failed.',
  });
}

module.exports = {
  errorHandler,
};
