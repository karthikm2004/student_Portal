const jsonServer = require('json-server')

const serverApp = jsonServer.create()

const router = jsonServer.router('db.json')

const middleware = jsonServer.defaults()

const PORT = 3000 || process.env.PORT

serverApp.use(middleware)
serverApp.use(router)


serverApp.listen(PORT,(err)=>{
    console.log("server running At:",PORT)
    console.log(err);
    
})