import db from './connection.js'

const deleteMode = process.argv.includes('--delete-database')

if(deleteMode) {
    db.exec("DROP TABLE IF EXISTS admins")
    db.exec("DROP TABLE IF EXISTS users")
}

db.exec(`
    CREATE TABLE IF NOT EXISTS admins(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL
    );

    CREATE TABLE IF NOT EXISTS users(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL
    );
`)


// Seeding
if(deleteMode){
    const adminHash = await hashPassword('MortySmorty420')
    const userHash = await hashPassword('JegSynesDetErSvært')

    db.prepare("INSERT INTO admins (username, password) VALUES (?, ?)").run('admin', adminHash)
    db.prepare("INSERT INTO users (username, password) VALUES (?, ?)").run('user', userHash)
}