const fs = require("fs")


const loadInfo = () => {
    try { 
        const dataJson = fs.readFileSync("data10.json").toString()
        return JSON.parse(dataJson)
    }
    catch {
        return []
    }
}


const savealldata = (allData) => {
    const saveallDataJson = JSON.stringify(allData)
    fs.writeFileSync("data10.json", saveallDataJson)
}


const addPerson = (id, fname, lname, city, age) => {
    const allData = loadInfo()
    const duplicatedData = allData.filter((obj) => {
        return obj.id === id 
    })

    if (duplicatedData.length == 0) {
        allData.push({
            id: id,
            fname: fname,
            lname: lname,
            city: city,
            age: age
        })
        savealldata(allData)
        console.log("ITEM ADDED SUCCESSFULLY")
    } else {
        console.log("ERROR DUPLICATED DATA")
    }
}


const readData = (id) => {
    const allData = loadInfo()
    const itemNeeded = allData.find((obj) => {
        return obj.id == id 
    })

    if (itemNeeded) {
        console.log(itemNeeded)
    } else {
        console.log("ID NEEDED NOT FOUND")
    }
}


const readAll = () => {
    const allData = loadInfo()
    console.log(allData)
}


const deleteData = (id) => {
    const allData = loadInfo()
    const dataTokeep = allData.filter((obj) => {
        return obj.id !== id
    })

    savealldata(dataTokeep)
    console.log("ITEM DELETED SUCCESSFULLY")
}


const deleteAll = () => {
    savealldata([])
    console.log("ALL DATA DELETED SUCCESSFULLY")
}


const listData = () => {
    const allData = loadInfo()
    allData.forEach((obj) => {
        console.log(`Full Name: ${obj.fname} ${obj.lname} | City: ${obj.city}`)
    })
}


module.exports = {
    addPerson,
    deleteData,
    deleteAll,
    readData,
    readAll,
    listData
}