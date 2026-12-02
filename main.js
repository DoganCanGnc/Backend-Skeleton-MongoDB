const app = require("./app")
const { connectionDb } = require('./src/config/connectionDb.js')

connectionDb().then(() => {
    app.listen(5000, () => {
        console.log('Listening...')
    })
})

