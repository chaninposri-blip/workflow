
const router=require('express').Router();
const db=require('../db');
router.get('/monthly',(req,res)=>{
  res.json(db.prepare(`
    SELECT strftime('%Y-%m', intake_date) month, current_unit unit, COUNT(*) total
    FROM cases GROUP BY month, unit ORDER BY month DESC
  `).all());
});
module.exports=router;
