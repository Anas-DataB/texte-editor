const r = require("raylib");
const createCursor = function (text, canvas) {
    const position = { row: 0, col: 0 };
    const color = { r: 249, g: 212, b: 119, a: 255 };
    const content = text.getContent();
    const timer = {
        interval: 0,
        blinkRate: 0.5,
    };
    const getY = function () {
        const lineHeight = text.measureLine(position.row).height;
        y = lineHeight * position.row + content.lineGap * position.row;
        return y;
    };

    const getX = function () {
        const words = content.data[position.row]
            .slice(0, position.col)
            .reduce((acc, a) => acc + a, "");
        return r.MeasureTextEx(
            content.font,
            words,
            content.fontSize,
            content.spacing,
        ).x;
    };
    return {
        handleInput: function () {
            if (r.IsKeyPressed(r.KEY_LEFT)) {
                position.col = Math.max(0, position.col - 1);
                return;
            }
            if (r.IsKeyPressed(r.KEY_RIGHT)) {
                position.col += 1;
                return;
            }
            if (r.IsKeyPressed(r.KEY_UP)) {
                position.row = Math.max(0, position.row - 1);
                position.col = Math.min(
                    position.col,
                    content.data[position.row].length,
                );
                return;
            }
            if (r.IsKeyPressed(r.KEY_DOWN)) {
                position.row = Math.min(
                    content.data.length - 1,
                    position.row + 1,
                );
                position.col = Math.min(
                    position.col,
                    content.data[position.row].length,
                );
                return;
            }
            if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
                const mousePos = r.GetMousePosition();

                if (!r.CheckCollisionPointRec(mousePos, canvas)) {
                    return;
                }

                const xDistance = mousePos.x - canvas.x;
                const yDistance = mousePos.y - canvas.y;

                const row = Math.floor(
                    yDistance / (content.charHeight + content.lineGap),
                );

                const col = Math.floor(xDistance / content.charWidth);

                position.row = Math.max(
                    0,
                    Math.min(content.data.length - 1, row),
                );

                position.col = Math.max(
                    0,
                    Math.min(content.data[position.row].length, col),
                );
            }
        },
        moveRightByWord: function () {
            let start = cursorPos.col;
            while (text.data[cursorPos.row][start] !== " " && start > 0) {
                start--;
            }
            position.col = start;
        },
        StartFromNewLine: function () {
            position.col = 0;
            position.row += 1;
        },
        moveToStartLine: function () {
            position.col = 0;
        },
        moveToEndLine: function () {
            position.col = content.data[position.row].length;
        },
        moveLeft: function () {
            position.col = Math.max(0, position.col - 1);
        },
        moveRight: function () {
            position.col += 1;
        },
        moveUp: function () {
            position.row = Math.max(0, position.row - 1);
        },
        moveDown: function () {
            position.row += 1;
        },
        getPos: function () {
            return { ...position };
        },
        moveTo: function (row, col) {
            position.row = row;
            position.col = col;
        },
        draw: function () {
            const dt = r.GetFrameTime();
            timer.interval += dt;

            if (timer.interval >= timer.blinkRate) {
                timer.interval = 0;
                color.a = color.a === 255 ? 0 : 255;
            }
            const coordinate = { x: 0, y: 0 };
            coordinate.x = getX();
            coordinate.y = getY();
            r.DrawRectangle(
                canvas.x + coordinate.x,
                canvas.y + coordinate.y,
                content.spacing,
                content.fontSize,
                color,
            );
        },
    };
};

module.exports = {
    createCursor,
};
