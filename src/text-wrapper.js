const r = require("raylib");

const canLineFit = (line, font, fontSize, spacing, width) => {
    return r.MeasureTextEx(font, line, fontSize, spacing).x <= width;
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

module.exports = {
    textWrapper,
};
