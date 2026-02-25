const http = require("http");
const {handleMoviesRoutes} = require('./routes/movies.routes');
const port = 3000;
const server = http.createServer(async (request, response) => {
    response.setHeader('Access-Control-Allow-Origin', '*');
    response.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    if(request.method === 'OPTIONS'){
        response.writeHead(204);
        return response.end()
    };
    if(request.url.startsWith('/movies')){
        return handleMoviesRoutes(request, response)
    };
    response.writeHead(404, {ContentType: 'application/json'});
    response.end(JSON.stringify({message: 'Route not found'}));
});

server.listen(port, ()=>{
    console.log(`Server running on http://localhost:${port}`)
});
