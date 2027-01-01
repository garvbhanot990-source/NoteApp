import { useContext } from "react";
import { NotesContext } from "../context/dashcontext";

export function useNotes(){
    return useContext(NotesContext)
}