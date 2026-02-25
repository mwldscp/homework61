const movies = ['Железный человек', 'Аватар', 'Сайлент хилл'];
async function handleMoviesRoutes(request, response) {
  const urlParts = request.url.split("/");
  const id = urlParts[2] ? Number(urlParts[2]) : null;

  try {
    if (request.method === "GET" && !id) {
      response.writeHead(200, {
        "Content-Type": "application/json",
      });
      response.end(JSON.stringify(movies));
    }
    if (request.method === "GET" && id) {
      response.writeHead(200, {
        "Content-Type": "application/json",
      });
      response.end(JSON.stringify(movies[id]));
    }
  } catch (error) {
    response.writeHead(500)
    response.end(JSON.stringify({message: 'Server error'}));
  }
}

module.exports = {
  handleMoviesRoutes,
};