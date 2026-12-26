# Mini Task #3 – Currency Converter CLI

A terminal-based **Currency Converter** built using Node.js. It fetches live exchange rates using an external currency exchange API and converts a user-provided USD amount into a selected target currency.

## Features

- **Live Exchange Rates:** Fetches the latest available exchange rates through the ExchangeRate API.
- **Currency Selection:** Accepts a target currency code (e.g., INR, EUR, GBP).
- **Amount Conversion:** Converts a specified USD amount into the selected currency.
- **CLI Interaction:** Takes user input through the Node.js Readline module.
- **HTTP Requests:** Retrieves exchange-rate data using Node.js HTTPS.

## Tech Stack

- **Runtime:** Node.js
- **Language:** JavaScript (ES Modules)
- **Built-in Modules:** HTTPS, Readline
- **API:** [Open Exchange Rate API](https://open.er-api.com/)

## How It Works

1. Sends an HTTPS request to retrieve the latest exchange rates against USD.
2. Extracts the currency rates from the API response.
3. Prompts the user to enter a target currency code.
4. Accepts the amount in USD.
5. Calculates the converted amount using the retrieved exchange rate.
6. Displays the converted result in the terminal.

## Project Structure

```text
currency-converter/
├── cli.js
└── package.json
```

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
```

### 2. Navigate to the project directory

```bash
cd currency-converter
```

### 3. Install dependencies

```bash
npm install
```

### 4. Run the application

```bash
node cli.js
```

## Example Usage

```text
Enter targeted rate : INR
Enter amount to converted in usd : 10

Converted currency is :  [converted amount]
```

*The converted amount depends on the exchange rate returned by the API.*

## Concepts Practiced

- Making HTTPS requests using Node.js.
- Consuming external REST APIs.
- Handling asynchronous events.
- Parsing JSON responses.
- Interactive command-line input using Readline.
- Performing currency conversion calculations.

## Author

**Zoya Khan**

- GitHub: [Zoyakhan8](https://github.com/Zoyakhan8)
- LinkedIn: [Profile](https://www.linkedin.com/in/zoya-khan-b3a902388/)
