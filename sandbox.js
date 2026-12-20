const textData = [[]];

console.log(
    textData.map((line) => line.reduce((acc, ch) => acc + ch, "")).join("\n"),
);
