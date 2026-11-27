function zeroStripingHashSets(matrix: number[][]): number[][] {
    if (matrix.length === 0) {
        return [];
    }

    const zeroRows = new Set<number>();
    const zeroColumns = new Set<number>();

    // 先記錄原始矩陣中含有 0 的列與欄，避免新增的 0 繼續擴散。
    for (let row = 0; row < matrix.length; row++) {
        for (let column = 0; column < matrix[row].length; column++) {
            if (matrix[row][column] === 0) {
                zeroRows.add(row);
                zeroColumns.add(column);
            }
        }
    }

    // 建立新矩陣，不修改傳入的 matrix。
    return matrix.map((currentRow, row) =>
        currentRow.map((value, column) =>
            zeroRows.has(row) || zeroColumns.has(column) ? 0 : value
        )
    );
}

// Example usage:
const matrix = [
    [1, 2, 3, 4, 5],
    [6, 0, 8, 9, 10],
    [11, 12, 0, 14, 15],
    [16, 17, 18, 19, 0]
];

console.table(zeroStripingHashSets(matrix));
