
const router=require('express').Router();
const db=require('../db');
router.get('/',(req,res)=>res.json(db.prepare("SELECT id,username,role,unit FROM users").all()));
router.post('/',(req,res)=>{
  const {username,password,role,unit}=req.body;
  db.prepare("INSERT INTO users(username,password,role,unit) VALUES(?,?,?,?)")
    .run(username,password,role,unit);
  res.json({success:true});
});
router.post('/:id/password',(req,res)=>{
  db.prepare("UPDATE users SET password=? WHERE id=?")
    .run(req.body.password,req.params.id);
  res.json({success:true});
});
module.exports=router;
