const http = require("http");
const { randomUUID } = require("crypto");
const errorHandle = require("./errorHandle");
const response = require("./response");

const todos = [];

const headers = {
  "Access-Control-Allow-Headers":
    "Content-Type, Authorization, Content-Length, X-Requested-With",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "PATCH, POST, GET, OPTIONS, DELETE",
  "Content-Type": "application/json; charset=utf-8",
};

const requestListener = (req, res) => {
  let body = "";

  Object.entries(headers).forEach(([key, value]) => {
    res.setHeader(key, value);
  });

  req.on("data", (chunk) => {
    body += chunk;
  });

  const pathname = new URL(req.url, `http://${req.headers.host || "localhost"}`)
    .pathname;
  const todoId = pathname.startsWith("/todos/")
    ? decodeURIComponent(pathname.slice("/todos/".length))
    : null;

  // CORS。
  if (req.method === "OPTIONS") {
    res.writeHead(200);
    res.end();
    return;
  }

  // 1. getAll todos。
  if (pathname === "/todos" && req.method === "GET") {
    response(res, todos);
    return;
  }

  // 2.  getTodoById。
  if (todoId && req.method === "GET") {
    const todo = todos.find((item) => item.id === todoId);

    if (!todo) {
      errorHandle(res, "找不到指定的 todo");
      return;
    }

    response(res, todo);
    return;
  }

  // 3. create todo。
  if (pathname === "/todos" && req.method === "POST") {
    req.on("end", () => {
      try {
        const { name } = JSON.parse(body);

        if (typeof name !== "string" || name.trim() === "") {
          errorHandle(res, "name 為必填字串");
          return;
        }

        const todo = {
          id: randomUUID(),
          name: name.trim(),
        };
        todos.push(todo);
        response(res, todo);
      } catch (error) {
        errorHandle(res, "JSON 格式錯誤");
      }
    });
    return;
  }

  // 4. update todo by id。
  if (todoId && req.method === "PATCH") {
    req.on("end", () => {
      try {
        const { name } = JSON.parse(body);
        const index = todos.findIndex((item) => item.id === todoId);

        if (typeof name !== "string" || name.trim() === "") {
          errorHandle(res, "name 為必填字串");
          return;
        }

        if (index === -1) {
          errorHandle(res, "找不到指定的 todo");
          return;
        }

        todos[index].name = name.trim();
        response(res, todos[index]);
      } catch (error) {
        errorHandle(res, "JSON 格式錯誤");
      }
    });
    return;
  }

  // 5.delete todo by id。
  if (todoId && req.method === "DELETE") {
    const index = todos.findIndex((item) => item.id === todoId);

    if (index === -1) {
      errorHandle(res, "找不到指定的 todo");
      return;
    }

    const [deletedTodo] = todos.splice(index, 1);
    response(res, deletedTodo);
    return;
  }

  res.writeHead(404);
  res.write(
    JSON.stringify({
      status: "false",
      message: "404 NOT FOUND",
    }),
  );
  res.end();
};

const server = http.createServer(requestListener);

if (require.main === module) {
  const port = process.env.PORT || 2330;
  server.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
  });
}

module.exports = { server, todos };
