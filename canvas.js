const r = require("raylib");
const createCanvas = function (width, height) {
    const padding = 10;

    const canvas = {
        x: width * 0.1,
        y: height * 0.1,
        width: width * 0.7,
        height: height * 0.8,
    };

    const color = { r: 25, g: 29, b: 43, a: 255 };

    return {
        get: function () {
            return { ...canvas };
        },
        getContentArea: function () {
            return {
                x: canvas.x + padding,
                y: canvas.y + padding,
                width: canvas.width - padding * 2,
                height: canvas.height - padding * 2,
            };
        },
        draw: function () {
            r.DrawRectangleRec(canvas, color);
        },
    };
};

module.exports = {
    createCanvas,
};
