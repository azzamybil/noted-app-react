import React from 'react';

function NoteItem({ note, onDelete, onToggleArchive }) {
  return (
    <div className="note-item">
      <div className="note-item__content">
        <h3 className="note-item__title">{note.title}</h3>
        <p className="note-item__date">
          {new Date(note.createdAt).toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
        <p className="note-item__body">{note.body}</p>
      </div>
      <div className="note-item__actions">
        <button className="note-item__delete-button" onClick={() => onDelete(note.id)}>
          Delete
        </button>
        <button className="note-item__archive-button" onClick={() => onToggleArchive(note.id)}>
          {note.archived ? 'Pindahkan' : 'Arsipkan'}
        </button>
      </div>
    </div>
  );
}

export default NoteItem;