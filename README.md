# Node.js CLI Data Management Utility

> **Classification**: Node.js CLI Practice Project  
> **Core Concepts**: Terminal Command-Line Interface, Argument Parsing, File System I/O, JSON Data Serialization

---

## 1. Project Overview

This project is a lightweight, command-line data management tool built with **Node.js**. It demonstrates how to create interactive terminal applications that perform CRUD (Create, Read, Update, Delete) operations on locally persisted JSON files without relying on external databases.

The utility uses **Yargs** to parse command-line arguments, validate input parameters, and route execution to modular handler functions.

---

## 2. Architecture & How It Works

The application separates command-line interface logic from data access operations:

```
[Terminal Command] ───► app.js (Yargs Command Parser) ───► data10.js (File I/O Engine) ───► data10.json (Persistent Storage)
```

1. **CLI Routing (`app.js`)**: Defines terminal commands (`add`, `delete`, `read`, `list`), attaches required argument constraints, and validates data types.
2. **Data Engine (`data10.js`)**:
   * Reads raw data from `data10.json` using Node's `fs.readFileSync`.
   * Parses JSON strings into in-memory JavaScript object arrays.
   * Performs operations (filtering, searching, duplicate ID checks).
   * Persists updated data back to disk using `fs.writeFileSync`.
3. **Storage (`data10.json`)**: Acts as the local flat-file database.

---

## 3. Verified Features & Commands

| Command | Arguments | Description |
| :--- | :--- | :--- |
| **`add`** | `--id`, `--fname`, `--lname`, `--age`, `--city` | Adds a new record with duplicate ID validation. |
| **`delete`** | `--id` | Removes an existing record by unique ID. |
| **`read`** | `--id` | Searches and displays details of a single record. |
| **`list`** | *(none)* | Prints a formatted list of all registered names and cities. |

---

## 4. Technology Stack

* **Runtime**: Node.js (JavaScript ES6+)
* **Command-Line Parser**: [Yargs](https://yargs.js.org/) (`v17.7.2`) — Configures command verbs, descriptions, options, and demand constraints.
* **Data Validation**: [Validator](https://www.npmjs.com/package/validator) (`v13.12.0`) — String validation and sanitization.
* **Native Modules**: `fs` (File System) — Synchronous JSON read/write operations.

---

## 5. Project Structure

```
task-nodel.js-1/
├── allData.js          # Supplemental data module export
├── app.js              # CLI entry point and Yargs command definitions
├── data10.js           # Core data operations (addPerson, deleteData, readData, listData)
├── data10.json         # Local persistent JSON data storage
├── package.json        # Project metadata and dependencies
└── README.md           # Project documentation
```

---

## 6. Installation & Usage Guide

### Prerequisites
* Node.js installed on your machine.

### Installation
```bash
# 1. Clone the repository
git clone https://github.com/eslamgomaa01/task-nodel.js-1.git
cd task-nodel.js-1

# 2. Install dependencies
npm install
```

### Example Commands

```bash
# Add a new person
node app.js add --id=1 --fname="Eslam" --lname="Gomaa" --age=24 --city="Cairo"

# Attempting duplicate ID (Prevented automatically)
node app.js add --id=1 --fname="Alex" --lname="Morgan" --age=28 --city="London"
# Output: Duplicate ID: 1 already exists.

# List all stored records
node app.js list

# Read details of a specific record
node app.js read --id=1

# Delete a record
node app.js delete --id=1
```

---

## 7. Key Takeaways & Demonstrated Skills

* Designing CLI user interfaces with flag builders and help manuals.
* Handling JSON serialization, parsing errors, and file stream writing in Node.js.
* Modular JavaScript code organization with `module.exports` and `require`.

---

## Author

**Eslam Gomaa**
* **GitHub**: [@eslamgomaa01](https://github.com/eslamgomaa01)
* **LinkedIn**: [eslam-gomaa](https://www.linkedin.com/in/eslam-gomaa-b886b3213/)
