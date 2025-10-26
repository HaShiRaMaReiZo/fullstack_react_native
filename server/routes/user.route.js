const router = require("express").Router();


router.get("/get-user", (req, res)=>{
    res.send("User has been gotten");
});
module.exports = router;