import React, { useState } from 'react';
import { initialData } from './initialData';
import NoteAppHeader from './components/NoteAppHeader';
import NoteInput from './components/NoteInput';
import NoteList from './components/NoteList';


import './styles.css';

function App() {
  const [notes, setNotes] = useState(initialData.notes);
  const [newNote, setNewNote] = useState({ title: '', body: '' });
  const [searchQuery, setSearchQuery] = useState('');
  const titleCharLimit = 50;

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    if (name === 'title' && value.length > titleCharLimit) {
      return;
    }
    setNewNote({ ...newNote, [name]: value });
  };
  
  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const addNote = (event) => {
    event.preventDefault();
    const timestamp = +new Date();
    setNotes([
      ...notes,
      {
        id: timestamp,
        ...newNote,
        archived: false,
        createdAt: new Date().toISOString(),
      },
    ]);
    setNewNote({ title: '', body: '' });
  };

  const deleteNote = (id) => {
    const updatedNotes = notes.filter((note) => note.id !== id);
    setNotes(updatedNotes);
  };

  const toggleArchive = (id) => {
    const updatedNotes = notes.map((note) =>
      note.id === id ? { ...note, archived: !note.archived } : note
    );
    setNotes(updatedNotes);
  };

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeNotes = filteredNotes.filter((note) => !note.archived);
  const archivedNotes = filteredNotes.filter((note) => note.archived);

  return (
    <div className="note-app">
      <NoteAppHeader 
        searchQuery={searchQuery} 
        onSearchChange={handleSearchChange} 
      />
      
      <main className="note-app__body">
        <div className="note-app__content"></div>
        <NoteInput
          newNote={newNote}
          onInputChange={handleInputChange}
          onAddNote={addNote}
          titleCharLimit={titleCharLimit}
        />
        
        <h2>Catatan Aktif</h2>
        <NoteList 
          notes={activeNotes} 
          onDelete={deleteNote} 
          onToggleArchive={toggleArchive} 
        />
        
        <h2>Arsip</h2>
        <NoteList 
          notes={archivedNotes} 
          onDelete={deleteNote} 
          onToggleArchive={toggleArchive} 
        />
      </main>
    </div>
  );
}

export default App;