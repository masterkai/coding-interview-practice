function verifySudokuBoard(board: number[][]): boolean {
    const n = board.length;
    const rows: Set<number>[] = Array.from({ length: n }, () => new Set());
    const cols: Set<number>[] = Array.from({ length: n }, () => new Set());
    const subgrids: Set<number>[][] = Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => new Set()));

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            const num = board[i][j];
            if (num !== 0) { // Assuming 0 represents an empty cell
                if (rows[i].has(num) || cols[j].has(num) || subgrids[Math.floor(i / 3)][Math.floor(j / 3)].has(num)) {
                    return false; // Duplicate found
                }
                rows[i].add(num);
                cols[j].add(num);
                subgrids[Math.floor(i / 3)][Math.floor(j / 3)].add(num);
            }
        }
    }
    return true; // No duplicates found
}

// Example usage:
const board = [
    [5, 3, 0, 0, 7, 0, 0, 0, 0],
    [6, 0, 0, 1, 9, 5, 0, 0, 0],
    [0, 9, 8, 0, 0, 0, 0, 6, 0],
    [8, 0, 0, 0, 6, 0, 0, 0, 3],
    [4, 0, 0, 8, 0, 3, 0, 0, 1],
    [7, 0, 0, 0, 2, 0, 0, 0, 6],
    [0, 6, 0, 0, 0, 0, 2, 8, 0],
    [0, 0, 0, 4, 1, 9, 0, 0, 5],
    [0, 0, 0, 0, 8, 0, 0, 7, 9]
];
console.log(verifySudokuBoard(board)); // Output: true