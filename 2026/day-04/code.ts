// Solution for day 4 of advent of code 2026

import { readInputLines, readInput } from "../system/aoc-helper";
import "../utils/array-helpers";
import { Puzzle } from "../model/puzzle";

const processInput = (day: number) => {
    const lines = readInputLines(day);
    return lines;
};

const getMinimalInstructions = (barcode: string) => {
    const letters = barcode.split("");

    //console.log(`Barcode: ${barcode}`);

    for (let len = 1; len < barcode.length; len++) {
        const sets:Record<number, Set<string>> = {};
        for (let index = 0; index < letters.length; index++) {
            const letter = letters[index];
            const remider = index % len;
            if (letter !== "?") {
                if (!sets[remider]) {
                    sets[remider] = new Set<string>();
                }
                sets[remider].add(letter);
                if (sets[remider].size > 1) {
                    //console.log(`Length ${len} is not correct`);
                    break;
                }
            }
        }

        // are there any sets with more than 1 letter? if so, continue to next length
        const moreThanOne = Object.keys(sets)
            .map(key => sets[key as unknown as number].size)
            .some(size => size > 1);

        if (moreThanOne) {
            //console.log(`Length ${len} is not correct`);
            continue;
        }

        //console.log(`Length ${len} is correct`);
        return len;
    }

    return barcode.length;
}

const partOne = (input: string[], debug: boolean) => {
    if (debug) {
        console.log("-------Debug-----");
    }
    const result = input.sum((barcode) => getMinimalInstructions(barcode));
    return result;
};

const partTwo = (input: string[], debug: boolean) => {
    if (debug) {
        console.log("-------Debug-----");
    }
    const theBarcode = input.join("");
    return getMinimalInstructions(theBarcode);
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
    day: 4,
    input: () => processInput(4),
    partOne,
    partTwo,
    resultOne: resultOne,
    resultTwo: resultTwo,
    showInput,
    test,
}