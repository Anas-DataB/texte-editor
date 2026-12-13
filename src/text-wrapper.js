const r = require("raylib");

const canFit = (lines, word, font, fontSize, spacing, width) => {
    const temp = [...lines.at(-1), word].join(" ");
    return r.MeasureTextEx(font, temp, fontSize, spacing).x <= width;
};

const largerThanWidth = (word, width, font, fontSize, spacing) => {
    return r.MeasureTextEx(font, word, fontSize, spacing).x > width;
};

const splitIncChunks = (word, width, font, fontSize, spacing) => {
    const chunks = [];
    let run = "";
    for (let i = 0; i < word.length; i++) {
        const candidate = word[i];
        if (
            r.MeasureTextEx(font, run + candidate, fontSize, spacing).x > width
        ) {
            chunks.push([run]);
            run = "";
        }
        run += word[i];
    }
    chunks.push([run]);
    return chunks;
};

const textWrapper = (font, fontSize, spacing, text, width) => {
    const words = [...text.split("\n")].flatMap((line) => line.split(" "));
    const lines = [[]];

    for (const word of words) {
        if (canFit(lines, word, font, fontSize, spacing, width)) {
            lines[lines.length - 1].push(word);
            continue;
        }
        if (largerThanWidth(word, width, font, fontSize, spacing)) {
            const chunks = splitIncChunks(word, width, font, fontSize, spacing);
            lines.push(...chunks);
            continue;
        }
        lines.push([word]);
    }
    console.log(lines);
    return lines.map((line) => line.join(" ")).join("\n");
};

module.exports = {
    textWrapper,
};
