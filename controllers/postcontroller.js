
const postmodel= require("../models/postmodel");
const getpost = async(req,res)=>{
                 try{
                    const allPost = await postmodel.find({});
                  console.log(allPost);
                  res.json({"message":"sucess",data:allPost});
                 }
                 catch(e){
                    res.json({"message":"error occured",e})
        }
                 
    };

  const addpost =  async(req,res)=>{
        try{
             var addedPost=  new postmodel(
            {
            title : req.body.title,
            content: req.body.content
        }
        );
        console.log(addedPost);
       await addedPost.save();
      
       res.json({"message":"sucess",addedPost})
        }
        catch(e){
            res.json({"message":"error occured",e})
        }
    };


    const updatepost = async(req,res)=>
        {
        try{
            let updatePost =  await postmodel.findByIdAndUpdate(req.params.id,
        {
            title:req.body.title,
            content:req.body.content

        }
     )
     console.log(updatepost);
     res.json({"message":"success","data":updatePost});
        }
        catch(e){
            res.json({"message":"success failed","data":e});
        }
    };


   const deletedpost = async(req,res)=>{
    try{
       const delPost = await postmodel.findByIdAndDelete(req.params.id);
    res.json({"message":"sucess","data":delPost});
    }
    catch(e){
       res.json({"message":"sucess failed","data":e}); 
    }
    
 };

 module.exports = {getpost,addpost,updatepost ,deletedpost}