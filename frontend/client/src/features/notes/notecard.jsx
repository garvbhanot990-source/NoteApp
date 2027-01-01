import { useState } from "react";
import { useNotes } from "../../hooks/useNotes";

export default function Notecard({note}){
    const {deleteNote,updateNote,settings}=useNotes();
    const [editing,setediting]=useState(false);
    const [title,settitle]=useState(note.title);
    const  [content,setcontent]=useState(note.content)

    function startedit(){
        settitle(note.title);
        setcontent(note.content);
        setediting(true)
    }

    async function savenotes(){
        if(!title.trim() || !content.trim()) return;
        const saved=await updateNote(note.id,{title: title.trim(),content: content.trim() });
        if(saved) setediting(false);
    }

    function handledelete(){
        if(settings.confirmDelete && !window.confirm("Delete this note?")) return;
        deleteNote(note.id);
    }

    if(editing){
        return(
            <li className="note-card note-card-editing">
                <form
                    className="note-edit-form"
                    onSubmit={(e)=> {
                        e.preventDefault();
                        savenotes();
                    }}
                >
                    <input
                        type="text"
                        aria-label="Edit title"
                        value={title}
                        onChange={(e)=> settitle(e.target.value)}
                        autoFocus
                    />
                    <textarea
                        aria-label="Edit content"
                        rows={4}
                        value={content}
                        onChange={(e)=> setcontent(e.target.value)}
                    />
                    <div className="note-actions">
                        <button
                            type="submit"
                            className="note-btn note-btn-save"
                            disabled={!title.trim() || !content.trim()}
                        >
                            Save
                        </button>
                        <button
                            type="button"
                            className="note-btn"
                            onClick={()=> setediting(false)}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </li>
        )
    }

    return(
        <li className="note-card">
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <time dateTime={note.createdAt}>
                {new Date(note.createdAt).toLocaleString()}
            </time>
            <div className="note-actions">
                <button type="button" className="note-btn" onClick={startedit}>
                    Edit
                </button>
                <button
                    type="button"
                    className="note-btn note-btn-delete"
                    onClick={handledelete}
                >
                    Delete
                </button>
            </div>
        </li>
    )
}
