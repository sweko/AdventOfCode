// Solution for day 2 of advent of code 2026

import { readInputLines, readInput } from "../system/aoc-helper";
import "../utils/array-helpers";
import { Puzzle } from "../model/puzzle";

const processInput = (day: number) => {
    const line = readInput(day);
    return line.split("") as string[];
};

const partOne = (input: string[], debug: boolean) => {
    if (debug) {
        console.log("-------Debug-----");
    }
    const map : Record<string, Record<string, number>> = {
        r: { r: 6, o: 1, y: 2, g: 3, b: 4, v:5 },
        o: { r: 5, o: 6, y: 1, g: 2, b: 3, v:4 },
        y: { r: 4, o: 5, y: 6, g: 1, b: 2, v:3 },
        g: { r: 3, o: 4, y: 5, g: 6, b: 1, v:2 },
        b: { r: 2, o: 3, y: 4, g: 5, b: 6, v:1 },
        v: { r: 1, o: 2, y: 3, g: 4, b: 5, v:6 },
    };
    let score = 0;
    let current = "r";
    for (let i = 0; i < input.length; i++) {
        const next = input[i];
        score += map[current][next];
        current = next;
    }
    return score;
};

const partTwo = (input: string[], debug: boolean) => {
    if (debug) {
        console.log("-------Debug-----");
    }
    const frequencyMap: Record<string, number> = {};
    for (const char of input) {
        frequencyMap[char] = (frequencyMap[char] || 0) + 1;
    }
    if (debug) {
        console.log("Frequency Map:", frequencyMap);
    }

    const rewritten: string[] = [];
    const colors = ['r', 'v', 'b', 'g', 'y', 'o'];
    for (const color of colors) {
        if (frequencyMap[color]) {
            rewritten.push(...color.repeat(frequencyMap[color]).split(""));
        }
    }

    // Now rerun part one with the new program
    const map : Record<string, Record<string, number>> = {
        r: { r: 6, o: 1, y: 2, g: 3, b: 4, v:5 },
        o: { r: 5, o: 6, y: 1, g: 2, b: 3, v:4 },
        y: { r: 4, o: 5, y: 6, g: 1, b: 2, v:3 },
        g: { r: 3, o: 4, y: 5, g: 6, b: 1, v:2 },
        b: { r: 2, o: 3, y: 4, g: 5, b: 6, v:1 },
        v: { r: 1, o: 2, y: 3, g: 4, b: 5, v:6 },
    };
    let score = 0;
    let current = "r";
    for (let i = 0; i < rewritten.length; i++) {
        const next = rewritten[i];
        score += map[current][next];
        current = next;
    }
    return score;
};

const resultOne = (_: any, result: number) => {
    return `Result part one is ${result}`;
};

const resultTwo = (_: any, result: number) => {
    return `Result part two is ${result}`;
};

const showInput = (input: string[]) => {
    console.log(input);
};

const test = (_: string[]) => {
    console.log("----Test-----");
};

export const solution: Puzzle<string[], number> = {
    day: 2,
    input: () => processInput(2),
    partOne,
    partTwo,
    resultOne: resultOne,
    resultTwo: resultTwo,
    showInput,
    test,
}