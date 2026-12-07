// Solution for day 6 of advent of code 2026

import { readInputLines, readInput } from "../system/aoc-helper";
import "../utils/array-helpers";
import { Puzzle } from "../model/puzzle";

type InputType = {
    source: number;
    targets: number[];
};

// type Light = {
//     id: number,
//     connections: number[]
// };

const processInput = (day: number) => {
    const lines = readInputLines(day);
    const lineRegex = /(\d+)-(\d+(?:,\d+)*)/;
    const result: InputType[] = lines.map(line => {
        const match = line.match(lineRegex);
        if (!match) {
            throw new Error(`Line ${line} does not match regex ${lineRegex}`);
        }
        const source = Number(match[1]);
        const targets = match[2].split(",").map(Number);
        return { source, targets };
    });
    return result;
};

const partOne = (input: InputType[], debug: boolean) => {
    if (debug) {
        console.log("-------Debug-----");
    }

    const lights: Record<number, number[]> = {};

    for (const {source, targets} of input) {
        if (!lights[source]) {
            lights[source] = [];
        }
        for (const target of targets) {
            if (!lights[target]) {
                lights[target] = [];
            }
            lights[source].push(target);
            lights[target].push(source);
        }
    }

    // find the top-left corner
    const topLeft = Number(Object.keys(lights).find(key => lights[key as unknown as number].length == 2));

    const size = Math.sqrt(Object.keys(lights).length);

    const matrix: number[][] = Array(size).fill(0).map(_ => Array(size).fill(0));

    matrix[0][0] = topLeft;

    matrix[0][1] = lights[topLeft][0];
    matrix[1][0] = lights[topLeft][1];

    const midPoint = Math.floor(size / 2);
    lights[topLeft] = [];
    lights[matrix[0][1]] = lights[matrix[0][1]].filter(item => item !== topLeft);
    lights[matrix[1][0]] = lights[matrix[1][0]].filter(item => item !== topLeft);


    while (matrix[midPoint][midPoint] === 0) {
        // Situation 1: We have a matrix cell that has two filled neighbours
        for (let rindex = 0; rindex < matrix.length; rindex++) {
            const row = matrix[rindex];
            for (let cindex = 0; cindex < row.length; cindex++) {
                const element = row[cindex];
                if (element !== 0) {
                    continue;
                }
                if ((matrix[rindex-1]) && (matrix[rindex-1][cindex] !== 0) && matrix[rindex][cindex-1]) {
                    // find the common connection
                    const top = matrix[rindex-1][cindex];
                    const left = matrix[rindex][cindex-1];
                    const common = lights[top].find(l => lights[left].includes(l));
                    if (!common) {
                        throw new Error("No common light");
                    }

                    matrix[rindex][cindex] = common;
                    lights[common] = lights[common].filter(l => l !== top && l !== left);
                    lights[top] = lights[top].filter(l => l !== common);
                    lights[left] = lights[left].filter(l => l !== common);
                }
            }
        }
        // Situation 2: We have a light with a single connection
        for (const key in lights) {
            if (!Object.hasOwn(lights, key)) continue;
            const connections = lights[key];
            if (connections.length === 1) {
                const single = Number(key);
                const cnn = lights[key][0];
                for (let rindex = 0; rindex < matrix.length; rindex++) {
                    const row = matrix[rindex];
                    for (let cindex = 0; cindex < row.length; cindex++) {
                        if (row[cindex] !== single) {
                            continue;
                        }

                        // found it
                        if (matrix[rindex+1] && matrix[rindex+1][cindex] === 0) {
                            matrix[rindex+1][cindex] = cnn;
                            lights[key] = [];
                            lights[cnn] = lights[cnn].filter(l => l !== single);
                            continue;
                        }

                        if (matrix[rindex][cindex+1] === 0) {
                            matrix[rindex][cindex+1] = cnn;
                            lights[key] = [];
                            lights[cnn] = lights[cnn].filter(l => l !== single);
                        }
                    }
                }
            }
        }
    }

    return matrix[midPoint][midPoint];
};

