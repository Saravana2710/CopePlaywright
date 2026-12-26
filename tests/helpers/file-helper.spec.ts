import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test } from "@playwright/test";
import fileHelper, { readFile, writeFile } from "./file-helper";

test.describe("file helper", () => {
    let testDirectory: string;

    test.beforeEach(() => {
        testDirectory = mkdtempSync(join(tmpdir(), "copeplaywright-file-helper-"));
    });

    test.afterEach(() => {
        rmSync(testDirectory, { recursive: true, force: true });
    });

    test("reads and writes text files through the default export", () => {
        const filePath = join(testDirectory, "message.txt");

        fileHelper.writeFile(filePath, "hello");

        expect(fileHelper.readFile(filePath)).toBe("hello");
    });

    test("serializes data written to JSON files", () => {
        const filePath = join(testDirectory, "data.json");
        const data = { greeting: "hello" };

        writeFile(filePath, data);

        expect(JSON.parse(readFileSync(filePath, "utf8"))).toEqual(data);
    });

    test("reports missing files", () => {
        const filePath = join(testDirectory, "missing.txt");

        expect(() => readFile(filePath)).toThrow(`No file exists at path: ${filePath}`);
    });

    test("rejects non-string data for non-JSON files", () => {
        const filePath = join(testDirectory, "data.txt");

        expect(() => writeFile(filePath, { greeting: "hello" })).toThrow(TypeError);
    });
});
