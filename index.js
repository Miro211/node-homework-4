const http = require('http')
const fs = require('fs').promises
const path = require('path')
const { readFile } = require('./helpers/readFile')
const { json } = require('stream/consumers')

http.createServer(async (req, res) => {
    if (req.url === '/' && req.method === "GET") {
        const html = await readFile('pages', 'home.html')
        res.writeHead(200, {
            "content-type" : "text/html"
        })
        res.write(html)
        res.end()
    }else if (req.url === '/api/users' && req.method === "GET"){
        const users = await readFile('db', 'users.json')
        res.writeHead(200, {
            "content-type" : "application/json"
        })
        res.write(users)
        res.end()
    }else if(req.url.match(/\/api\/users\/[0-9]+/) && req.method === "GET"){
        const id = req.url.split('/')[3]
        const data = await readFile('db' , 'users.json')
        const users = JSON.parse(data)
        const user = users.find(u => u.id === id)
        res.writeHead(user ? 200 : 404, {'content-type': 'application/json'})
        res.write(JSON.stringify(user) || 'error')
        res.end()
    }else {
        const html = await readFile('pages', 'error.html')
        res.writeHead(404, {
            "content-type" : "text/html"
        })
        res.write(html)
        res.end()
    }
})
    .listen(3000, () => console.log('Server is Running'))

