
const Database=require('better-sqlite3');
const fs=require('fs');
const path=require('path');
const dir=path.join(__dirname,'data');
if(!fs.existsSync(dir)) fs.mkdirSync(dir);
const db=new Database(path.join(dir,'db.sqlite'));
const init=fs.readFileSync(path.join(__dirname,'init.sql'),'utf8');
db.exec(init);
module.exports=db;
