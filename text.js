const r = require("raylib");
const { textWrapper } = require("./src/text-wrapper");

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
        width: 400,
        height: 600,
    };
    const text = "hello world";
    const font = r.LoadFont("./asset/JetBrainsMono-Regular.ttf");
    return { font, canvas, text, window };
};

const update = (world) => {
    const key = r.GetCharPressed();

    if (r.IsKeyPressed(r.KEY_BACKSPACE)) {
        console.log(true);
        world.text = world.text.slice(0, -1);
        return;
    }

    if (r.IsKeyDown(r.KEY_BACKSPACE)) {
    }

    if (key) {
        world.text += String.fromCharCode(key);
    }
    // console.log(textWrapper(world.font, 14, 1, world.text, world.canvas.width));
    world.text = textWrapper(world.font, 28, 1, world.text, world.canvas.width);
};

const draw = (world) => {
    const { text, font, canvas } = world;
    r.BeginDrawing();
    r.ClearBackground(r.GRAY);
    r.DrawRectangleRec(world.canvas, r.WHITE);
    r.DrawTextEx(
        font,
        text,
        { x: canvas.x + 10, y: canvas.y + 20 },
        28,
        1,
        r.BLACK,
    );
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
