const r = require("raylib");

const canLineFit = (line, font, fontSize, spacing, width) => {
    return r.MeasureTextEx(font, line, fontSize, spacing).x <= width;
};
// const canFit = (lines, word, font, fontSize, spacing, width) => {
//     const temp = [...lines.at(-1), word].join(" ");
//     return r.MeasureTextEx(font, temp, fontSize, spacing).x <= width;
// };

// const largerThanWidth = (word, width, font, fontSize, spacing) => {
//     return r.MeasureTextEx(font, word, fontSize, spacing).x > width;
// };

// const splitIncChunks = (word, width, font, fontSize, spacing) => {
//     const chunks = [];
//     let run = "";
//     for (let i = 0; i < word.length; i++) {
//         const candidate = word[i];
//         if (
//             r.MeasureTextEx(font, run + candidate, fontSize, spacing).x > width
//         ) {
//             chunks.push([run]);
//             run = "";
//         }
//         run += word[i];
//     }
//     chunks.push([run]);
//     return chunks;
// };

const largerThanWidth = (chars, width, font, fontSize, spacing) => {
    return r.MeasureTextEx(font, chars.join(""), fontSize, spacing).x > width;
};

const isASingleWord = function (line) {
    return !line.some((ch) => ch === " ");
};

const splitInChunks = (line, font, fontSize, spacing, width) => {
    const chunks = [[]];
    if (isASingleWord(line)) {
        for (const char of line) {
            const candidate = makeLine(chunks.at(-1));
            if (canLineFit(candidate + char, font, fontSize, spacing, width)) {
                chunks.at(-1).push(char);
            } else {
                chunks.push([char]);
            }
        }
    } else {
        let i = line.length - 1;
        while (line[i] !== " ") {
            i--;
        }
        chunks[0] = line.slice(0, i);
        chunks.push(line.slice(i + 1));
    }
    return chunks;
};

const makeLine = function (rawLine) {
    return rawLine.reduce((acc, ch) => acc + ch, "");
};
const textWrapper = function (text, canvas, cursor) {
    const wrap = [];
    const { font, fontSize, spacing } = text;
    for (const rawLine of text.content) {
        const line = makeLine(rawLine);
        if (canLineFit(line, font, fontSize, spacing, canvas.width)) {
            wrap.push(rawLine);
            continue;
        }
        const chunks = splitInChunks(
            rawLine,
            font,
            fontSize,
            spacing,
            canvas.width,
        );
        const cursorPos = cursor.getPos();
        if (text.content[cursorPos.row] === rawLine) {
            cursor.moveTo(cursorPos.row + 1, chunks.at(-1).length);
            console.log(cursor.getPos());
        }
        wrap.push(...chunks);
    }
    return wrap;
};

// const textWrapper = (font, fontSize, spacing, text, width) => {
//     const words = [...text.split("\n")].flatMap((line) => line.split(" "));
//     const lines = [[]];
//     for (const word of words) {
//         if (canFit(lines, word, font, fontSize, spacing, width)) {
//             lines[lines.length - 1].push(word);
//             continue;
//         }
//         if (largerThanWidth(word, width, font, fontSize, spacing)) {
//             const chunks = splitIncChunks(word, width, font, fontSize, spacing);
//             lines.push(...chunks);
//             continue;
//         }
//         lines.push([word]);
//     }
//     console.log(lines);
//     return lines.map((line) => line.join(" ")).join("\n");
// };

module.exports = {
    textWrapper,
};
