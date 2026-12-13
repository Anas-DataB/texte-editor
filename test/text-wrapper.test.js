const assert = require("assert");
const r = require("raylib");
const { describe, it } = require("node:test");
const { textWrapper } = require("../src/text-wrapper");

describe("textWrapper", () => {
    const font = r.LoadFont("../asset/JetBrainsMono-Regular.ttf");

    it("should return the original text when it fits within the width", () => {
        const actual = textWrapper(font, 14, 3, "hello world", 100);
        const expected = "hello world";
        assert.strictEqual(actual, expected);
    });

    it("should wrap text into a new line when it exceeds the width", () => {
        const actual = textWrapper(font, 14, 3, "hello world", 50);
        const expected = "hello\nworld";
        assert.strictEqual(actual, expected);
    });

    it("should wrap text into multiple lines when necessary", () => {
        const actual = textWrapper(
            font,
            14,
            3,
            "hello world from javascript",
            60,
        );
        const expected = "hello\nworld\nfrom\njavascript";
        assert.strictEqual(actual, expected);
    });

    it("should preserve the original text when it contains a single word that fits", () => {
        const actual = textWrapper(font, 14, 3, "javascript", 100);
        const expected = "javascript";
        assert.strictEqual(actual, expected);
    });

    it("should handle text containing multiple spaces between words", () => {
        const actual = textWrapper(font, 14, 3, "hello   world", 100);
        const expected = "hello   world";
        assert.strictEqual(actual, expected);
    });

    it("should handle an empty string", () => {
        const actual = textWrapper(font, 14, 3, "", 100);
        const expected = "";
        assert.strictEqual(actual, expected);
    });
});
