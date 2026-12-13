import{readdirSync as d,readFileSync as r,writeFileSync as w}from"fs"
const f=d("/input")[0],l=r("/input/"+f,"utf8").split("\n"),o=[]
for(let i=1;i<=+l[0];i++)o.push(l[i].replace(/(.)\1*/g,m=>m.length+m[0]))
w("/output/"+f.replace(".in",".out"),o.join("\n")+"\n")
