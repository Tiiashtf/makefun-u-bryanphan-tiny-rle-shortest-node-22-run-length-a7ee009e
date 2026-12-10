s=require('fs'),[p]=s.globSync('/input/*')
s.writeFileSync(p.replace(/in/g,'out'),(s.readFileSync(p)+'').replace(/\d+\n|(.)\1*/g,(a,b)=>b?a.length+b:''))