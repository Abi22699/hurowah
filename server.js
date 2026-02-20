const { createServer } = require('http')
const { parse } = require('url')
const next = require('next')

// Force production mode for shared hosting stability
const dev = false 
const port = process.env.PORT || 3000

// On shared hosting, we omit 'hostname' so it binds to the provided environment port correctly
const app = next({ dev })
const handle = app.getRequestHandler()

app.prepare().then(() => {
    createServer(async (req, res) => {
        try {
            const parsedUrl = parse(req.url, true)
            await handle(req, res, parsedUrl)
        } catch (err) {
            console.error('Error occurred handling', req.url, err)
            res.statusCode = 500
            res.end('internal server error')
        }
    })
    .once('error', (err) => {
        console.error(err)
        process.exit(1)
    })
    .listen(port, () => {
        // Log to cloud-linux/passenger logs
        console.log(`> Production server ready on port ${port}`)
    })
})

