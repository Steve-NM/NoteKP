
import Header from "./components/Header"
import Footer from "./components/Footer"
import Note from "./components/Note"
import AddNote from "./components/AddNote"
import React from "react"


export default function App() {
    const [notes, setNotes] = React.useState([{
        title: null,
        note: null
    }])
    
    
    function setNewNote(event) {
        event.preventDefault()
        const formData = new FormData(event.target)
        const title = formData.get("title")
        const note = formData.get("note")

        setNotes(prevNotes => {
            return [
                ...prevNotes,
                {title, note}
            ]
        })
    }

    function deleteNote(id) {
        const newNotesArray = notes.filter((note) => {
            return (note.title !== id)
        })
        setNotes(newNotesArray)
    }

    return (
        <>
            <Header />
            
            <AddNote setNote={setNewNote} value={""}/>

            {notes.map(note => {
                if (note.title) {
                    return <Note key={note.title} title={note.title} content={note.note} delNote={deleteNote} />
                }
            })}

            <Footer />
        </>
    )
}