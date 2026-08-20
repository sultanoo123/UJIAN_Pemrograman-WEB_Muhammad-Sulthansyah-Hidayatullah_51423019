// src/NoteList.jsx
import React from 'react'; // <--- BARIS INI DITAMBAHKAN UNTUK MEMPERBAIKI ERROR

const NoteList = ({ notes, onEdit, onDelete }) => {
  return (
    <div style={{ marginTop: '30px' }}>
      <h2 style={{ color: 'white' }}>Daftar Catatan ({notes.length} total)</h2>
      {notes.length === 0 ? (
        <p style={{ color: 'lightgray' }}>Belum ada catatan. Silakan tambah yang baru!</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {notes.map((note) => (
            <li 
              key={note.id} 
              style={{ 
                    border: '1px solid #444', 
                    padding: '15px', 
                    marginBottom: '10px', 
                    borderRadius: '5px',
                    backgroundColor: '#333' // Background item catatan
                }}
            >
              <h3 style={{ color: '#007bff' }}>{note.title}</h3>
              <p style={{ color: 'white' }}>{note.content}</p>
              <button 
                onClick={() => onEdit(note)} // Pemicu mode Edit
                style={{ marginRight: '10px', backgroundColor: '#6c757d', color: 'white' }}
              >
                Edit
              </button>
              <button 
                onClick={() => onDelete(note.id)} // Pemicu Delete
                style={{ backgroundColor: 'red', color: 'white' }}
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default NoteList;