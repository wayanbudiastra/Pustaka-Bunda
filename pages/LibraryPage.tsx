
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Ebook, Category } from '../types';

interface LibraryPageProps {
  ebooks: Ebook[];
}

export const LibraryPage: React.FC<LibraryPageProps> = ({ ebooks }) => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category | 'Semua'>('Semua');

  const filteredEbooks = useMemo(() => {
    return ebooks.filter(book => {
      const matchesSearch = book.title.toLowerCase().includes(search.toLowerCase()) || 
                           book.author.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === 'Semua' || book.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [ebooks, search, activeCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Jelajahi Perpustakaan</h1>
        <p className="text-gray-500 max-w-xl">Temukan ratusan koleksi ebook berkualitas untuk menunjang parenting dan kebahagiaan anak.</p>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-10">
        <div className="flex-grow relative">
          <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input 
            type="text" 
            placeholder="Cari judul buku atau nama penulis..."
            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 outline-none transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex bg-white p-1 rounded-xl border border-gray-200 shadow-sm overflow-x-auto whitespace-nowrap">
          {['Semua', 'Bunda', 'Anak'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as any)}
              className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeCategory === cat 
                  ? 'bg-emerald-700 text-white shadow-md' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filteredEbooks.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredEbooks.map((book) => (
            <div key={book.id} className="group bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col">
              <div className="relative overflow-hidden rounded-xl aspect-[3/4] mb-4">
                <img 
                  src={book.coverUrl} 
                  alt={book.title} 
                  className="w-full h-full object-cover transition-transform group-hover:scale-105" 
                />
                <div className="absolute bottom-2 left-2 flex gap-1">
                   <span className="bg-white/90 backdrop-blur-sm text-gray-700 text-[10px] font-bold px-2 py-1 rounded">
                    <i className="fas fa-eye mr-1 text-emerald-600"></i> {book.viewCount}
                   </span>
                </div>
              </div>
              <div className="flex-grow">
                <span className={`text-[10px] font-bold uppercase tracking-wider mb-1 block ${
                  book.category === 'Bunda' ? 'text-indigo-600' : 'text-emerald-700'
                }`}>
                  {book.category}
                </span>
                <h3 className="font-bold text-gray-900 mb-1 group-hover:text-emerald-700 line-clamp-2 leading-tight">
                  {book.title}
                </h3>
                <p className="text-sm text-gray-500 mb-4">{book.author}</p>
              </div>
              <Link 
                to={`/read/${book.id}`}
                className="w-full text-center py-2.5 bg-emerald-50 hover:bg-emerald-700 text-emerald-800 hover:text-white rounded-lg transition-all text-sm font-bold mt-2"
              >
                Baca Sekarang
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-white rounded-3xl border-2 border-dashed border-gray-200">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-book-open text-gray-300 text-3xl"></i>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-1">Buku tidak ditemukan</h3>
          <p className="text-gray-500">Coba gunakan kata kunci pencarian atau kategori lain.</p>
          <button 
            onClick={() => {setSearch(''); setActiveCategory('Semua');}}
            className="mt-6 text-emerald-700 font-bold underline"
          >
            Reset Pencarian
          </button>
        </div>
      )}
    </div>
  );
};
