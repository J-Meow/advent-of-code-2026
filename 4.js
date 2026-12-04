// stopped using devtools and made a normal program, can be run with nodejs
const input = `[input goes here]`

function test(code, inst) {
    for (let i = 0; i < code.length; i++) {
        if (code[i] == "?") continue
        if (code[i] != inst[i % inst.length]) return false
    }
    return true
}

function minInstructions(code) {
    if (code == "") return 0
    let chars = []
    code.split("").forEach((char) => {
        if (char != "?" && !chars.includes(char)) {
            chars.push(char)
        }
    })
    if (chars.length <= 1) return 1
    let resultLen = 0
    for (let len = 1; len <= code.length; len++) {
        function recursion(start) {
            for (let i = 0; i < chars.length; i++) {
                let a = start + chars[i]
                if (test(code, a)) {
                    resultLen = len
                    return
                }
                if (a.length < len) {
                    recursion(a)
                }
            }
        }
        recursion("")
        if (resultLen) {
            return resultLen
        }
    }
}

let total = 0
input.split("\n").forEach((line) => {
    total += minInstructions(line)
})
console.log("part 1:", total)

const code = input.replaceAll("\n", "")

for (let instLength = 1; instLength < code.length; instLength++) {
    let inst = ""
    for (let i = 0; i < instLength; i++) {
        let j = i
        while (code[j] == "?" && j < code.length) {
            j += instLength
        }
        if (j > code.length) {
            inst += "-"
            continue
        }
        inst += code[j]
    }
    if (test(code, inst)) {
        console.log("part 2:", inst.length)
        break
    }
}
