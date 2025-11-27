const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const cors = require('cors')
const app = express();
const cookieParser = require('cookie-parser');
const connectToDb = require('./db/db');
connectToDb();
const userRoutes = require('./routes/user.routes');
const captainRoutes = require('./routes/captain.routes');

app.use(cors());
app.use(express.json())  
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());


app.get('/user', (req, res)=>{
    res.send('hello tushar')
});

app.use('/users', userRoutes);
app.use('/captain', captainRoutes);

module.exports = app;