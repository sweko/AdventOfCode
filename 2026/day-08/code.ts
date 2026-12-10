// Solution for day 8 of advent of code 2026

import { readInputLines, readInput } from "../system/aoc-helper";
import "../utils/array-helpers";
import { Puzzle } from "../model/puzzle";

type Input = {
    seed: string,
    start: number,
    length: number
}

const processInput = (day: number) => {
    const lines = readInputLines(day);
    const seed = lines[0].split(" ")[1];
    const start = parseInt(lines[1].split(" ")[2], 10);
    const length = parseInt(lines[2].split(" ")[2], 10);
    return { seed, start, length};
};

const partOne = ({seed, start, length}: Input, debug: boolean) => {
    if (debug) {
        console.log("-------Debug-----");
    }
    let word = seed;
    let step = 1;

    while (word.length < start + length) {
        const startIndex = step-1;
        const slice = word.slice(startIndex, startIndex+step);
        const reversed = slice.split("").reverse().join("");
        word += reversed;
        step += 1;
    }

    const result = word.slice(start-1, start+length-1);

    return result;
};

const partTwo = ({seed, start, length}: Input, debug: boolean) => {
    if (debug) {
        console.log("-------Debug-----");
    }

    const realStart = 100_000_000_000_000 + start;
    let word = seed;
    let step = 1;

    while (word.length < realStart + length) {
        const startIndex = step-1;
        const slice = word.slice(startIndex, startIndex+step);
        const reversed = slice.split("").reverse().join("");
        word += reversed;
        step += 1;
        console.log(`At step ${step}, word has ${word.length} characters`);
    }

    const result = word.slice(realStart-1, realStart+length-1);

    return result;
};

const resultOne = (_: any, result: string) => {
    return `Result part one is ${result}`;
};

const resultTwo = (_: any, result: string) => {
    return `Result part two is ${result}`;
};

const showInput = (input: Input) => {
    console.log(input);
};

const test = (_: Input) => {
    console.log("----Test-----");
};

export const solution: Puzzle<Input, string> = {
    day: 8,
    input: () => processInput(8),
    partOne,
    partTwo,
    resultOne: resultOne,
    resultTwo: resultTwo,
    showInput,
    test,
}