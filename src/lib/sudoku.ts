export type Cell = {
  value: number | null;
  given: boolean;
  notes: Set<number>;
};

export type Board = Cell[][];

export type Difficulty = 'easy' | 'medium' | 'hard' | 'expert';

const DIFFICULTY_CLUES: Record<Difficulty, number> = {
  easy: 45,
  medium: 35,
  hard: 28,
  expert: 22,
};

// Check if a number can be placed at position
function isValid(grid: (number | null)[][], row: number, col: number, num: number): boolean {
  // Check row
  for (let x = 0; x < 9; x++) {
    if (grid[row][x] === num) return false;
  }

  // Check column
  for (let x = 0; x < 9; x++) {
    if (grid[x][col] === num) return false;
  }

  // Check 3x3 box
  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (grid[boxRow + i][boxCol + j] === num) return false;
    }
  }

  return true;
}

// Solve the puzzle using backtracking
function solve(grid: (number | null)[][]): boolean {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (grid[row][col] === null) {
        const numbers = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        for (const num of numbers) {
          if (isValid(grid, row, col, num)) {
            grid[row][col] = num;
            if (solve(grid)) return true;
            grid[row][col] = null;
          }
        }
        return false;
      }
    }
  }
  return true;
}

// Fisher-Yates shuffle
function shuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// Generate a complete valid Sudoku grid
function generateComplete(): (number | null)[][] {
  const grid: (number | null)[][] = Array(9).fill(null).map(() => Array(9).fill(null));
  solve(grid);
  return grid;
}

// Create a puzzle by removing numbers
export function generatePuzzle(difficulty: Difficulty): Board {
  const solution = generateComplete();
  const puzzle: (number | null)[][] = solution.map(row => [...row]);
  
  const clues = DIFFICULTY_CLUES[difficulty];
  let cellsToRemove = 81 - clues;
  
  const positions = shuffle(
    Array.from({ length: 81 }, (_, i) => [Math.floor(i / 9), i % 9])
  );
  
  for (const [row, col] of positions) {
    if (cellsToRemove === 0) break;
    if (puzzle[row][col] !== null) {
      puzzle[row][col] = null;
      cellsToRemove--;
    }
  }
  
  return puzzle.map(row => 
    row.map(value => ({
      value,
      given: value !== null,
      notes: new Set<number>(),
    }))
  );
}

// Check if the current board state is valid
export function validateBoard(board: Board): { valid: boolean; errors: [number, number][] } {
  const errors: [number, number][] = [];
  
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      const cell = board[row][col];
      if (cell.value === null) continue;
      
      // Temporarily remove the value to check validity
      const value = cell.value;
      const grid = board.map(r => r.map(c => c.value));
      grid[row][col] = null;
      
      if (!isValid(grid, row, col, value)) {
        errors.push([row, col]);
      }
    }
  }
  
  return { valid: errors.length === 0, errors };
}

// Check if the puzzle is complete and correct
export function isComplete(board: Board): boolean {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col].value === null) return false;
    }
  }
  return validateBoard(board).valid;
}

// Get related cells (same row, column, or box)
export function getRelatedCells(row: number, col: number): [number, number][] {
  const related: [number, number][] = [];
  
  // Same row
  for (let c = 0; c < 9; c++) {
    if (c !== col) related.push([row, c]);
  }
  
  // Same column
  for (let r = 0; r < 9; r++) {
    if (r !== row) related.push([r, col]);
  }
  
  // Same 3x3 box
  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      if (r !== row || c !== col) {
        if (!related.some(([rr, cc]) => rr === r && cc === c)) {
          related.push([r, c]);
        }
      }
    }
  }
  
  return related;
}

// Get cells with the same value
export function getSameValueCells(board: Board, value: number): [number, number][] {
  const cells: [number, number][] = [];
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col].value === value) {
        cells.push([row, col]);
      }
    }
  }
  return cells;
}

// Count how many of each number are placed
export function getNumberCounts(board: Board): Map<number, number> {
  const counts = new Map<number, number>();
  for (let n = 1; n <= 9; n++) {
    counts.set(n, 0);
  }
  
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      const value = board[row][col].value;
      if (value !== null) {
        counts.set(value, (counts.get(value) || 0) + 1);
      }
    }
  }
  
  return counts;
}
