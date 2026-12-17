let Knight = ([x, y]) => {
  let coordinates = [];
  let org = [x, y];
  if (org[0] == null || org[1] == null) {
    throw new Error("Enter the values, pls");
  }
  if (typeof x !== "number" || typeof y !== "number") {
    throw new Error("Enter number's only");
  }
  if (org[0] > 7 || org[0] < 0 || org[1] > 7 || org[1] < 0) {
    throw new Error("Input Correct Coordinates");
  }
  let checker = (value) => {
    let answer;
    if (value[0] > 7 || value[0] < 0) {
      answer = "NO";
      return;
    } else if (value[1] > 7 || value[1] < 0) {
      answer = "NO";
      return;
    } else {
      answer = "YES";
    }
    if (answer === "YES") {
      coordinates.push(value);
      value = "";
    }
    return coordinates;
  };
  let P1, P2, P3, P4, P5, P6, P7, P8;
  P1 = [x + 1, y - 2];
  P2 = [x - 1, y - 2];
  P3 = [x - 2, y - 1];
  P4 = [x - 2, y + 1];
  P5 = [x - 1, y + 2];
  P6 = [x + 1, y + 2];
  P7 = [x + 2, y + 1];
  P8 = [x + 2, y - 1];
  checker(P1);
  checker(P2);
  checker(P3);
  checker(P4);
  checker(P5);
  checker(P6);
  checker(P7);
  checker(P8);
  return coordinates;
};
let KnightMoves = (start, end) => {
  if (start == null || end == null) {
    throw new Error("Enter the values, pls");
  }
  if (
    typeof start[0] !== "number" ||
    typeof end[0] !== "number" ||
    typeof start[1] !== "number" ||
    typeof end[1] !== "number"
  ) {
    throw new Error("Enter number's only");
  }
  if (start[0] > 7 || start[0] < 0 || end[1] > 7 || end[1] < 0) {
    throw new Error("Input Correct Coordinates");
  }
  let queue = [[start]];
  let visited = new Set([start.toString()]);
  let path, current;
  while (queue.length > 0) {
    path = queue.shift();
    current = path[path.length - 1];
    if (current[0] === end[0] && current[1] === end[1]) {
      console.log(`You made it in ${path.length - 1} moves! Here is your path`);
      path.forEach((square) => console.log(square));
      return;
    } else {
       let nextMoves = Knight(current);
       nextMoves.forEach((move) => {
        if(!visited.has(move.toString())){
            visited.add(move.toString());
            queue.push([...path, move]);
        }
       })
    }
  }
};
