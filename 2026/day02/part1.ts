const PATTERN = "roygbv"

async function readProgram() {
  const inputFile = Bun.file("input.txt")
  const input = (await inputFile.text()).trim()
  return input
}

function runProgram(pattern: string, program: string) {
  let i = 0;
  const l = pattern.length

  for (const instruction of program) {
    do {
      i++
    } while (pattern[i % l] !== instruction)
  }

  console.log(i)
}

const program = await readProgram()

runProgram(PATTERN, "obbvb")
runProgram(PATTERN, "roygbv")
runProgram(PATTERN, "vbgyor")
runProgram(PATTERN, "vvvvvv")
runProgram(PATTERN, program)
