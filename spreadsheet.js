/**
 * @param {number} rows
 */
var Spreadsheet = function(rows) {
    // rows is 1-indexed in problem spec. We'll use 0-index internally for arrays.
    this.rows = rows;
    // 26 columns (A-Z)
    this.numCols = 26;
    // initialize a rows×26 matrix filled with zeros
    this.cells = [];
    for (let i = 0; i < rows; i++) {
        this.cells.push(new Array(this.numCols).fill(0));
    }

    // helper to convert cell ref like "A1" → (rowIndex, colIndex)
    this.parseCell = function(cell) {
        const colLetter = cell[0];      // e.g. "A"
        const colIndex = colLetter.charCodeAt(0) - 'A'.charCodeAt(0);
        const rowNum = parseInt(cell.slice(1), 10); // row number 1..rows
        const rowIndex = rowNum - 1;    // zero-based
        return [rowIndex, colIndex];
    };
};

/** 
 * @param {string} cell 
 * @param {number} value
 * @return {void}
 */
Spreadsheet.prototype.setCell = function(cell, value) {
    const [r, c] = this.parseCell(cell);
    this.cells[r][c] = value;
};

/** 
 * @param {string} cell
 * @return {void}
 */
Spreadsheet.prototype.resetCell = function(cell) {
    const [r, c] = this.parseCell(cell);
    this.cells[r][c] = 0;
};

/** 
 * @param {string} formula
 * @return {number}
 */
Spreadsheet.prototype.getValue = function(formula) {
    // formula like "=X+Y"
    // remove leading "="
    const inner = formula.slice(1);
    const parts = inner.split('+');  // exactly two parts
    let sum = 0;
    for (let part of parts) {
        part = part.trim();
        if (part.length === 0) {
            continue;
        }
        const firstChar = part[0];
        if (firstChar >= '0' && firstChar <= '9') {
            // it's a number
            sum += Number(part);
        } else {
            // cell reference
            const [r, c] = this.parseCell(part);
            sum += this.cells[r][c];
        }
    }
    return sum;
};
