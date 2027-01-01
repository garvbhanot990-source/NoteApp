import {z} from "zod";
import { useNotes } from "../../hooks/useNotes";
import { useState } from "react";
import Button from "../../components/ui/Buttons";

const NotesSchemes=z.object({
    title: z.string().trim().min(1,"Title is Required"),
    content: z.string().trim().min(1,"Content is required")
   
    
})

export function Notesform(){
    const {addNote}=useNotes();
    const [title,settitle]=useState("");
    const [content,setcontent]=useState("");
    const [error,seterror]=useState("");
    const [saving,setsaving]=useState(false);

    async function handlesubmit(e){
        e.preventDefault();
        if(saving) return;
        const output=NotesSchemes.safeParse({title,content})
        if(!output.success){
            seterror(output.error.issues[0].message)
            return
        }
        seterror("")
        setsaving(true)
        const saved=await addNote(output.data.title,output.data.content)
        setsaving(false)
        if(!saved) return;
        settitle("");
        setcontent("")
    }

    return(
        <form className="note-form" onSubmit={handlesubmit} noValidate>
            <label htmlFor="note-title">Title</label>
            <input
                id="note-title"
                type="text"
                value={title}
                onChange={(e)=> settitle(e.target.value)}
                placeholder="Note title"
            />

            <label htmlFor="note-content">Content</label>
            <textarea
                id="note-content"
                rows={5}
                value={content}
                onChange={(e)=> setcontent(e.target.value)}
                placeholder="Write your note..."
            />

            {error && <p className="note-form-error" role="alert">{error}</p>}

            <Button type="submit">{saving ? "Saving..." : "Add Note"}</Button>
        </form>
    )
}