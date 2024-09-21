/**
 * @param {character[][]} board
 * @return {boolean}
 */ const subOptimal = function (board) {
  /**
        NOTES:
            1. 3x3 is defined as matrix[row][column] within some range of 3 rows and 3 columns
            2. seeking to confirm validity not feasibility in terms of finding a solution
            3. the board will be partial, we need to determine if it has some duplicate entry
               such as:
                columnX has value 9
                rowX also has value 9
            4. Easy to valide rows and columns
            5. Trickier to validate the 3x3

        ASSUMPTIONS:
            1. identifying 3x3s:
                a. given a row index
                b. and a column index
                c. and that row index % 3 = 0
                d. and that column index = 0
                    ie: 0,0
                e. get first subbox:
                    for row 1: columnIndex, columnIndex +1, columnIndex +2,
                    for row 2: columnIndex, columnIndex +1, columnIndex +2, 
                    for row 3: columnIndex, columnIndex +1, columnIndex +2, 


        Steps:
            1. going row by row:
            2. if row index % 3 = 0 then, go to each 3x3 in the row and validate it
            3. validate the row
            4. check the columns
    */

  const validate = (arr) => {
    const nonEmptyValues = arr.filter((v) => v !== '.');
    return nonEmptyValues.length === new Set(nonEmptyValues).size;
  };

  const getSubBoxes = (r) => {
    const subBoxes = []; // 2d array
    for (let c = 0; c <= 8; c += 3) {
      const subBox = [];
      for (let _r = r; _r <= r + 2; _r++) {
        const cells = board[_r].slice(c, c + 3);
        subBox.push(...cells);
      }
      subBoxes.push(subBox);
    }
    return subBoxes;
  };

  const validationStatus = {
    areRowsValid: true,
    areSubBoxesValid: true,
    areColumnsValid: true,
  };
  for (let r = 0; r < board.length; r++) {
    const row = board[r];
    const shouldCheck3x3 = r % 3 === 0;
    if (shouldCheck3x3) {
      const subBoxesInRow = getSubBoxes(r);
      validationStatus.areSubBoxesValid = validationStatus.areSubBoxesValid
        ? subBoxesInRow.every(validate)
        : false;
    }
    validationStatus.areRowsValid = validationStatus.areRowsValid
      ? validate(row)
      : false;
  }
  for (let c = 0; c < 9; c++) {
    const col = [];
    for (let r = 0; r < 9; r++) {
      col.push(board[r][c]);
    }
    validationStatus.areColumnsValid = validationStatus.areColumnsValid
      ? validate(col)
      : false;
  }
  return Object.values(validationStatus).every((s) => s === true);
};

const optimal = (board) => {
  /**
        NOTES
            1. The trick here is getting the subboxes from any position
            2. There is a suboptimal way to accomplish this:
                a. just build every array and check for duplicates (suboptimal)
                b. build a set as you go (optimal)
        
        Steps:
            1. come up with a hashing function where you can relate a key to:
              a. a unique column
              b. a unique row
              c. a unique sub-box
            2. doing this based on indecies is most intuitive
              a. rows: `r-[0-8]`
              b. columns: c-[0-8] in column 2
              c. sub-boxes: sb-[0-8]-[0-8]: row/3, col/3
    */

  const map = {};
  for (const row in board) {
    for (const col in board[row]) {
      const value = board[row][col];
      if (value === '.') continue;
      const [rowKey, colKey, subBoxKey] = [
        `r-${row}`,
        `c-${col}`,
        `sb-${Math.floor(row / 3)}-${Math.floor(col / 3)}`,
      ];
      const isDuplicate =
        map[rowKey]?.has(value) ||
        map[colKey]?.has(value) ||
        map[subBoxKey]?.has(value);
      if (isDuplicate) return false;
      map[rowKey] ? map[rowKey].add(value) : (map[rowKey] = new Set([value]));
      map[colKey] ? map[colKey].add(value) : (map[colKey] = new Set([value]));
      map[subBoxKey]
        ? map[subBoxKey].add(value)
        : (map[subBoxKey] = new Set([value]));
    }
  }
  return true;
};

export const isValidSudoku = optimal;
