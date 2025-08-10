var ex = require('express');
var router = require('./routes/postroute');
var dbconnect = require("./db")
var app = ex();
var port = 3000;

app.use(ex.json());
app.use(ex.urlencoded({extended:true}));
dbconnect();


app.use("/api/posts",router);


app.listen(port,()=>{
    console.log(`port is runnig:${port}`);
})