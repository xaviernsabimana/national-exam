const express = require('express');
const app=express();
const cors=require('cors');
const mysql=require('mysql2');
const bcrypt=require('bcryptjs');
//configuration middleware
app.use(express.json());
app.use(cors());


//database connection
const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'',
    database:'stock_db'
});

//database error handlind
db.connect((err)=>{
    if(err){
        console.error('error connecting to database:', err);
    }else{
        console.log('connected to database');
    }
});

//create server connection
app.get('/',(req,res)=>{
    res.send('hello wold');

});
//signup route
app.post('/signup',async(req,res)=>{
    const {username,email,password}=req.body;
    const hashedPassword=await bcrypt.hashSync(password,10);
    db.query('INSERT INTO users (username,email,password) VALUES (?,?,?)',[username,email,hashedPassword] ,(err,result)=>{
        if(err) return res.send(err);
        res.send('User Registered');
    })});
// part of  login
app.post('/login',(req,res)=>{
    const{email,password}=req.body;
    db.query('SELECT*FROM users WHERE email=?',[email],async(err,result)=>{
        if(result.length===0)return res.send('user not found');
        const valid=await bcrypt.compare(password,result[0].password);
        if(!valid)return res.send('invalid password');
        res.send('Login successful');
    });
});
//============stock section================

app.post('/STOCK',(req,res)=>{
    const{productname,quantity,price}=req.body;
    db.query('INSERT INTO stock  VALUES (?,?,?)',[productname,quantity,price],(err)=>{
        if(err)return res.send(err);
        res.send('stock added');
    });
});
app.get('/stock',(req,res)=>{
    db.query('SELECT*FROM stock',(err,result)=>{
if (err)return res.send(err);
res.send(result);
    });
});


app.put('/stock/:id',(req,res)=>{
    const{product_name,quantity,price,}=req.body;
    db.query('UPDATE stock SET product_name=?,quantity=?,price=? WHERE id=?',[product_name,quantity,price,req.params.id],(err)=>{
        if(err)return res.send(err);
        res.send('stock updated');
    });
});



app.delete('/stock/:id',(req,res)=>{
    db.query('DELETE FROM stock WHERE id=?',[req.params.id],(err)=>{
        if(err)return res.send(err);
        res.send('stock deleted');
    });
});

//==========stockin section=====
app.post('/stockin',(req,res)=>{
    const{stock_id,quantity,date}=req.body;
    db.query('INSERT INTO stockin(stock_id,quantity,date)  VALUES (?,?,?)',[product_name,quantity,date],(err)=>{

        if(err)return res.send(err);
        db.query('UPDATE stock SET quantity=quantity+? WHERE id=?',[quantity,stock_id],(err)=>{
            if(err)return res.send(err);
        });
        res.send('stockin added');
    });
});

app.get('/stockin',(req,res)=>{
    db.query('select stockin.*,stock.product_name FROM stockin JOIN stock ON stockin.stock_id',(err,result)=>{
        if(err)return res.send(err);
        res.send(result);
    });
    
});
 //======stockout section========
 app.post('/stockout',(req,res)=>{
    const{stock_id,quantity,date}=req.body;
    db.query('INSERT INTO stockout(stock_id,quantity,date)  VALUES (?,?,?)',[product_name,quantity,date],(err)=>{

        if(err)return res.send(err);
        db.query('UPDATE stock SET quantity=quantity-? WHERE id=?',[quantity,stock_id],(err)=>{
            if(err)return res.send(err);
        });
        res.send('stockout created');
    });
});

app.get('/stockout',(req,res)=>{
    db.query('select stockout.*,stock.product_name FROM stockin JOIN stock ON stockin.stock_id',(err,result)=>{
        if(err)return res.send(err);
        res.send(result);
    });
    
});

app.listen(5000,()=>{
    console.log('server is running on port 5000');
});