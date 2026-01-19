
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { LibraryPage } from './pages/LibraryPage';
import { AdminPage } from './pages/AdminPage';
import { ReaderPage } from './pages/ReaderPage';
import { Ebook } from './types';

// Initial Mock Data
const INITIAL_EBOOKS: Ebook[] = [
  {
    id: '1',
    title: 'Panduan MPASI Sehat',
    author: 'dr. Sarah Sp.A',
    description: 'Buku panduan lengkap memberikan makanan pendamping ASI yang bernutrisi untuk si kecil.',
    category: 'Bunda',
    coverUrl: 'https://picsum.photos/seed/mpasi/400/600',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    createdAt: new Date().toISOString(),
    viewCount: 120
  },
  {
    id: '2',
    title: 'Kisah Kancil dan Buaya',
    author: 'Kak Seto',
    description: 'Dongeng klasik yang mengajarkan kecerdikan dan kejujuran pada anak-anak.',
    category: 'Anak',
    coverUrl: 'https://picsum.photos/seed/kancil/400/600',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    createdAt: new Date().toISOString(),
    viewCount: 450
  },
  {
    id: '3',
    title: 'Menjadi Ibu Bahagia',
    author: 'Rina Kartika',
    description: 'Self-help untuk ibu baru dalam mengelola stres dan kebahagiaan keluarga.',
    category: 'Bunda',
    coverUrl: 'https://picsum.photos/seed/happy/400/600',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    createdAt: new Date().toISOString(),
    viewCount: 89
  }
];

const App: React.FC = () => {
  const [ebooks, setEbooks] = useState<Ebook[]>(() => {
    const saved = localStorage.getItem('pustaka_ebooks');
    return saved ? JSON.parse(saved) : INITIAL_EBOOKS;
  });

  useEffect(() => {
    localStorage.setItem('pustaka_ebooks', JSON.stringify(ebooks));
  }, [ebooks]);

  const addEbook = (ebook: Ebook) => {
    setEbooks(prev => [ebook, ...prev]);
  };

  const updateEbook = (updated: Ebook) => {
    setEbooks(prev => prev.map(e => e.id === updated.id ? updated : e));
  };

  const deleteEbook = (id: string) => {
    setEbooks(prev => prev.filter(e => e.id !== id));
  };

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage ebooks={ebooks} />} />
            <Route path="/library" element={<LibraryPage ebooks={ebooks} />} />
            <Route path="/read/:id" element={<ReaderPage ebooks={ebooks} />} />
            <Route 
              path="/admin" 
              element={
                <AdminPage 
                  ebooks={ebooks} 
                  onAdd={addEbook} 
                  onUpdate={updateEbook} 
                  onDelete={deleteEbook} 
                />
              } 
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <footer className="bg-white border-t py-8 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-gray-500 text-sm">
              &copy; 2024 Pustaka Bunda & Buah Hati. Dibuat dengan cinta untuk keluarga Indonesia.
            </p>
          </div>
        </footer>
      </div>
    </HashRouter>
  );
};

export default App;
