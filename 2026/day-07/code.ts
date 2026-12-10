// Solution for day 7 of advent of code 2026

import { readInputLines, readInput } from "../system/aoc-helper";
import "../utils/array-helpers";
import { Puzzle } from "../model/puzzle";

type AtRule = {
    name: string;
    x: number;
    y: number;
}

type DiffRule = {
    name: string;
    dx: number;
    dy: number;
    from: string;
}

type TweenRule = {
    name: string;
    first: string;
    second: string;
}

type Rule = AtRule | DiffRule | TweenRule;

function isAtRule(rule: Rule): rule is AtRule  {
    return "x" in rule;
}

function isDiffRule(rule: Rule):rule is DiffRule {
    return "dx" in rule;
} 

function isTweenRule(rule: Rule):rule is TweenRule {
    return "first" in rule;
}

const processInput = (day: number) => {
    const lines = readInputLines(day);
    const atRegex = /(\w+) is at (\d+),(\d+)/
    const diffRegex = /(\w+) is ((?:\+|-)\d+),((?:\+|-)\d+) from (\w+)/;
    const tweenRegex = /(\w+) is between (\w+) and (\w+)/
    const rules: Rule[] = lines.map(line => {
        const atMatch = line.match(atRegex);
        if (atMatch) {
            return {
                name: atMatch[1],
                x: parseInt(atMatch[2], 10),
                y: parseInt(atMatch[3], 10)
            } as AtRule
        }
        const diffMatch = line.match(diffRegex);
        if (diffMatch) {
            return {
                name: diffMatch[1],
                dx: parseInt(diffMatch[2], 10),
                dy: parseInt(diffMatch[3], 10),
                from: diffMatch[4]
            } as DiffRule;
        }
        const tweenMatch = line.match(tweenRegex);
        if (tweenMatch) {
            return {
                name: tweenMatch[1],
                first: tweenMatch[2],
                second: tweenMatch[3]
            } as TweenRule;
        }
        throw new Error (`${line} did not match any regexes`)
    })

    return rules;
};

const partOne = (input: Rule[], debug: boolean) => {
    if (debug) {
        console.log("-------Debug-----");
    }
    const rules:Record<string, Rule> = {};
    for (const rule of input) {
        rules[rule.name] = rule;
    }

    const shovel = "SHOVEL";

    // Runs under the assumption that there is a single rule for any point
    while (!isAtRule(rules[shovel])) {
        for (const key in rules) {
            if (!Object.hasOwn(rules, key)) continue;

            const rule = rules[key];
            if (isAtRule(rule)) {
                continue;
            }
            if (isDiffRule(rule)) {
                const diffRule = rules[rule.from];
                if (!diffRule) {
                    delete rules[key];
                    continue;
                }
                if (!isAtRule(diffRule)) {
                    continue;
                }
                const updatedRule = {
                    name: key,
                    x: diffRule.x + rule.dx,
                    y: diffRule.y + rule.dy
                } as AtRule;
                rules[key] = updatedRule;
                continue;
            }

            if (isTweenRule(rule)) {
                const frule = rules[rule.first];
                const srule = rules[rule.second];
                if (!frule || !srule) {
                    delete rules[key];
                    continue;
                }
                if (isAtRule(frule) && isAtRule(srule)) {
                    const updatedRule = {
                        name: key,
                        x: (frule.x + srule.x) / 2,
                        y: (frule.y + srule.y) / 2
                    } as AtRule
                    rules[key] = updatedRule;
                }
                continue;
            }
            throw new Error("Unknown rule ");
        }
    }

    return `${rules[shovel].x},${rules[shovel].y}`;
};

const partTwo = (input: Rule[], debug: boolean) => {
    if (debug) {
        console.log("-------Debug-----");
    }



    input.sort((f, s) => f.name.localeCompare(s.name));
    return "";

    //console.log(input);

    // const rules:Record<string, Rule> = {};
    // let nonatCount = 0;
    // for (const rule of input) {
    //     rules[rule.name] = rule;
    //     if (!isAtRule(rule)) {
    //         nonatCount += 1;
    //     }
    // }

    // console.log(`TOTAL ${Object.keys(rules).length}`);
    // return "";

    // const x = "X";
    // console.log(`There are ${nonatCount} not-at-rule rules`);

    // while (!isAtRule(rules[x])) {
    //     console.log("still no x :(")
    //     for (const key in rules) {
    //         if (!Object.hasOwn(rules, key)) continue;

    //         const rule = rules[key];
    //         if (isAtRule(rule)) {
    //             continue;
    //         }
    //         if (isDiffRule(rule)) {
    //             const diffRule = rules[rule.from];
    //             if (!diffRule) {
    //                 console.log(`Deleting rule for key ${key}`);
    //                 delete rules[key];
    //                 continue;
    //             }
    //             if (!isAtRule(diffRule)) {
    //                 continue;
    //             }
    //             const updatedRule = {
    //                 name: key,
    //                 x: diffRule.x + rule.dx,
    //                 y: diffRule.y + rule.dy
    //             } as AtRule;
    //             rules[key] = updatedRule;
    //             nonatCount -= 1;
    //             continue;
    //         }

    //         if (isTweenRule(rule)) {
    //             const frule = rules[rule.first];
    //             const srule = rules[rule.second];
    //             if (!frule || !srule) {
    //                 console.log(`Deleting rule for key ${key}`);
    //                 delete rules[key];
    //                 continue;
    //             }
    //             if (isAtRule(frule) && isAtRule(srule)) {
    //                 const updatedRule = {
    //                     name: key,
    //                     x: (frule.x + srule.x) / 2,
    //                     y: (frule.y + srule.y) / 2
    //                 } as AtRule
    //                 rules[key] = updatedRule;
    //                 nonatCount -= 1;
    //             }
    //             continue;
    //         }

    //         throw new Error("Unknown rule ");

    //     }
    //     console.log(`There are ${nonatCount} not-at-rule rules`);
    // }

    // console.log(rules);

    // return `${rules[x].x},${rules[x].y}`;
};

const resultOne = (_: any, result: string) => {
    return `Result part one is ${result}`;
};

const resultTwo = (_: any, result: string) => {
    return `Result part two is ${result}`;
};

const showInput = (input: Rule[]) => {
    console.log(input);
};

const test = (_: Rule[]) => {
    console.log("----Test-----");
};

export const solution: Puzzle<Rule[], string> = {
    day: 7,
    input: () => processInput(7),
    partOne,
    partTwo,
    resultOne: resultOne,
    resultTwo: resultTwo,
    showInput,
    test,
}