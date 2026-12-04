import 'dotenv/config'
import express from 'express'

const app = express()

app.use(express.json())

import session from 'express-session'
app.use(session({
    secret: process.env.SESSION_KEY,
    resave: false,
    saveUninitialized: false,
    cookie: {secure: false}
}))

import authRouter from './routers/authRouter.js'
app.use(authRouter)


const PORT = process.env.PORT ?? 8080

app.listen(PORT, () =>{
    console.log("Server is running on port", PORT)
})