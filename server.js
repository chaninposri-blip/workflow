
const express=require('express');
const bodyParser=require('body-parser');
const cors=require('cors');
const path=require('path');
const app=express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));
app.use('/', express.static(path.join(__dirname,'public')));
app.use('/uploads', express.static(path.join(__dirname,'uploads')));
app.use('/api/cases', require('./routes/cases'));
app.use('/api/users', require('./routes/users'));
app.use('/api/statistics', require('./routes/statistics'));
const port=3000;
app.listen(port,()=>console.log('LBRC system running on',port));
