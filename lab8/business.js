const persistence = require("./persistence.js")
const crypto = require("crypto")

async function checkLogin(username, password) {
    const user = await persistence.getUserDetails(username)
    
    if (user === undefined) {
        return undefined
    }
    
    if (user.Password !== password) {
        return undefined
    }
    
    return user.AccountType
}

async function startSession(data) {
    const sessionKey = crypto.randomUUID()
    
    const expiry = new Date()
    const currentMinutes = expiry.getMinutes()
    expiry.setMinutes(currentMinutes + 5)
    
    await persistence.saveSession(sessionKey, expiry, data)
    
    return sessionKey
}

async function getSessionData(key) {
    if (key === undefined) {
        return undefined
    }
    
    if (key === null) {
        return undefined
    }
    
    const sessionData = await persistence.getSessionData(key)
    
    if (sessionData === undefined) {
        return undefined
    }
    
    if (sessionData === null) {
        return undefined
    }
    
    const currentTime = new Date()
    const expiryTime = sessionData.Expiry
    
    if (expiryTime > currentTime) {
        return sessionData.Data
    }
    
    return undefined
}

async function deleteSession(key) {
    if (key === undefined) {
        return
    }
    
    if (key === null) {
        return
    }
    
    await persistence.deleteSession(key)
}

module.exports = {
    checkLogin: checkLogin,
    startSession: startSession,
    getSessionData: getSessionData,
    deleteSession: deleteSession
}