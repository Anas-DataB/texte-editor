const text = require("./text.js");

function loop(world) {
    while (text.running()) {
        text.draw(world);
        text.update(world);
    }
}

function main() {
    const world = text.setup();
    loop(world);
    text.teardown();
}

main();
