import { useState, useEffect } from "react";


// Component to display a single note
function NoteCard({ note, onEdit, onDelete }) {

    return (

        <div className="note">

            <h3>{note.title}</h3>

            <p>{note.content}</p>

            <small>Category: {note.category}</small>

            <br />

            <small>Updated: {note.time}</small>

            <br />

            <button onClick={() => onEdit(note.id)}>
                Edit
            </button>

            <button onClick={() => onDelete(note.id)}>
                Delete
            </button>

        </div>
    );
}


function NotesApp() {

    const [notes, setNotes] = useState(() => {
        const saved = localStorage.getItem("notes");
        return saved ? JSON.parse(saved) : [];
    });

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [category, setCategory] = useState("Personal");
    const [search, setSearch] = useState("");
    const [editId, setEditId] = useState(null);


    // Save notes in Local Storage
    useEffect(() => {
        localStorage.setItem("notes", JSON.stringify(notes));
    }, [notes]);


    // Clear input fields
    function clearForm() {

        setTitle("");
        setContent("");
        setCategory("Personal");
        setEditId(null);
    }


    // Create or update a note
    function saveNote(e) {

        e.preventDefault();

        if (title.trim() === "" || content.trim() === "") {
            alert("Please fill all fields");
            return;
        }

        if (editId !== null) {

            const updatedNotes = notes.map((n) =>
                n.id === editId
                    ? {
                        ...n,
                        title: title,
                        content: content,
                        category: category,
                        time: new Date().toLocaleString()
                    }
                    : n
            );

            setNotes(updatedNotes);

        } else {

            const newNote = {
                id: Date.now(),
                title: title,
                content: content,
                category: category,
                time: new Date().toLocaleString()
            };

            setNotes([newNote, ...notes]);
        }

        clearForm();
    }


    // Edit note using find()
    function editNote(id) {

        const selectedNote = notes.find((n) => n.id === id);

        if (selectedNote) {

            setTitle(selectedNote.title);
            setContent(selectedNote.content);
            setCategory(selectedNote.category);
            setEditId(selectedNote.id);
        }
    }


    // Delete a note
    function deleteNote(id) {

        setNotes(notes.filter((n) => n.id !== id));

        if (editId === id) {
            clearForm();
        }
    }


    // Search notes
    const filteredNotes = notes.filter((n) =>

        n.title.toLowerCase().includes(search.toLowerCase()) ||

        n.content.toLowerCase().includes(search.toLowerCase()) ||

        n.category.toLowerCase().includes(search.toLowerCase())

    );


    return (

        <div>

            <h2>My Notes</h2>

            <p>Save your thoughts, ideas and reminders.</p>


            <form onSubmit={saveNote}>

                <input
                    type="text"
                    placeholder="Enter note title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <textarea
                    placeholder="Write your note here..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows="5"
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >

                    <option>Personal</option>
                    <option>College</option>
                    <option>Work</option>
                    <option>Ideas</option>
                    <option>Other</option>

                </select>


                <button type="submit">
                    {editId !== null ? "Update Note" : "Save Note"}
                </button>

                {editId !== null && (
                    <button type="button" onClick={clearForm}>
                        Cancel
                    </button>
                )}

            </form>


            <h3>Search Notes</h3>

            <input
                type="text"
                placeholder="Search notes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />


            <h3>All Notes</h3>

            <div className="notes-list">

                {filteredNotes.length === 0 ? (

                    <p>No notes found.</p>

                ) : (

                    filteredNotes.map((n) => (

                        <NoteCard
                            key={n.id}
                            note={n}
                            onEdit={editNote}
                            onDelete={deleteNote}
                        />

                    ))

                )}

            </div>

        </div>
    );
}

export default NotesApp;