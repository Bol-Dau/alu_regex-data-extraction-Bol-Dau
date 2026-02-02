# Data Extraction and Secure Validation Project

This project is a JavaScript-based tool designed to identify and extract specific types of information from large blocks of unorganized text. It uses a programming technique called a Class to organize the logic and Regular Expressions (Regex) to recognize data patterns.

---

## Functions and Features

The program is built around the `DataExtractor` class which performs three main tasks:

### 1. Data Identification

The program uses specific patterns to find four types of data in a text document:

* **Email Addresses**: Identifies standard email formats while ignoring invalid ones that contain errors like double periods.
* **Time**: Recognizes both 12-hour (AM/PM) and 24-hour clock formats.
* **Credit Card Numbers**: Detects 16-digit numbers (like Visa/Mastercard) and 15-digit numbers (like American Express).
* **Hashtags**: Extracts words that begin with the `#` symbol followed by letters or numbers.

### 2. Secure Data Masking

To follow security best practices, the program includes a `sensitiveData` function. This function modifies private information so it is not fully visible in the output:

* **Emails**: Only the first letter and the domain are shown (e.g., `u***@domain.com`).
* **Credit Cards**: All numbers are replaced with an `X`, except for the final four digits (e.g., `XXXX-XXXX-XXXX-1234`).

### 3. Error Prevention

The extraction logic uses a safety check `(text.match(...) || [])`. This ensures that if the program does not find a specific piece of data, it returns an empty list instead of causing the program to stop working or crash.

---

## Technical Patterns

The code uses specific Regex symbols to ensure accuracy:

* **\b**: This is a word boundary. it prevents the program from picking up a partial number or email hidden inside a different word.
* **(?: ... )**: This is a non-capturing group. It allows the program to group parts of a pattern together for logic without wasting computer memory.
* **g flag**: This tells the program to find every single match in the text, not just the first one it sees.

---

## Input and Output

* **Input**: The program accepts raw text strings that simulate real-world data from an API.
* **Output**: The results are presented in JSON format. This format is structured and easy for other computer systems or humans to read.

---

## Security Awareness

This program is designed to ignore "adversarial" or harmful inputs. For example, if a user tries to hide a website script inside a hashtag or an email, the patterns are written strictly enough to ignore the broken format, ensuring that only clean and valid data is processed.

## How to Run the Program
You can run this program using `Node.js` to extract and validate data from text files. Follow the instructions below based on your needs.

## Running with the Default Sample File
The program is pre-configured to process a default sample file.

1. Ensure your raw text is saved in a file located at `./inputs/sample_input.txt`.

2. Open your terminal or command prompt in the project folder.

3. Run the following command: `node main.js`

4. The program will read the text, extract the data, and save the results into a new file located at `./outputs/sample_output.json.`

## Processing Your Own Content
If you have specific text you want to analyze without changing file settings:

1. Open the existing file at `./inputs/sample_input.txt`.

2. Delete the current text and paste your own content into the file.

3. Save the file.

4. Run the command node `main.js again`.

5. The updated results will be saved in `./outputs/sample_output.json`.

## Using Custom File Names or Locations
If you prefer to use a completely different file or a different folder for your results, you can modify the source code:

1. Open `main.js` in a text editor.

2. To change the input file: Go to line 55 and change the file path to match the name and location of your specific file.

3. To change the output file: Go to line 63 and change the name and location to where you want the final JSON results to be stored.

4. Save your changes and run the program using: `node main.js`
