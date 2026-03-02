const express = require('express')
const bodyParser = require('body-parser')
const cookieParser = require('cookie-parser')
const business = require('./business.js')

let app = express()
const handlebars = require('express-handlebars')

app.set('views', __dirname + "/templates")
app.set('view engine', 'handlebars')
app.engine('handlebars', handlebars.engine())
app.use(bodyParser.urlencoded({ extended: true }))
app.use(cookieParser())

app.get('/', function(req, res) {
    const message = req.query.message
    
    const templateData = {
        layout: undefined
    }
    
    if (message !== undefined) {
        templateData.message = message
    }
    
    res.render('login', templateData)
})

app.post('/', async function(req, res) {
    const username = req.body.username
    const password = req.body.password
    
    if (username === undefined) {
        res.redirect('/?message=Please enter username and password')
        return
    }
    
    if (username === '') {
        res.redirect('/?message=Please enter username and password')
        return
    }
    
    if (password === undefined) {
        res.redirect('/?message=Please enter username and password')
        return
    }
    
    if (password === '') {
        res.redirect('/?message=Please enter username and password')
        return
    }
    
    const userType = await business.checkLogin(username, password)
    
    if (userType === undefined) {
        res.redirect('/?message=Invalid username or password')
        return
    }
    
    const sessionData = {
        username: username,
        userType: userType
    }
    
    const sessionKey = await business.startSession(sessionData)
    
    res.cookie('lab7sessionkey', sessionKey)
    
    if (userType === 'admin') {
        res.redirect('/admin')
    } else {
        res.redirect('/standard')
    }
})

app.get('/standard', async function(req, res) {
    const sessionKey = req.cookies.lab7sessionkey
    
    if (sessionKey === undefined) {
        res.redirect('/?message=Please log in first')
        return
    }
    
    const sessionData = await business.getSessionData(sessionKey)
    
    if (sessionData === undefined) {
        res.redirect('/?message=Session expired or invalid')
        return
    }
    
    if (sessionData === null) {
        res.redirect('/?message=Session expired or invalid')
        return
    }
    
    const templateData = {
        layout: undefined,
        username: sessionData.username
    }
    
    res.render('standard_landing', templateData)
})

app.get('/admin', async function(req, res) {
    const sessionKey = req.cookies.lab7sessionkey
    
    if (sessionKey === undefined) {
        res.redirect('/?message=Please login first')
        return
    }
    
    const sessionData = await business.getSessionData(sessionKey)
    
    if (sessionData === undefined) {
        res.redirect('/?message=Session expired  ')
        return
    }
    
    if (sessionData === null) {
        res.redirect('/?message=Session expired ')
        return
    }
    
    if (sessionData.userType !== 'admin') {
        res.redirect('/?message=Access is denied,Admin only .')
        return
    }
    
    const templateData = {
        layout: undefined,
        username: sessionData.username
    }
    
    res.render('admin_landing', templateData)
})

app.get('/logout', async function(req, res) {
    const sessionKey = req.cookies.lab7sessionkey
    
    if (sessionKey !== undefined) {
        if (sessionKey !== null) {
            await business.deleteSession(sessionKey)
            res.clearCookie('lab7sessionkey')
        }
    }
    
    res.redirect('/?message=Successfully logged out')
})

app.listen(8080, function() {
    console.log("Running on port 8080")

})