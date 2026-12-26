import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { extname } from "node:path";

export function readFile(filePath: string): string {
    if (!existsSync(filePath)) {
        throw new Error(`No file exists at path: ${filePath}`);
    }

    return readFileSync(filePath, "utf8");
}

export function writeFile(filePath: string, data: unknown): void {
    if (extname(filePath).toLowerCase() === ".json") {
        const serializedData = JSON.stringify(data, null, 2);
        if (serializedData === undefined) {
            throw new TypeError(`Unable to serialize data for JSON file: ${filePath}`);
        }

        writeFileSync(filePath, serializedData, "utf8");
        return;
    }

    if (typeof data !== "string") {
        throw new TypeError(`Data for non-JSON files must be a string: ${filePath}`);
    }

    writeFileSync(filePath, data, "utf8");
}

export default { readFile, writeFile };