// Solution for day 1 of advent of code 2026

import { readInputLines, readInput } from "../system/aoc-helper";
import "../utils/array-helpers";
import { Puzzle } from "../model/puzzle";

const processInput = (day: number) => {
    const lines = readInputLines(day);
    return lines.map((x:string) => parseInt(x.trim()));
};

const partOne = (input: number[], debug: boolean) => {
    if (debug) {
        console.log("-------Debug-----");
    }
    const frequencies = new Map<number, number>();
    for (const number of input) {
        frequencies.set(number, (frequencies.get(number) ?? 0) + 1);
    }
    const sortedFreqs = [...frequencies].sort((a, b) => b[1] - a[1]);
    console.log("Frequencies sorted by count:", sortedFreqs);

    const [first, second, third] = sortedFreqs;

    const result = first[0] * second[0] * third[0];

    return result;
};

const partTwo = (input: number[], debug: boolean) => {
    if (debug) {
        console.log("-------Debug-----");
    }
    const frequencies = new Map<number, number>();
    for (const number of input) {
        frequencies.set(number, (frequencies.get(number) ?? 0) + 1);
    }
    const sortedFreqs = [...frequencies].sort((a, b) => a[1] - b[1]);
    console.log("Frequencies sorted by count:", sortedFreqs);

    const [first, second, third] = sortedFreqs;

    const result = first[0] * second[0] * third[0];

    return result;
};

const resultOne = (_: any, result: number) => {
    return `Result part one is ${result}`;
};

const resultTwo = (_: any, result: number) => {
    return `Result part two is ${result}`;
};

const showInput = (input: number[]) => {
    console.log(input);
};

const test = (_: number[]) => {
    console.log("----Test-----");
};

export const solution: Puzzle<number[], number> = {
    day: 1,
    input: () => processInput(1),
    partOne,
    partTwo,
    resultOne: resultOne,
    resultTwo: resultTwo,
    showInput,
    test,
}