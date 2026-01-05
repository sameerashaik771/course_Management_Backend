import db from "../database/db.js";

export const createCourse = (courseName, description, instructor)=>{
    return new Promise((resolve,reject)=>{
        db.run(
            `INSERT INTO courses (courseName, description, instructor) VALUES (?,?,?)`,
            [courseName, description, instructor],
            function(err){
                if(err){
                    reject(err);
                }
                else{
                    resolve(this.lastID);
                }
            }
        );
    });
};

export const getAllCourses = () =>{
    return new Promise((resolve,reject)=>{
        db.all("SELECT * FROM courses",[],(err,rows)=>{
            if(err){
                reject(err);
            }
            else {
                resolve(rows);
            }
        });
    });
};

export const updateCourse = (id, courseName, description, instructor)=>{
    return new Promise((resolve, reject)=>{
        db.run(
            `UPDATE courses SET courseName=?, description=?, instructor=? WHERE id=?`,
            [courseName, description, instructor, id],
            function(err){
                if(err){
                    reject(err);
                }
                else{
                    resolve(this.changes);
                }
            }
        );
    });
};

export const deleteCourse = (id) =>{
    return new Promise((resolve, reject)=>{
        db.run("DELETE FROM courses WHERE id=?",[id],function (err){
            if(err){
                reject(err);
            }
            else{
                resolve(this.changes);
            }
        });
    });
};
