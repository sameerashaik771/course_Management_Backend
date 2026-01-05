import db from "../database/db.js";

export const createUser = (name,email,password) =>{
    return new Promise((resolve, reject)=>{
        const query =`INSERT INTO users (name, email, password)
                      VALUES (?,?,?)`;
        db.run(query, [name, email, password], function(err){
            if(err){
                reject(err);
            }
            else{
                resolve(this.lastID);
            }
        });
    });
};

export const findUserByEmail = (email) =>{
    return new Promise((resolve,reject)=>{
        db.get(
            "SELECT * FROM users WHERE email = ?",
            [email],
            (err,row)=>{
                if(err){
                    reject(err);
                }
                else{
                    resolve(row);
                }
            }
        );
    });
};