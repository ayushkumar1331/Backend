require('dotenv').config()
const express = require('express');
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/', (req,res) =>(
    res.send('Hello World!')
))
app.get('/ayush', (req,res) =>(
    res.send('Ayush Kumar!')
))
app.get('/Cricket',(req,res) =>(
    res.send('cricket is a sport!')

))

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})