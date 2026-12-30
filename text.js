const r = require("raylib");
const { textWrapper } = require("./src/text-wrapper");
const getLine = function (words) {
    return words.reduce((acc, a) => acc + a, "");
};

const createText = (canvas) => {
    const text = {
        content: [[]],
        fontSize: 28,
        spacing: 2,
        font: r.LoadFont("asset/JetBrainsMono-Regular.ttf"),
        lineGap: 3,
        wrap: true,
        color: { r: 216, g: 222, b: 234, a: 255 },
        tabLength: 4,
    };
    const charSize = r.MeasureTextEx(
        text.font,
        "M",
        text.fontSize,
        text.spacing,
    );
    text.charHeight = charSize.y;
    text.charWidth = charSize.x;

    return {
        handleInput: function (cursor) {
            const cursorPos = cursor.getPos();
            const key = r.GetCharPressed();
            if (r.IsKeyPressed(r.KEY_ENTER)) {
                const split = text.content[cursorPos.row].splice(cursorPos.col);
                text.content.splice(cursorPos.row + 1, 0, split);
                cursor.startFromNewLine();
                return;
            }
            if (r.IsKeyPressed(r.KEY_TAB)) {
                const tab = " ".repeat(text.tabLength).split("");
                text.content[cursorPos.row].splice(cursorPos.col, 0, ...tab);
                cursor.moveTo(cursorPos.row, cursorPos.col + text.tabLength);
            }
            if (key) {
                console.log(text.content);
                text.content[cursorPos.row].splice(
                    cursorPos.col,
                    0,
                    String.fromCharCode(key),
                );
                cursor.moveRight();
                return;
            }
            if (
                (r.IsKeyDown(r.KEY_LEFT_SUPER) ||
                    r.IsKeyDown(r.KEY_RIGHT_SUPER)) &&
                r.IsKeyPressed(r.KEY_BACKSPACE)
            ) {
                text.content[cursorPos.row].splice(0, cursorPos.col);
                cursor.moveToStartLine();
                return;
            }

            if (
                (r.IsKeyDown(r.KEY_LEFT_ALT) || r.IsKeyDown(r.KEY_RIGHT_ALT)) &&
                r.IsKeyPressed(r.KEY_BACKSPACE)
            ) {
                let start = cursorPos.col;

                while (
                    (start > 0 &&
                        text.content[cursorPos.row][start - 1] === " ") ||
                    text.content[cursorPos.row][start - 1] === ","
                ) {
                    start--;
                }

                while (
                    start > 0 &&
                    text.content[cursorPos.row][start - 1] !== " " &&
                    text.content[cursorPos.row][start - 1] !== ","
                ) {
                    start--;
                }
                let count = cursorPos.col - start;

                text.content[cursorPos.row].splice(start, count);
                cursor.moveTo(cursorPos.row, start);
                return;
            }
            if (r.IsKeyPressed(r.KEY_BACKSPACE)) {
                if (cursorPos.row == 0 && cursorPos.col === 0) return;
                if (cursorPos.col === 0) {
                    const [split] = text.content.splice(cursorPos.row, 1);
                    cursor.moveUp();
                    cursor.moveToEndLine();
                    const updateCursorPos = cursor.getPos();
                    text.content[updateCursorPos.row].push(...split);
                    return;
                }
                text.content[cursorPos.row].splice(cursorPos.col - 1, 1);
                cursor.moveLeft();
                return;
            }
        },
        measureLine: function (lineNumber) {
            const line = getLine(text.content[lineNumber]);
            const { x: width, y: height } = r.MeasureTextEx(
                text.font,
                line,
                text.fontSize,
                text.spacing,
            );
            return { width, height };
        },
        wrap: function (cursor) {
            text.content.splice(
                0,
                text.content.length,
                ...textWrapper(text, canvas, cursor),
            );
        },
        draw: function () {
            let x = canvas.x;
            let y = canvas.y;
            text.content.forEach((line) => {
                const content = line.reduce((acc, a) => acc + a, "");
                r.DrawTextEx(
                    text.font,
                    content,
                    { x, y },
                    text.fontSize,
                    text.spacing,
                    text.color,
                );
                y +=
                    r.MeasureTextEx(
                        text.font,
                        content,
                        text.fontSize,
                        text.spacing,
                    ).y + text.lineGap;
            });
        },
        get: function () {
            return { ...text };
        },
    };
};

module.exports = {
    createText,
};
