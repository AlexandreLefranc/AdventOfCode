async function readInput() {
  const file = Bun.file("./input.txt");
  const text = await file.text();
  return text.trim().split("\n");
}

function isSquare(forest: string[], x: number, y: number, size: number, rot: number): boolean {
  try {
    const topLeft = forest[y][x + rot];
    const topRight = forest[y + rot][x + size];
    const botLeft = forest[y + size - rot][x];
    const botRight = forest[y + size][x + size - rot];
    return topLeft === "#" && topRight === "#" && botLeft === "#" && botRight === "#";
  } catch {
    return false;
  }
}

async function countSquares() {
  const forest = await readInput();
  const width = forest[0].length;
  const height = forest.length;

  let squareCount = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const maxSquareSize = Math.min(height - x - 1, width - y - 1)
      for (let size = 1; size <= maxSquareSize; size++) {
        for (let rot = 0; rot < size; rot++) {
          if (isSquare(forest, x, y, size, rot)) squareCount++
        }
      }
    }
  }

  console.log(squareCount);
}

countSquares();
