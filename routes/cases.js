
const router=require('express').Router();
const db=require('../db');
router.get('/',(req,res)=>{
  res.json(db.prepare("SELECT * FROM cases ORDER BY intake_date DESC").all());
});
router.post('/',(req,res)=>{
  const {case_number,plaintiff,defendant,charge,hearing_date}=req.body;
  db.prepare(`INSERT INTO cases(case_number,plaintiff,defendant,charge,hearing_date)
  VALUES(?,?,?,?,?)`).run(case_number,plaintiff,defendant,charge,hearing_date);
  res.json({success:true});
});
router.post('/:id/move',(req,res)=>{
  db.prepare("UPDATE cases SET current_unit=? WHERE id=?")
    .run(req.body.next_unit,req.params.id);
  res.json({success:true});
});
module.exports=router;
