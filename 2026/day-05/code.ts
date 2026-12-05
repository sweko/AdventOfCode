// Solution for day 5 of advent of code 2026

import { readInputLines, readInput } from "../system/aoc-helper";
import "../utils/array-helpers";
import { Puzzle } from "../model/puzzle";

type DigitButton = {
    type: "digit";
    value: number;
};

type MultiplyButton = {
    type: "multiply";
    value: number;
};

type DivideButton = {
    type: "divide";
    value: number;
};

type ReplaceButton = {
    type: "replace";
    from: number;
    to: number;
};

type OctalButton = {
    type: "octal";
};

type BackspaceButton = {
    type: "backspace";
};

type Button = DigitButton | MultiplyButton | DivideButton | ReplaceButton | OctalButton | BackspaceButton;

const processInput = (day: number) => {
    const line = readInput(day);
    const buttons = line.split(" ").map((buttonStr) => {
        if (buttonStr.startsWith("[")) {
            buttonStr = buttonStr.slice(1, -1); // Remove the brackets
        }

        if (buttonStr === "oct") {
            return { type: "octal" } as OctalButton;
        }

        if (buttonStr === "bksp") {
            return { type: "backspace" } as BackspaceButton;
        }

        if (buttonStr.includes("->")) {
            const [from, to] = buttonStr.split("->").map(Number);
            return { type: "replace", from, to } as ReplaceButton;
        }

        if (buttonStr.startsWith("*")) {
            const value = parseInt(buttonStr.slice(1), 10);
            return { type: "multiply", value } as MultiplyButton;
        }

        if (buttonStr.startsWith("/")) {
            const value = parseInt(buttonStr.slice(1), 10);
            return { type: "divide", value } as DivideButton;
        }

        const value = parseInt(buttonStr, 10);
        return { type: "digit", value } as DigitButton;
    });
    return buttons;
};

class Microwave {

    private static transform(currentValue: number, button: Button, limit: number): number {
        const getActualValue = () => {
            switch (button.type) {
                case "digit":
                    return currentValue * 10 + button.value;
                case "multiply":
                    return currentValue * button.value;
                case "divide":
                    return Math.floor(currentValue / button.value);
                case "replace":
                    const currentStr = currentValue.toString();
                    const fromStr = button.from.toString();
                    const toStr = button.to.toString();
                    const replacedStr = currentStr.split(fromStr).join(toStr);
                    return parseInt(replacedStr, 10);
                case "octal":
                    return parseInt(currentValue.toString(8), 10);
                case "backspace":
                    return Math.floor(currentValue / 10);
                default:
                    // This should never happen if all button types are handled
                    const unhandled: never = button;
                    throw new Error(`Unknown button: ${JSON.stringify(unhandled)}`);
            }
        };

        const newValue = getActualValue();
        return newValue >= limit ? currentValue : newValue;
    }

    #currentValue: number = 0;

    public get currentValue() {
        return this.#currentValue;
    }

    constructor(private buttons: Button[], private limit: number = 10000) {}

    reset() {
        this.#currentValue = 0;
    }

    setValue(value: number) {
        this.#currentValue = value;
    }

    pressButton(buttonIndex: number) {
        const button = this.buttons[buttonIndex];
        this.#currentValue = Microwave.transform(this.currentValue, button, this.limit);
    }
}

const partOne = (input: Button[], debug: boolean) => {
    if (debug) {
        console.log("-------Debug-----");
    }

    const microwave = new Microwave(input);

    const reachableValues = new Set<number>();

    for (let i = 0; i < input.length; i++) {
        microwave.reset();
        microwave.pressButton(i);
        //console.log(`Pressing button ${i} results in value: ${microwave.currentValue}`);
        reachableValues.add(microwave.currentValue);
    }

    for (let i = 0; i < input.length; i++) {
        for (let j = 0; j < input.length; j++) {
            microwave.reset();
            microwave.pressButton(i);
            microwave.pressButton(j);
            //console.log(`Pressing buttons ${i} and ${j} results in value: ${microwave.currentValue}`);
            reachableValues.add(microwave.currentValue);
        }
    }

    for (let i = 0; i < input.length; i++) {
        for (let j = 0; j < input.length; j++) {
            for (let k = 0; k < input.length; k++) {
                microwave.reset();
                microwave.pressButton(i);
                microwave.pressButton(j);
                microwave.pressButton(k);
                //console.log(`Pressing buttons ${i} and ${j} and ${k} results in value: ${microwave.currentValue}`);
                reachableValues.add(microwave.currentValue);
            }
        }
    }

    if (debug) {
        console.log("Reachable values:", Array.from(reachableValues).sort((a, b) => a - b));
    }

    return Array.from(reachableValues).sum();
};

const partTwo = (input: Button[], debug: boolean) => {
    if (debug) {
        console.log("-------Debug-----");
    }

    const queue: number[] = [0];
    const reachedValues = new Set<number>(queue);

    const microwave = new Microwave(input);

    while (queue.length > 0) {
        const currentValue = queue.shift()!;

        for (let i = 0; i < input.length; i++) {
            microwave.setValue(currentValue);
            microwave.pressButton(i);
            const newValue = microwave.currentValue;

            if (!reachedValues.has(newValue)) {
                queue.push(newValue);
            }
            reachedValues.add(newValue);
        }
    }

    if (debug) {
        console.log("Reached values:", Array.from(reachedValues).sort((a, b) => a - b));
    }

    return Array.from(reachedValues).sum();
};

const resultOne = (_: any, result: number) => {
    return `Result part one is ${result}`;
};

const resultTwo = (_: any, result: number) => {
    return `Result part two is ${result}`;
};

const showInput = (input: Button[]) => {
    console.log(input);
};

const test = (_: Button[]) => {
    console.log("----Test-----");
};

export const solution: Puzzle<Button[], number> = {
    day: 5,
    input: () => processInput(5),
    partOne,
    partTwo,
    resultOne: resultOne,
    resultTwo: resultTwo,
    showInput,
    test,
}