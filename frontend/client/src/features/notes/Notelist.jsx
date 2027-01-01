import Notecard from "./notecard";

export default function Notelist({notes}){
    if(notes.length===0){
        return <p className="notes-empty">No notes yet. Add your first one above.</p>
    }

    return(
        <ul className="notes-list">
            {notes.map((note)=> (
                <Notecard key={note.id} note={note} />
            ))}
        </ul>
    )
}
