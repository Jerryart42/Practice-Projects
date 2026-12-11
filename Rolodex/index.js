import { appendFileSync } from "fs";
import { createInterface } from "readline";
import { promisify } from 'util';

//a person class
class Person 
{
    constructor(name = "", number = "", email = "")
    {
        this.name = name;
        this.number = number;
        this.email = email;
    }

    saveToCSV()
    {
        const content = `${this.name}, ${this.number}, ${this.email}\n`;
        try{
            appendFileSync("./contacts.csv", content);
            console.log(`${this.name} Saved!`);
        }
        catch(err)
        {
            console.error(err);
        }
    }
}

//call createInterface() with stdin & stdout to configure terminal based user input and output in this app
const readline = createInterface(
    {
        input: process.stdin,
        output: process.stdout
    }
);
// const readLineAsync = (message) => {
//     //enables async/wait usage, resolving with the user's input
//     new Promise((resolve) => readline.question(message, resolve));
// }
const readLineAsync = promisify(readline.question).bind(readline);

const StartApp = async () => 
{
    let shouldContinue = true;
    while(shouldContinue)
    {
        const name = await readLineAsync("Contact Name: ");
        const number = await readLineAsync("Contact Number: ");
        const email = await readLineAsync("Contact Email: ");

        const person = new Person(name, number, email);
        person.saveToCSV();

        const response = await readLineAsync("Continue? [y to continue]: ");
        shouldContinue = response.toLowerCase() === "y";
    }
    readline.close();
};

try 
{
    StartApp();
    // writeFileSync("./test.txt", answer);
}
catch(err)
{
    console.log(err);
}