// Solution for day 3 of advent of code 2026

import { readInputLines, readInput } from "../system/aoc-helper";
import "../utils/array-helpers";
import { Puzzle } from "../model/puzzle";

const processInput = (day: number) => {
    const lines = readInputLines(day);
    return lines.map(line => line.split(""));
};

type Position = {
    x: number;
    y: number;
};

const partOne = (input: string[][], debug: boolean) => {
    if (debug) {
        console.log("-------Debug-----");
    }
    const trees:Position[] = [];
    for (let y = 0; y < input.length; y++) {
        const row = input[y];
        for (let x = 0; x < row.length; x++) {
            const cell = row[x];
            if (cell === "#") {
                trees.push({x, y});
            }
        }
    }
    if (debug) {
        console.log(trees);
    }
    let count = 0;
    for (const topleft of trees) {
        for (const bottomright of trees) {
            if (topleft.x >= bottomright.x) {
                continue;
            }
            if (topleft.y >= bottomright.y) {
                continue;
            }
            const width = bottomright.x - topleft.x;
            const height = bottomright.y - topleft.y;
            if (width !== height) {
                continue;
            }
            if (input[topleft.y][bottomright.x] !== "#") {
                continue;
            }
            if (input[bottomright.y][topleft.x] !== "#") {
                continue;
            }
            if (debug) {
                console.log(`Found square: ${topleft.x},${topleft.y} to ${bottomright.x},${bottomright.y}`);
            }
            count += 1;
        }
    }
    return count;
};

const partTwo = (input: string[][], debug: boolean) => {
    if (debug) {
        console.log("-------Debug-----");
    }
    const trees:Position[] = [];
    for (let y = 0; y < input.length; y++) {
        const row = input[y];
        for (let x = 0; x < row.length; x++) {
            const cell = row[x];
            if (cell === "#") {
                trees.push({x, y});
            }
        }
    }
    if (debug) {
        console.log(trees);
    }
    let count = 0;
    for (const top of trees) {
        for (const right of trees) {
            if (top.x > right.x) {
                continue;
            }
            if (top.y >= right.y) {
                continue;
            }
            const away = right.y - top.y;
            const across = right.x - top.x;

            const left = {x: top.x - away, y: top.y + across};
            const bottom = {x: right.x - away, y: right.y + across};
            if ((!input[left.y]) || (input[left.y][left.x] !== "#")) {
                continue;
            }
            if ((!input[bottom.y]) || (input[bottom.y][bottom.x] !== "#")) {
                continue;
            }
            if (debug) {
                console.log(`Found square: ${top.x},${top.y} to ${right.x},${right.y}`);
                console.log(`  Away: ${away}, Across: ${across}`);
            }
            count += 1;
        }
    }
    return count;
};

const resultOne = (_: any, result: number) => {
    return `Result part one is ${result}`;
};

const resultTwo = (_: any, result: number) => {
    return `Result part two is ${result}`;
};

const showInput = (input: string[][]) => {
    console.log(input);
};

const test = (_: string[][]) => {
    console.log("----Test-----");
};

export const solution: Puzzle<string[][], number> = {
    day: 3,
    input: () => processInput(3),
    partOne,
    partTwo,
    resultOne: resultOne,
    resultTwo: resultTwo,
    showInput,
    test,
}