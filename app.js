const yargs = require("yargs")
const data10 = require("./data10")




yargs.command({
    command: "add",
    describe: "to add an item",
    builder: {
        id: { describe: "id of person", demandOption: true, type: "number" },
        fname: { describe: "first name", demandOption: true, type: "string" },
        lname: { describe: "last name", demandOption: true, type: "string" },
        city: { describe: "city", demandOption: true, type: "string" },
        age: { describe: "age", demandOption: true, type: "number" }
    },
    handler: (x) => {
        data10.addPerson(x.id, x.fname, x.lname, x.city, x.age)
    }
})




yargs.command({
    command: "read",
    describe: "to read an item",
    builder: {
        id: { describe: "id to read", demandOption: true, type: "number" }
    },
    handler: (x) => {
        data10.readData(x.id)
    }
})




yargs.command({
    command: "readAll",
    describe: "to read all data",
    handler: () => {
        data10.readAll()
    }
})




yargs.command({
    command: "delete",
    describe: "to delete an item",
    builder: {
        id: { describe: "id to delete", demandOption: true, type: "number" }
    },
    handler: (x) => {
        data10.deleteData(x.id)
    }
})




yargs.command({
    command: "deleteAll",
    describe: "to delete all items",
    handler: () => {
        data10.deleteAll()
    }
})



yargs.command({
    command: "list",
    describe: "to list data full name and city",
    handler: () => {
        data10.listData()
    }
})

yargs.parse()