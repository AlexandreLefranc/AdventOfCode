async function readInput() {
  const inputFile = Bun.file("./input.txt")
  const input = (await inputFile.text()).split('\n').filter(Boolean)
  return input
}

async function main() {
  const input = await readInput()

  const freq = input.reduce((acc, val) => {
    if (!acc[val]) {
      acc[val] = 1;
    } else {
      acc[val]++
    }
    return acc
  }, {} as Record<string, number>)

  const ids = Object.entries(freq)
    .sort((a, b) => a[1] - b[1])
    .slice(-3)
    .map(x => x[0])
    .map(Number)

  console.log(ids[0] * ids[1] * ids[2])

  const idsPart2 = Object.entries(freq)
    .sort((a, b) => a[1] - b[1])
    .slice(0,3)
    .map(x => x[0])
    .map(Number)

  console.log(idsPart2[0] * idsPart2[1] * idsPart2[2])

}
main()