const partTwo = (input: InputType[], debug: boolean) => {
    if (debug) {
        console.log("-------Debug-----");
    }

    const lights: Record<number, number[]> = {};

    for (const {source, targets} of input) {
        if (!lights[source]) {
            lights[source] = [];
        }
        for (const target of targets) {
            if (!lights[target]) {
                lights[target] = [];
            }
            lights[source].push(target);
            lights[target].push(source);
        }
    }

    // find the top-left corner
    const topLeft = Number(Object.keys(lights).find(key => lights[key as unknown as number].length == 2));

    const size = Math.sqrt(Object.keys(lights).length);
    let count = Object.keys(lights).length;

    const matrix: number[][] = Array(size).fill(0).map(_ => Array(size).fill(0));

    matrix[0][0] = topLeft;

    matrix[0][1] = lights[topLeft][0];
    matrix[1][0] = lights[topLeft][1];
    count -= 3;

    lights[topLeft] = [];
    lights[matrix[0][1]] = lights[matrix[0][1]].filter(item => item !== topLeft);
    lights[matrix[1][0]] = lights[matrix[1][0]].filter(item => item !== topLeft);


    while (count !== 0) {
        if (count === 1480) {
            console.log(matrix);
            break;
        }

        // Situation 1: We have a matrix cell that has two filled neighbours
        for (let rindex = 0; rindex < matrix.length; rindex++) {
            const row = matrix[rindex];
            for (let cindex = 0; cindex < row.length; cindex++) {
                const element = row[cindex];
                if (element !== 0) {
                    continue;
                }
                if ((matrix[rindex-1]) && (matrix[rindex-1][cindex] !== 0) && matrix[rindex][cindex-1]) {
                    // find the common connection
                    const top = matrix[rindex-1][cindex];
                    const left = matrix[rindex][cindex-1];
                    const common = lights[top].find(l => lights[left].includes(l));
                    if (!common) {
                        throw new Error("No common light");
                    }

                    matrix[rindex][cindex] = common;
                    count -= 1;
                    console.log(count);
                    lights[common] = lights[common].filter(l => l !== top && l !== left);
                    lights[top] = lights[top].filter(l => l !== common);
                    lights[left] = lights[left].filter(l => l !== common);
                }
            }
        }
        // Situation 2: We have a light with a single connection
        for (const key in lights) {
            if (!Object.hasOwn(lights, key)) continue;
            const connections = lights[key];
            if (connections.length === 1) {
                const single = Number(key);
                const cnn = lights[key][0];
                for (let rindex = 0; rindex < matrix.length; rindex++) {
                    const row = matrix[rindex];
                    for (let cindex = 0; cindex < row.length; cindex++) {
                        if (row[cindex] !== single) {
                            continue;
                        }

                        // found it
                        if (matrix[rindex+1] && matrix[rindex+1][cindex] === 0) {
                            matrix[rindex+1][cindex] = cnn;
                            count -= 1;
                            console.log(count);
                            lights[key] = [];
                            lights[cnn] = lights[cnn].filter(l => l !== single);
                            continue;
                        }

                        if (matrix[rindex][cindex+1] === 0) {
                            matrix[rindex][cindex+1] = cnn;
                            count -= 1;
                            console.log(count);
                            lights[key] = [];
                            lights[cnn] = lights[cnn].filter(l => l !== single);
                        }
                    }
                }
            }
        }
    }

    console.log(matrix);

    return -1;
};

const resultOne = (_: any, result: number) => {
    return `Result part one is ${result}`;
};

const resultTwo = (_: any, result: number) => {
    return `Result part two is ${result}`;
};

const showInput = (input: InputType[]) => {
    console.log(input);
};

const test = (_: InputType[]) => {
    console.log("----Test-----");
};

export const solution: Puzzle<InputType[], number> = {
    day: 6,
    input: () => processInput(6),
    partOne,
    partTwo,
    resultOne: resultOne,
    resultTwo: resultTwo,
    showInput,
    test,
}