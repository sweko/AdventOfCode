// Solution for day 10 of advent of code 2026

import { readInputLines, readInput } from "../system/aoc-helper";
import "../utils/array-helpers";
import { Puzzle } from "../model/puzzle";
import { printMatrix } from "../utils/matrix";

type Maze = string[][];

const processInput = (day: number) => {
    const lines = readInputLines(day);
    const result: Maze[] = [];
    let index = -1;
    let isNew = true;
    for (const line of lines) {
        if (line === "") {
            isNew = true;
            continue;
        }

        if (isNew) {
            // init a new maze
            index += 1;
            result.push([]);
            isNew = false;
        }

        // fill the row in the maze;
        const currentMaze = result[index];
        currentMaze.push(line.split(""));
    }
    return result;
};

const toKey = (row: number, col: number) => `${row}:${col}`;
const fromKey = (key: string) => key.split(":").map(Number) as unknown as [number, number];

const countInstructions = (maze: Maze): number => {

    const fill: number[][] = [];

    const queue: string[] = [];
    const targets: string[] = [];

    const getCellValue = (row: number, col: number, value: number) => {
        const current = fill[row][col];
        if (isNaN(current)) {
            return null;
        }
        if (current > value) {
            return value;
        }
        return null;
    }

    for (let rindex = 0; rindex < maze.length; rindex++) {
        const row = maze[rindex];
        fill.push([]);
        for (let cindex = 0; cindex < row.length; cindex++) {
            const element = row[cindex];
            if (element === "#") {
                fill[rindex].push(Number.NaN);
                continue;
            }
            if (element === ".") {
                fill[rindex].push(Number.POSITIVE_INFINITY);
                continue;
            }
            if (element === "S") {
                fill[rindex].push(Number.POSITIVE_INFINITY);
                targets.push(toKey(rindex, cindex));
                continue;
            }
            if (element === "@") {
                fill[rindex].push(0);
                queue.push(toKey(rindex, cindex));
                continue;
            }
        }
    }

    while (queue.length !== 0) {
        const [row, col] = fromKey(queue.pop()!);
        const value = fill[row][col] + 1;

        let newValue = getCellValue(row - 1, col, value);
        if (newValue) {
            fill[row - 1][col] = newValue;
            queue.push(toKey(row - 1, col));
        }

        newValue = getCellValue(row + 1, col, value);
        if (newValue) {
            fill[row + 1][col] = newValue;
            queue.push(toKey(row + 1, col));
        }

        newValue = getCellValue(row, col - 1, value);
        if (newValue) {
            fill[row][col - 1] = newValue;
            queue.push(toKey(row, col - 1));

        }

        newValue = getCellValue(row, col + 1, value);
        if (newValue) {
            fill[row][col + 1] = newValue;
            queue.push(toKey(row, col + 1));
        }

        // printMatrix(fill, c => {
        //     if (isNaN(c)) return "X";
        //     if (c === Number.POSITIVE_INFINITY) return "∞";
        //     return c.toString();
        // });
    }

    // printMatrix(fill, c => {
    //     if (isNaN(c)) return "X";
    //     if (c === Number.POSITIVE_INFINITY) return "∞";
    //     return c.toString();
    // });

    let total = 0;
    for (const key of targets) {
        const [row, col] = fromKey(key);
        total += fill[row][col];
    }

    //console.log(total);

    return total;
}

const partOne = (input: Maze[], debug: boolean) => {
    if (debug) {
        console.log("-------Debug-----");
    }

    const result = input.map(maze => countInstructions(maze)).reduce((acc, value) => acc * value, 1);

    return result;
};

const partTwo = (input: Maze[], debug: boolean) => {
    if (debug) {
        console.log("-------Debug-----");
    }
    return input.length;
};

const resultOne = (_: any, result: number) => {
    return `Result part one is ${result}`;
};

const resultTwo = (_: any, result: number) => {
    return `Result part two is ${result}`;
};

const showInput = (input: Maze[]) => {
    console.log(input);
};

const test = (_: Maze[]) => {
    console.log("----Test-----");
};

export const solution: Puzzle<Maze[], number> = {
    day: 10,
    input: () => processInput(10),
    partOne,
    partTwo,
    resultOne: resultOne,
    resultTwo: resultTwo,
    showInput,
    test,
}