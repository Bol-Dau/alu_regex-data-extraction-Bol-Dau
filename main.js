#!/usr/bin/node

// Module to read and write files
const fs = require(`fs`)

// Create a class to hundle all the logic
class DataExtractor {
    constructor() {
        this.regexParterns = {
            email: /\b[a-zA-Z0-9._%+-]+@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}\b/g, // This partern uses \b to prevent malicious emails that have extra content
            time: /\b((1[0-2]|0?[1-9]):[0-5][0-9]\s?([AaPp][Mm])|(?:[01]?[0-9]|2[0-3]):[0-5][0-9])\b/g, // This partern matches valid time formats
            creditCard: /\b((?:\d{4}[- ]?){4}|(\d{4}[- ]?)(\d{6}[- ]?)(\d{5}[- ]?))\b/g, // This partern matches credict card numbers like visa, mastercard, and American Experess with 15 digits
            hastaghs: /(?<=^|\s)(#[a-zA-Z][a-zA-Z0-9_]{0,139})/g // This partern limits the hastaghs to 140 characters and making sure # is followed by a letter
        };
    }

    // Create a function that will avoid unecessary exposure of sensitive data
    sensitiveData(value, type) {
        if (type === `email`) {
            const [user, domain] = value.split(`@`);
            return `${user[0]}***@${domain}`;
        }

        if (type === `creditCard`) {
            const refinedNumber = value.replace(/[- ]/g, ``);
            return `XXXX-XXXX-XXXX-${refinedNumber.slice(-4)}`
        }

        return value;
    }

    // Create a function that will extract the chosen data types from the raw data
    extract(text) {
        // Create a variable that will contain different lists where the extracted data will be stored
        const results = {
            email: [],
            time: [],
            creditCards: [],
            hastaghs: []
        };

        // Extract the data from the raw data, keep it safe if sensitive, and then store it in the list
        results.email = (text.match(this.regexParterns.email) || []).map(e => this.sensitiveData(e, 'email'));
        results.time = text.match(this.regexParterns.time) || [];
        results.creditCards = (text.match(this.regexParterns.creditCard) || []).map(cc => this.sensitiveData(cc, 'creditCard'));
        results.hastaghs = text.match(this.regexParterns.hastaghs) || [];

        return results;
    }
}


// Reading files that have the raw data
try{
    const rawData = fs.readFileSync(`./inputs/sample_input.txt`, `utf8`);

    // Creating an object that will extract the desired data types from the raw data
    const dataProcessor = new DataExtractor();
    const extractedData = dataProcessor.extract(rawData);

    // Save the output in a seperate file in the output directory
    const jsonOutput = JSON.stringify(extractedData, null, 2);
    fs.writeFileSync('./outputs/sample_output.json', jsonOutput);

    console.log(`Data extracted and saved to outputs/sample_output.json Successfully`);
} catch (err) {
    console.error(`Error in handling files:`, err.message);
}

