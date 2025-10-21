
import Header from "./components/Header"
import Footer from "./components/Footer"
import Note from "./components/Note"
import AddNote from "./components/AddNote"
import React from "react"


export default function App() {
    const [notes, setNotes] = React.useState([])

    const [notesArray, setNotesArray] = React.useState([])
    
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
    console.log(notes)


    return (
        <>
            <Header />
            
            <AddNote setNote={setNewNote}/>
            
            {notes.map(note => 
                <Note 
                    key={note.title}
                    title={note.title}
                    content={note.note}
                />
            )}

            <Footer />
        </>
    )
}