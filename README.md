# Node.js CLI Data Management Utility

[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D14.0.0-339933.svg?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Yargs](https://img.shields.io/badge/Yargs-CLI%20Parser-blue.svg)](https://yargs.js.org/)
[![Validator](https://img.shields.io/badge/Validator-Data%20Sanitization-brightgreen.svg)](https://www.npmjs.com/package/validator)

## Overview
A Node.js command-line interface (CLI) tool designed for managing structured records via the terminal. The application parses terminal commands and flags with **Yargs** and stores data persistently in a local JSON document.

---

## Features
* **Add Records**: Store new data objects (ID, First Name, Last Name, Age, City).
* **View Single Record**: Search and display details of a specific record by ID.
* **List All Records**: Retrieve and print an overview of all stored entries.
* **Delete Records**: Remove specific items by ID with duplicate prevention.
* **Local Persistence**: Manages JSON data serialization and file read/write operations.

---

## Technologies Used
* **JavaScript (Node.js)**
* **Yargs** (Command-line arguments and option builder)
* **Validator** (Input validation utility)
* **File System (fs)** (JSON storage operations)

---

## Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/eslamgomaa01/task-nodel.js-1.git
   cd task-nodel.js-1
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

---

## Usage Examples

* **Add a record**:
  ```bash
  node app.js add --id=1 --fname="Eslam" --lname="Gomaa" --age=24 --city="Cairo"
  ```

* **List all records**:
  ```bash
  node app.js list
  ```

* **Read a specific record**:
  ```bash
  node app.js read --id=1
  ```

* **Delete a record**:
  ```bash
  node app.js delete --id=1
  ```

---

## What I Learned
* Building modular command-line tools using Node.js.
* Managing JSON data serialization and file streams with the native `fs` module.
* Structuring CLI options, argument constraints, and input handlers with `yargs`.

---

## Author
**Eslam Gomaa**
* **GitHub**: [@eslamgomaa01](https://github.com/eslamgomaa01)
* **LinkedIn**: [eslam-gomaa](https://www.linkedin.com/in/eslam-gomaa-b886b3213/)
