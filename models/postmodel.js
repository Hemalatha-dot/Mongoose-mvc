var mongoose = require("mongoose");

let postSchema = new mongoose.Schema(
            {
            title:{type:String},
            content:{type:String},
           }
    )
      let postmodel = new mongoose.model("postcollection",postSchema);

      module.exports = postmodel;