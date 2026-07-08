const express = require('express');
const authRouter = require('./routes/auth.routes');
const cookieParser = require('cookie-parser')
 
const app = express();

app.use(express.json())
app.use(cookieParser())
app.use('/api/auth',authRouter);


//main iss file ka do hi kaam rehta hai
// 1.server ko create karna 
// 2. server ko config karna



module.exports = app;