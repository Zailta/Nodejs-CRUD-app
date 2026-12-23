const fs = require("fs/promises");
const path = require("path");

const databaseFilePath = path.join(__dirname, "../../MOCK_DATA.json");

async function readDatabase() {
    const data = await fs.readFile(databaseFilePath, "utf8");
    return JSON.parse(data);
}

async function writeDatabase(data){
    await fs.writeFile(databaseFilePath, JSON.stringify(data, null, 2), "utf8");
}

module.exports = { readDatabase, writeDatabase };