// i ran all this in a simple javascript console
// i was mostly aiming for speed so the code is rather ugly looking, but it works
const input = `[pasted input text here]`.split("\n")
let a = {}
input.forEach(x=>{if(x in a){a[x]++}else{a[x]=1}})
Object.keys(a).map(x => [x, a[x]]).sort((x, y)=>y[1]-x[1])
// got top 3 from the result of the above line, then just multiplied the top numbers to get the result
Object.keys(a).map(x => [x, a[x]]).sort((x, y)=>x[1]-y[1])
// for the second part i just reversed the order and did the same thing with the above line
