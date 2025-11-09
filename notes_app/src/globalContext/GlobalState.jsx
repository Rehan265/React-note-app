import React, { createContext, useEffect, useState } from 'react'


export const GlobalContext = createContext(null);

function GlobalState({ children }) {

    const [showModal, setShowModal] = useState(false)
    const [showToast, setShowToast] = useState(false)
    const [editNote, setEditNote] = useState(null)
    const [toastVarient, setToastVarient] = useState("")
    const [toastMsg, setToastMsg] = useState("")
    const [title, setTitle] = useState("")
    const [content, setContent] = useState("")
    const [notes, setNotes] = useState([])

    const saveNote = () => {
        const note = {
            title,
            content,
            createdAt: new Date(),
        };
        setNotes([...notes, note]);
        setTitle("");
        setContent("");
        setShowModal(false);
        setToastMsg("Note saved successfully");
        setShowToast(true);
        setToastVarient("success");

        localStorage.setItem("notes", JSON.stringify([...notes, note]))

    }

    const deleteNote = (index) => {
        let notesCpy = notes;
        notesCpy.splice(index, 1);
        setNotes([...notesCpy]);
        setShowToast(true);
        setToastMsg("Note deleted successfully");
        setToastVarient("danger");
        localStorage.setItem("notes", JSON.stringify(notesCpy))
    }
    const openDialogForUpdate = (note) => {
        setShowModal(true);
        setTitle(note.title);
        setContent(note.content);
        setEditNote(note);
    }
    
    const updateNote = (note) => {
        let notesCpy = notes;
        let index = notesCpy.indexOf(note);
        notesCpy[index] = { ...note, title, content, updated_at: new Date() };
        setNotes([...notesCpy]);
        localStorage.setItem("notes", JSON.stringify(notesCpy))
        setShowModal(false);
        setShowToast(true);
        setToastMsg("Note updated successfully");
        setToastVarient("success");
        setEditNote(null);
        setTitle("");
        setContent("");
        

    }


    useEffect(() => {
        let localStorageNotes = localStorage.getItem("notes");

        if (localStorageNotes) {
            setNotes([...JSON.parse(localStorageNotes)]);
        }
    }, [])

    return (
        <GlobalContext.Provider
            value={{
                showModal,
                setShowModal,
                title,
                setTitle,
                content,
                setContent,
                notes,
                saveNote,
                deleteNote,
                showToast,
                setShowToast,
                toastMsg,
                toastVarient,
                openDialogForUpdate,
                editNote,
                updateNote
            }}
        >{children}</GlobalContext.Provider>
    )
}

export default GlobalState