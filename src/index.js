function getPossibleMoves(position) {
  const moves = [
    [position[0] - 1, position[1] - 2],
    [position[0] - 2, position[1] - 1],
    [position[0] - 2, position[1] + 1],
    [position[0] - 1, position[1] + 2],
    [position[0] + 1, position[1] + 2],
    [position[0] + 2, position[1] + 1],
    [position[0] + 2, position[1] - 1],
    [position[0] + 1, position[1] - 2],
  ];

  const possibleMoves = moves.filter(
    ([x, y]) => x >= 0 && x <= 7 && y >= 0 && y <= 7,
  );

  return possibleMoves;
}

function knightMoves(start, end) {
  const queue = [{ position: start, path: [start] }];
  const visited = new Set();
  visited.add(start.toString());

  while (queue.length > 0) {
    const current = queue.shift();

    if (current.position[0] === end[0] && current.position[1] === end[1]) {
      console.log(
        `You made it in ${current.path.length - 1} moves! Here's your path:`,
      );
      for (const node of current.path) {
        console.log(node);
      }
      return current.path;
    }

    for (const move of getPossibleMoves(current.position)) {
      if (!visited.has(move.toString())) {
        visited.add(move.toString());
        queue.push({ position: move, path: [...current.path, move] });
      }
    }
  }
}

knightMoves([3, 3], [4, 3]);
