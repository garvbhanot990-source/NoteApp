import {z} from "zod";
import Note from "../models/Notemodel.js";
import mongoose from "mongoose";
const noteInput=z.object({
    title: z.string().trim().min(1),
    content: z.string().trim().min(1),
})

export async function getNotes(req,res){
    const notes= await Note.find().sort({createdAt: -1});
    res.json(notes)
}

export async function createNote(req,res){
    const result=noteInput.safeParse(req.body);
    if(!result.success){
      return res.status(400).json({message: "Title and content are required"})
    }
    const note=await Note.create(result.data);
    res.status(201).json(note)
}

export async function updatenotes(req,res){
    const {id}=req.params;

    if(!mongoose.isValidObjectId(id)){
        return res.status(400).json({message: "Invalid note id"})
    }

    const result=noteInput.safeParse(req.body);
    if(!result.success){
        return res.status(400).json({message: "Title and content are required"})
    }

    const note=await Note.findByIdAndUpdate(id,result.data,{returnDocument: "after", runValidators: true});
    if(!note){
        return res.status(404).json({message: "Note not found"})
    }
    res.json(note);
}

export async function deletenotes(req,res){
    const {id}=req.params;
    if(!mongoose.isValidObjectId(id)){
        return res.status(400).json({message: "Invalid note id"})
    }

    const note=await Note.findByIdAndDelete(id);
    if(!note){
        return res.status(404).json({message: "Note Not found"})
    }

    res.json({message: "Note deleted"})
}