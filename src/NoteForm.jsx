// src/NoteForm.jsx

import React from 'react'; // <--- BARIS INI DITAMBAHKAN
import { useState, useEffect } from 'react';

const NoteForm = ({ onSave, initialNote }) => {
  // State untuk form
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  // Sinkronisasi dengan initialNote (saat mode EDIT)
  useEffect(() => {
    if (initialNote) {
      setTitle(initialNote.title);
      setContent(initialNote.content);
    } else {
      setTitle('');
      setContent('');
    }
  }, [initialNote]); // Jalankan efek ini jika initialNote berubah

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !content) {
        alert("Judul dan Isi Catatan tidak boleh kosong!");
        return;
    }
    
    // Kirim data ke fungsi saveNote di App.jsx
    onSave({ 
      id: initialNote ? initialNote.id : null, // ID hanya dikirim saat EDIT
      title, 
      content 
    });

    // Reset form setelah disimpan
    setTitle('');
    setContent('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px', border: '1px solid #ccc', padding: '15px', borderRadius: '5px', backgroundColor: '#333' }}>
      <input
        type="text"
        placeholder="Judul Catatan"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box', backgroundColor: '#444', color: 'white' }}
      />
      <textarea
        placeholder="Isi Catatan"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows="4"
        style={{ width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box', backgroundColor: '#444', color: 'white' }}
      ></textarea>
      <button type="submit" style={{ backgroundColor: '#007bff', color: 'white' }}>
        {initialNote ? 'Simpan Perubahan' : 'Tambah Catatan'}
      </button>
      {initialNote && (
        <button 
          type="button" 
          onClick={() => onSave(null)} // Batalkan mode edit
          style={{ marginLeft: '10px', backgroundColor: '#6c757d', color: 'white' }}
        >
          Batal Edit
        </button>
      )}
    </form>
  );
};

export default NoteForm;