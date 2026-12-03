async function readInput() {
  const file = Bun.file("./input.txt")
  const text = await file.text();
  return text.trim().split("\n")
}

function isSquare(forest: string[], x: number, y: number, size: number) {
  const topLeft = forest[y][x]
  const topRight = forest[y][x + size]
  const botLeft = forest[y + size][x]
  const botRight = forest[y + size][x + size]
  return topLeft === "#" && topRight === "#" && botLeft === "#" && botRight === "#";
}

async function countSquares() {
  const forest = await readInput()
  const width = forest[0].length
  const height = forest.length

  let squareCount = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const maxSquareSize = Math.min(height - x - 1, width - y - 1)
      for (let size = 1; size <= maxSquareSize; size++) {
        if (isSquare(forest, x, y, size)) squareCount++
      }
    }
  }

  console.log(squareCount)
}

countSquares()
