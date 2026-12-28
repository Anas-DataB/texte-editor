const r = require("raylib");
const { createText } = require("./text");
const { createCursor } = require("./cursor");
const { createCanvas } = require("./canvas");
const setup = () => {
    const window = {
        width: 1200,
        height: 900,
        fps: 60,
    };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(window.width, window.height, "Text editor");
    r.SetTargetFPS(window.fps);

    const canvas = createCanvas(window.width, window.height);
    const contentArea = canvas.getContentArea();
    const text = createText(contentArea);
    const cursor = createCursor(text, contentArea);
    return { text, canvas, cursor };
};

const update = (world) => {
    const { text, cursor } = world;
    cursor.handleInput();
    text.wrap(cursor);
    text.handleInput(cursor);
};

const draw = (world) => {
    const { text, cursor, canvas } = world;
    r.BeginDrawing();
    r.ClearBackground({ r: 34, g: 40, b: 58, a: 255 });
    // r.DrawRectangleRec(world.canvas, r.WHITE);
    canvas.draw();
    text.draw();
    cursor.draw();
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
