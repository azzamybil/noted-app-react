import React from 'react';

function NoteAppHeader({ searchQuery, onSearchChange }) {
  return (
    <header className="note-app__header">
      <h1>Notes</h1>
      <div className="note-search">
        <input
          type="text"
          placeholder="Cari catatan..."
          value={searchQuery}
          onChange={onSearchChange}
        />
      </div>
    </header>
  );
}

export default NoteAppHeader;