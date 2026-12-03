const data = `[input]`
let rows = data.split("\n")
let total = 0
// this code is super ugly i was using the devtools console for it lol
rows.forEach((row, rowI)=>row.split("").forEach((char, i) => {
if(char != "#") return
let start = i
while(true){
let j = row.indexOf("#", start + 1)
if(j == -1) {
break
}
let size = j - i
try {
if(rows[rowI + size][i] == "#" && rows[rowI + size][j] == "#") {
total++
}
} catch(_){}
start = j
}
}))
// total now contains the answer to part 1
total = 0
rows.forEach((row, y) => { // this one is nicer because i was using firefox's console sidebar mode with a better editor that actually does indentation
  row.split("").forEach((char, x) => {
    if(char != "#") return
    for(let x2 = x + 1; x2 < row.length; x2++) {
      for(let y2 = y - (x2 - x); y2 < y + (x2 - x); y2++) {
        try { // didn't feel like excluding checking nonexistent squares so instead i pretend no errors exist ... errors? what errors?!
          if(rows[y2][x2] == "#") {
            let dx = x2 - x
            let dy = y2 - y
            if(rows[y + dx][x - dy] == "#" && rows[y + dx + dy][x - dy + dx] == "#") {
              total++
            }
          }
        } catch(_) {}
      }
    }
  })
})
// total now contains the answer to part 2
