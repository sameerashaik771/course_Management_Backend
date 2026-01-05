import express from "express";
import {authenticate} from "../middleware/authMiddleware.js";
import{
    createCourse,
    getAllCourses,
    updateCourse,
    deleteCourse
} from "../models/courseModel.js";

const router = express.Router();

router.post("/", authenticate, async(req,res)=>{
    const {courseName, description,instructor} = req.body;
    await createCourse(courseName, description, instructor);
    res.status(201).json({message: "Course created"});
});

router.get("/", authenticate, async (req, res)=>{
    const courses = await getAllCourses();
    res.json(courses);
});

router.put("/:id", authenticate, async (req,res)=>{
    const {courseName, description, instructor} = req.body;
    await updateCourse(req.params.id, courseName, description, instructor);
    res.json({message: "Course updated"});
});

router.delete("/:id", authenticate, async (req,res)=>{
    await deleteCourse(req.params.id);
    res.json({message: "Course deleted"});
})

export default router;