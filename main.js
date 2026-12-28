const editor = require("./editor.js");

function loop(world) {
    while (editor.running()) {
        editor.draw(world);
        editor.update(world);
    }
}

function main() {
    const world = editor.setup();
    loop(world);
    editor.teardown();
}

main();
