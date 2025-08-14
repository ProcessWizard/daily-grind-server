
const express = require('express')
const app = express()
const port = 3000
const path = require('path')

app.get('/', (req, res) => {
    res.send(path.join(__dirname, 'public', 'index.html'))})

app.use(express.static(path.join(__dirname, 'public', 'index.html')))

app.get('/contact', (req, res) => {
  res.send(path.join(__dirname, 'public', 'contact.html'))
})


app.listen(port, () => {
    console.log(`Game on at http://localhost:${port}`)
})


 


 



 
