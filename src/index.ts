import { ERROR_MESSAGES } from "./assets/error-messages";

export function sayHello(name: string) {
    if (typeof name !== "string") {
        throw new Error(ERROR_MESSAGES.stringErr);
    }

    return `Hello ${name.toUpperCase()}`;
}


// console.log(sayHello({name: "susan"}));

// console.log("finished ...");
