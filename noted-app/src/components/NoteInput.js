import React from 'react';

function NoteInput({ newNote, onInputChange, onAddNote, titleCharLimit }) {
  return (
    <div className="note-input">
      <h2>Buat catatan</h2>
      <form onSubmit={onAddNote}>
        <p className="note-input__title__char-limit">
          Sisa karakter: {titleCharLimit - newNote.title.length}
        </p>
        <input
          name="title"
          type="text"
          placeholder="Ini adalah judul..."
          value={newNote.title}
          onChange={onInputChange}
          required
        />
        <textarea
          name="body"
          placeholder="Tuliskan catatanmu di sini..."
          value={newNote.body}
          onChange={onInputChange}
          required
        ></textarea>
        <button type="submit">Buat</button>
      </form>
    </div>
  );
}

export default NoteInput;