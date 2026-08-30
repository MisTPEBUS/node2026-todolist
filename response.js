const response = (res, data) => {
  res.writeHead(200);
  res.write(
    JSON.stringify({
      status: "success",
      data,
    }),
  );
  res.end();
};

module.exports = response;
