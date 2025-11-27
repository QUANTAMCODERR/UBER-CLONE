const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const cors = require('cors')
const app = express();
const connectToDb = require('./db/db');
connectToDb();
const userRoutes = require('./routes/user.routes');

app.use(cors());
app.use(express.json())  
app.use(express.urlencoded({extended:true}));


app.get('/user', (req, res)=>{
    res.send('hello tushar')
});

app.use('/users', userRoutes);

module.exports = app;