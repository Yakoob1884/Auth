import db from './connection.js'
import { hashPassword } from '../util/passwordUtil.js'

const deleteMode = process.argv.includes('--delete-database')

if(deleteMode) {
    db.exec("DROP TABLE IF EXISTS users")
}

db.exec(`
    CREATE TABLE IF NOT EXISTS users(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL,
    isAdmin BOOLEAN NOT NULL DEFAULT 0
    );
`)


// Seeding
if(deleteMode){
    const adminHash = await hashPassword('MortySmorty420')
    const userHash = await hashPassword('JegSynesDetErSvært')

    db.prepare("INSERT INTO users (username, password, isAdmin) VALUES (?, ?, ?)").run('admin', adminHash, 1)
    db.prepare("INSERT INTO users (username, password, isAdmin) VALUES (?, ?, ?)").run('user', userHash, 0)
}