const r = require("raylib");
const { textWrapper } = require("./src/text-wrapper");
const createText = (canvas, cursor) => {
    const textData = [[]];
    const text = {
        content: textData
            .map((line) => line.reduce((acc, ch) => acc + ch, ""))
            .join("\n"),
        fontSize: 24,
        spacing: 1,
        font: r.LoadFont("asset/JetBrainsMono-Regular.ttf"),
    };

    return {
        handleInput: function () {
            const key = r.GetCharPressed();

            if (r.IsKeyPressed(r.KEY_ENTER)) {
                textData.push([]);
            }

            if (key) {
                textData.at(-1).push(String.fromCharCode(key));
            }

            if (
                (r.IsKeyDown(r.KEY_LEFT_SUPER) ||
                    r.IsKeyDown(r.KEY_RIGHT_SUPER)) &&
                r.IsKeyPressed(r.KEY_BACKSPACE)
            ) {
                textData.at(-1).pop();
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
        draw: function () {
            console.log(text.content);

            const content = textData
                .map((line) => line.reduce((acc, ch) => acc + ch, ""))
                .join("\n");

            r.DrawTextEx(
                text.font,
                content,
                { x: canvas.x + 10, y: canvas.y + 20 },
                text.fontSize,
                text.spacing,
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
        width: 500,
        height: 500,
    };

    const text = createText(canvas);
    return { canvas, text, window };
};

const update = (world) => {
    const { text, canvas, textData } = world;
    text.handleInput();
};

const draw = (world) => {
    const { text, font, canvas } = world;
    r.BeginDrawing();
    r.ClearBackground(r.GRAY);
    r.DrawRectangleRec(world.canvas, r.WHITE);
    text.draw();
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
