import f from'fs'
let[p]=f.globSync('/input/*')
f.writeFileSync(`/output/${p.slice(7,-2)}out`,`${f.readFileSync(p)}`.replace(/^.*\n|(\w)\1*/g,(m,c)=>c?m.length+c:''))