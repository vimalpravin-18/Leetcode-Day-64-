var convertToTitle = function(columnNumber) {
  let res = '';
  while (columnNumber > 0) {
    columnNumber--; // shift to 0..25
    const ch = String.fromCharCode('A'.charCodeAt(0) + (columnNumber % 26));
    res = ch + res;
    columnNumber = Math.floor(columnNumber / 26);
  }
  return res;
};
