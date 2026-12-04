import { Router } from 'express'
import db from '../database/connection.js'
import { comparePassword } from '../util/passwordUtil.js'

const router = Router()

const isAdmin = (req, res, next) => {
    if (req.session.user?.isAdmin) return next()
    res.status(403).send({ message: 'Admins only' })
}


router.post('/auth/login', async (req, res) => {
    const { username, password } = req.body
    const user = db.prepare("SELECT * FROM users WHERE username = ?").get(username)

    if (!user || !(await comparePassword(password, user.password))) {
        return res.status(401).send({ message: 'Wrong username or password' })
    }

    req.session.user = { username: user.username, isAdmin: Boolean(user.isAdmin) }
    res.send(req.session.user)
})


router.post('/auth/logout', async (req, res) => {
    req.session.destroy(() => res.send({ message: 'Logged out' }))
})

router.get('/auth/dashboard', isAdmin, (req, res) => {
    res.send({ data: "Secret dashbord :O" })
})

export default router