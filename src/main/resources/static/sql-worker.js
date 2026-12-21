importScripts('sql.js')
onmessage=async({data:{sql,solution}})=>{
try{
const engine=await initSqlJs({locateFile:()=> 'sql-wasm.wasm'})
const sets=["(1,'Asha','IT',70000),(2,'Dev','HR',40000),(3,'Sara','IT',50000),(4,'John','Sales',55000),(5,'Kim','Sales',55000)","(1,'Ravi','IT',100000),(2,'Raj','Sales',20000),(3,'Ria','IT',100000),(4,'Kat','Sales',70000),(5,'Ana','HR',35000),(6,'Mo','HR',35000)"]
let table,ok=[]
for(const rows of sets){
let db=new engine.Database()
db.run('create table employee(id int,name text,dept text,salary int);insert into employee values '+rows+';pragma query_only=on;')
let target=db.exec(solution)[0]
let res=db.exec(sql)
if(res.length>1)throw Error('Run a single SELECT query.')
let t=res[0]||{columns:[],values:[]}
if(!table)table=t
ok.push(JSON.stringify(t.values)===JSON.stringify(target.values))
db.close()
}
postMessage({table,ok})
}catch(e){postMessage({error:e.message})}}
