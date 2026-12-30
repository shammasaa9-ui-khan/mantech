/**
 * Standard API response handlers
 */
const successResponse = (res, data, message = 'Success', statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data
  });
};

const errorResponse = (res, message = 'Internal Server Error', statusCode = 500, error = null) => {
  if (error && statusCode >= 500) {
    console.error('Server Error:', error);
  }

  const isProd = process.env.NODE_ENV === 'production';
  const safeMessage =
    isProd && statusCode >= 500 ? 'Internal Server Error' : message;

  return res.status(statusCode).json({
    success: false,
    message: safeMessage,
    error: !isProd && error ? error.message : undefined
  });
};

module.exports = {
  successResponse,
  errorResponse
};
