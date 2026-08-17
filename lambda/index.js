exports.handler = async (event) => {
  const method = event.requestContext?.http?.method ?? "UNKNOWN";
  const path = event.requestContext?.http?.path ?? event.rawPath ?? "/";

  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message: "Hello from Lambda!",
      method,
      path,
    }),
  };
};
