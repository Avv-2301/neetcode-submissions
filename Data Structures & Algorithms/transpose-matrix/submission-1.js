class Solution {
    /**
     * @param {number[][]} matrix
     * @return {number[][]}
     */
    transpose(matrix) {
        const ROWS = matrix.length;
        const COLS = matrix[0].length;

        let res = new Array(COLS).fill(0).map(() => new Array(ROWS));

        for (let i = 0; i < ROWS; i++) {
            for (let j = 0; j < COLS; j++) {
                res[j][i] = matrix[i][j];
            }
        }
        return res;
    }
}
