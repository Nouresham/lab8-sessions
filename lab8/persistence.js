const mongodb = require('mongodb')

let client = undefined
let db = undefined
let users = undefined
let session = undefined

async function connectDatabase() {
    if (!client) {
        client = new mongodb.MongoClient('mongodb+srv://assignment3user:password123pass@cluster0.8vfxf.mongodb.net/lab8?retryWrites=true&w=majority')
        await client.connect()
        db = client.db('lab8')
        users = db.collection('UserAccounts')
        session = db.collection('SessionData')
        
        await users.createIndex({ "Username": 1 })
        await session.createIndex({ "SessionKey": 1 })
        
        console.log("Database connected successfully!")
    }
    return { db, users, session }
}

async function getUserDetails(username) {
    await connectDatabase()
    if (!users) {
        console.log("Users collection is undefined")
        return undefined
    }
    const user = await users.findOne({ "Username": username })
    return user
}

async function saveSession(uuid, expiry, data) {
    await connectDatabase()
    if (!session) {
        console.log("Session collection is undefined")
        return undefined
    }
    const result = await session.insertOne({
        "SessionKey": uuid,
        "Expiry": expiry,
        "Data": data
    })
    return result
}

async function getSessionData(key) {
    await connectDatabase()
    if (!session) {
        console.log("Session collection is undefined in getSessionData")
        return undefined
    }
    const sessionData = await session.findOne({ "SessionKey": key })
    return sessionData
}

async function deleteSession(key) {
    await connectDatabase()
    if (!session) {
        console.log("Session collection is undefined in deleteSession")
        return undefined
    }
    const result = await session.deleteOne({ "SessionKey": key })
    return result
}

module.exports = {
    getUserDetails: getUserDetails,
    saveSession: saveSession,
    getSessionData: getSessionData,
    deleteSession: deleteSession
}