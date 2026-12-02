const PATTERN = "roygbv"

async function readProgram() {
  const inputFile = Bun.file("input.txt")
  const input = (await inputFile.text()).trim()
  return input
}

function rearrangeAndRunProgram(pattern: string, program: string) {
  const l = pattern.length

  const freq = program.split("").reduce((acc, val) => {
    if (!acc[val]) {
      acc[val] = 1
    } else {
      acc[val]++
    }
    return acc
  }, {} as Record<string, number>)

  let current = "r"
  let rearranged = "";
  for (let x = 0; x < l; x++) {
    rearranged = rearranged.concat(current.repeat(freq[current]))
    const currentIndex = pattern.indexOf(current)
    current = currentIndex === 0 ? pattern[l - 1] : pattern[currentIndex - 1]
  }

  console.log(rearranged)

  let i = 0;
  for (const instruction of rearranged) {
    do {
      i++
    } while (pattern[i % l] !== instruction)
  }

  console.log(i)
}

const program = await readProgram()

rearrangeAndRunProgram(PATTERN, "rybryb")
rearrangeAndRunProgram(PATTERN, "vrvbvg")
rearrangeAndRunProgram(PATTERN, "groovyyoyo")
rearrangeAndRunProgram(PATTERN, "roygbvroygbvroygbv")
rearrangeAndRunProgram(PATTERN, program)
