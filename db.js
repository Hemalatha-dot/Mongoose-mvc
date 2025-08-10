var mongoose = require("mongoose");

function dbconnect(){
    mongoose.connect("mongodb+srv://Hemalatha:Amma4679@cluster0.3peh6lc.mongodb.net/Databaseatlas?retryWrites=true&w=majority&appName=Cluster0").then(()=>{
      console.log("DB connected success");
}).catch((e)=>{
     console.log("Error in connection",e);
})}

module.exports = dbconnect;