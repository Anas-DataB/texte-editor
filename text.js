const r = require("raylib");
const { textWrapper } = require("./src/text-wrapper");
const createText = (canvas) => {
    const text = {
        data: [[]],
        fontSize: 24,
        spacing: 2,
        font: r.LoadFont("asset/JetBrainsMono-Regular.ttf"),
        lineGap: 3,
    };

    return {
        handleInput: function (cursor) {
            const cursorPos = cursor.getPos();
            const key = r.GetCharPressed();
            if (r.IsKeyPressed(r.KEY_ENTER)) {
                const split = text.data[cursorPos.row].splice(cursorPos.col);
                text.data.splice(cursorPos.row + 1, 0, split);
                cursor.StartFromNewLine();
            }

            if (key) {
                text.data[cursorPos.row].splice(
                    cursorPos.col,
                    0,
                    String.fromCharCode(key),
                );
                cursor.moveRight();
            }

            if (r.IsKeyPressed(r.KEY_BACKSPACE)) {
                if (cursorPos.row == 0 && cursorPos.col === 0) return;
                if (cursorPos.col === 0) {
                    const [split] = text.data.splice(cursorPos.row, 1);
                    cursor.moveUp();
                    cursor.moveToEndLine();
                    const updateCursorPos = cursor.getPos();
                    text.data[updateCursorPos.row].push(...split);
                    return;
                }
                text.data[cursorPos.row].splice(cursorPos.col - 1, 1);
                cursor.moveLeft();
            }

            if (
                (r.IsKeyDown(r.KEY_LEFT_SUPER) ||
                    r.IsKeyDown(r.KEY_RIGHT_SUPER)) &&
                r.IsKeyPressed(r.KEY_EQUAL) &&
                text.fontSize < 52
            ) {
                text.fontSize += 1;
            }
            if (
                (r.IsKeyDown(r.KEY_LEFT_SUPER) ||
                    r.IsKeyDown(r.KEY_RIGHT_SUPER)) &&
                r.IsKeyPressed(r.KEY_MINUS) &&
                text.fontSize > 12
            ) {
                text.fontSize -= 1;
            }
        },
        measureLine: function (lineNumber) {
            const line = getLine(text.data[lineNumber]);
            const { x: width, y: height } = r.MeasureTextEx(
                text.font,
                line,
                text.fontSize,
                text.spacing,
            );
            return { width, height };
        },
        draw: function () {
            let x = canvas.x;
            let y = canvas.y;
            text.data.forEach((line) => {
                const content = line.reduce((acc, a) => acc + a, "");
                r.DrawTextEx(
                    text.font,
                    content,
                    { x, y },
                    text.fontSize,
                    text.spacing,
                    r.BLACK,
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
        getContent: function () {
            return { ...text };
        },
    };
};

const getLine = function (words) {
    return words.reduce((acc, a) => acc + a, "");
};

const createCursor = function (text) {
    const position = { row: 0, col: 0 };
    const content = text.getContent();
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
            // console.log(position);
            if (r.IsKeyPressed(r.KEY_LEFT)) {
                console.log(true);
                console.log(position);
                position.col = Math.max(0, position.col - 1);
            }
            if (r.IsKeyPressed(r.KEY_RIGHT)) {
                console.log(true);
                console.log(position);
                position.col += 1;
            }
        },
        StartFromNewLine: function () {
            position.col = 0;
            position.row += 1;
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
        draw: function (canvas) {
            const coordinate = { x: 0, y: 0 };
            coordinate.x = getX();
            coordinate.y = getY();
            r.DrawRectangle(
                canvas.x + coordinate.x,
                canvas.y + coordinate.y,
                content.spacing,
                content.fontSize,
                r.BLACK,
            );
        },
    };
};

const setup = () => {
    const window = {
        width: 800,
        height: 800,
        fps: 60,
    };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(window.width, window.height, "Text wrapper");
    r.SetTargetFPS(window.fps);

    const canvas = {
        x: window.width * 0.1,
        y: window.height * 0.1,
        width: 600,
        height: 500,
    };
    const text = createText(canvas);
    const cursor = createCursor(text);
    return { text, canvas, cursor };
};

const update = (world) => {
    const { text, cursor } = world;
    text.handleInput(cursor);
    cursor.handleInput(world.canvas);
};

const draw = (world) => {
    const { text, cursor } = world;
    r.BeginDrawing();
    r.ClearBackground(r.GRAY);
    r.DrawRectangleRec(world.canvas, r.WHITE);
    text.draw();
    cursor.draw(world.canvas);
    r.EndDrawing();
};

const running = () => {
    return !r.WindowShouldClose();
};
const teardown = () => {
    r.CloseWindow();
};

module.exports = {
    setup,
    draw,
    running,
    teardown,
    update,
};
