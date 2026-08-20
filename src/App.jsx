import React from 'react'; // <--- BARIS INI DITAMBAHKAN UNTUK MEMPERBAIKI REFERENCE ERROR
import { useState, useEffect } from 'react';
import NoteForm from './NoteForm.jsx'; // <--- KOMPONEN FORM
import NoteList from './NoteList.jsx'; // <--- KOMPONEN DAFTAR
import './app.css'; // Pastikan file ini ada

// 1. Fungsi untuk mendapatkan data dari Local Storage
const getInitialNotes = () => {
  const storedNotes = localStorage.getItem('notes');
  // Jika ada data, parsing JSON. Jika tidak, kembalikan array kosong.
  return storedNotes ? JSON.parse(storedNotes) : [];
};

function App() {
  // State untuk menyimpan semua catatan
  const [notes, setNotes] = useState(getInitialNotes);
  
  // State untuk menyimpan catatan yang sedang diedit (null jika tidak ada)
  const [editingNote, setEditingNote] = useState(null);

  // 2. Efek untuk menyimpan data ke Local Storage setiap kali state 'notes' berubah
  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  // ----------------------------------------------------
  // 4. Implementasi C (Create) dan U (Update) - Menggunakan satu fungsi
  // ----------------------------------------------------
  const saveNote = (newNote) => {
    // Jika ada catatan yang sedang diedit (mode EDIT)
    if (editingNote) {
      // Logic U (Update): Cari ID yang sama, ganti dengan data baru
      setNotes(notes.map(note => 
        note.id === newNote.id ? newNote : note
      ));
      setEditingNote(null); // Selesai mengedit, keluar dari mode edit
    } else {
      // Logic C (Create): Tambah catatan baru
      const noteWithId = { 
        ...newNote, 
        id: Date.now() // Berikan ID unik berdasarkan timestamp
      };
      setNotes([noteWithId, ...notes]); // Tambahkan ke depan daftar
    }
  };

  // ----------------------------------------------------
  // 5. Implementasi D (Delete)
  // ----------------------------------------------------
  const deleteNote = (id) => {
    const isConfirmed = window.confirm("Yakin ingin menghapus catatan ini?");
    if (isConfirmed) {
        // Logic D (Delete): Filter semua catatan KECUALI yang memiliki ID ini
        setNotes(notes.filter(note => note.id !== id));
    }
  };

  return (
    <div className="container" style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center', borderBottom: '3px solid #007bff', paddingBottom: '10px', color: 'white' }}>
        Aplikasi Catatan Harian
      </h1>
      
      <h3 style={{ marginTop: '20px', color: 'lightgray' }}>{editingNote ? 'Edit Catatan' : 'Tambah Catatan Baru'}</h3>
      <NoteForm 
        onSave={saveNote} 
        initialNote={editingNote} 
      />

      <hr style={{ margin: '30px 0' }} />

      <NoteList 
        notes={notes} 
        onEdit={setEditingNote} 
        onDelete={deleteNote} 
      />
      
    </div>
  );
}

export default App;