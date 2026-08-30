const errorHandle = (res, message = "欄位未填寫正確，或無此 todo") => {
  res.writeHead(400);
  res.write(
    JSON.stringify({
      status: "false",
      message,
    }),
  );
  res.end();
};

module.exports = errorHandle;
