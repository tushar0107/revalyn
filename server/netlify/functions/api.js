const express = require('express');
const serverless = require('serverless-http');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const http = require("http");
const dotenv = require('dotenv');

dotenv.config();

const productRoutes = require('../routes/app');
const adminRoutes = require('../routes/admin');
const authRoutes = require('../routes/auth');

var corsOptions = {
    origin: ["http://localhost:3000", "http://localhost:5173", "https://revalyn.vercel.app"],
    credentials: true,
    methods : ['GET','POST'],
    allowedHeaders: ['Content-Type', 'Authorization'],
};

const salt = process.env.SALT;
const app = express();
// app.use(bodyParser.raw({type: '*/*'}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors(corsOptions));//enable cors
app.options('',cors(corsOptions));

app.use((req, res, next) => {
  let data = '';
  req.on('data', chunk => {
    data += chunk;
  });
  req.on('end', () => {
    try {
      const contentType = req.headers['content-type'];
      if (contentType && contentType.includes('application/json')) {
        req.body = JSON.parse(data);
      } else if (contentType && contentType.includes('application/x-www-form-urlencoded')) {
        const querystring = require('querystring');
        req.body = querystring.parse(data);
      } else {
        req.body = data;
      }
    } catch (err) {
      console.error('Body parsing error:', err);
      req.body = {};
    }
    next();
  });
});

const jwtVerify = (req,res,next)=>{
    const token = req.header('Authorization');
    if(token){
        jwt.verify(token, salt, async(err, decoded) => {
            if (err) {
                res.status(200).json({
                    status: false,
                    message: 'Access Denied'
                });
            } else {
                if(decoded.user_type=='admin'){
                    next();
                }else{
                    res.status(401).json({
                        status: false,
                        message: 'Only admins are allowed to access this page'
                    });
                }
            }
        });
    }else{
        res.status(200).json({
            status: false,
            message: 'Access Denied'
        });
    }
}

const jwtVerifyUser = (req,res,next)=>{
    const token = req.header('Authorization');
    if(token){
        jwt.verify(token, salt, async(err, decoded) => {
            if (err) {
                res.status(200).json({
                    status: false,
                    message: 'Please Login Again.'
                });
            } else {
                if(decoded){
					next();
                }else{
                    res.status(200).json({
                        status: false,
                        message: 'Session Expired'
                    });
                }
            }
        });
    }else{
        res.status(200).json({
            status: false,
            message: 'Please Login'
        });
    }
}


app.use('/.netlify/functions/api/', productRoutes);
app.use('/.netlify/functions/api/', authRoutes);
app.use('/.netlify/functions/api/', adminRoutes);


const server = http.createServer(app);
// app.listen(8888,function(){
//     console.log('app is running at http://127.0.0.1:8888')
// })
module.exports.handler = serverless(app);