// i also ran all this in a js console similarly to the first one!
// beware of messy bad code
let data = "[challenge input]"
let current = "r"
let sequence = "roygbvroygbvr"
let total = 0
data.split("").forEach(x => {total += sequence.indexOf(x, sequence.indexOf(current) + 1) - sequence.indexOf(current); current = x})
// total's contents are the answer to part 1
let order = "rvbgyo"
let out = ""
let a = {} // here i go again naming objects "a"
data.split("").forEach(x => {if(x in a){a[x]++}else{a[x]=1}})
order.split("").forEach(x => {if(!(x in a)){return}else{out+=x.repeat(a[x])}})
total = 0 // resetting from earlier
out.split("").forEach(x => {total += sequence.indexOf(x, sequence.indexOf(current) + 1) - sequence.indexOf(current); current = x}) // same as line 7 but using "out" instead of "data"
// total's contents are now the answer to part 2
