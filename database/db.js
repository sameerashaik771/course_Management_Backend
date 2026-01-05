import sqlite3 from "sqlite3";

const db = new sqlite3.Database("./database/sqlite",(err)=>{
    if(err){
        console.error("Database connection failed, Issue: ", err);
    }
    else{
        console.log("SQLite DB connected");
    }
});

db.run(`
   CREATE TABLE IF NOT EXISTS users (
   id INTEGER PRIMARY KEY AUTOINCREMENT,
   name TEXT NOT NULL,
   email TET UNIQUE NOT NULL,
   password TEXT NOT NULL
   ) 
    `)

db.run(`
    CREATE TABLE IF NOT EXISTS courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    courseName TEXT NOT NULL,
    description TEXT NOT NULL,
    instructor TEXT NOT NULL
    )
    `)

    export default db;