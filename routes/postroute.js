const ex=require("express");
const { getpost, addpost, updatepost, deletedpost } = require("../controllers/postcontroller");
const router = ex.Router();

        
router.get("/getPosts",getpost);
 router.post("/addPosts",addpost);

router.patch("/post/:id",updatepost);
 router.delete("/delPosts/:id",deletedpost);
 
 module.exports = router;