
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Ebook } from '../types';

interface ReaderPageProps {
  ebooks: Ebook[];
}

export const ReaderPage: React.FC<ReaderPageProps> = ({ ebooks }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [book, setBook] = useState<Ebook | null>(null);

  useEffect(() => {
    const found = ebooks.find(e => e.id === id);
    if (!found) {
      navigate('/library');
    } else {
      setBook(found);
    }
  }, [id, ebooks, navigate]);

  if (!book) return null;

  return (
    <div className="fixed inset-0 bg-gray-900 z-[60] flex flex-col">
      {/* Reader Header */}
      <div className="bg-gray-800 text-white px-4 h-14 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full hover:bg-gray-700 flex items-center justify-center transition-colors"
          >
            <i className="fas fa-arrow-left"></i>
          </button>
          <div>
            <h1 className="text-sm font-bold line-clamp-1">{book.title}</h1>
            <p className="text-[10px] text-gray-400">{book.author}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline text-xs bg-emerald-900/50 px-3 py-1 rounded-full text-emerald-400 font-bold uppercase tracking-widest border border-emerald-800">
            Mode Membaca
          </span>
          <button 
            className="w-10 h-10 rounded-full hover:bg-gray-700 flex items-center justify-center text-emerald-400"
            title="Sukai"
          >
            <i className="fas fa-heart"></i>
          </button>
        </div>
      </div>

      {/* PDF View Container */}
      <div className="flex-grow bg-gray-700 overflow-hidden relative">
        <iframe
          src={`${book.fileUrl}#toolbar=0`}
          className="w-full h-full border-none"
          title={book.title}
        ></iframe>
        
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center bg-gray-900/10">
          <div className="animate-pulse text-gray-400 text-sm">
            Memuat Ebook...
          </div>
        </div>
      </div>

      {/* Reader Footer Controls */}
      <div className="bg-gray-800 border-t border-gray-700 px-4 h-14 flex items-center justify-center text-gray-400 text-xs gap-8">
        <button className="hover:text-white flex items-center gap-2 transition-colors">
          <i className="fas fa-chevron-left"></i> Sebelumnya
        </button>
        <span className="bg-gray-900 px-4 py-1 rounded-full text-emerald-500 font-medium">Halaman 1 / 10</span>
        <button className="hover:text-white flex items-center gap-2 transition-colors">
          Selanjutnya <i className="fas fa-chevron-right"></i>
        </button>
      </div>
    </div>
  );
};
