
import React from 'react';
import { Link } from 'react-router-dom';
import { Ebook } from '../types';

interface HomePageProps {
  ebooks: Ebook[];
}

export const HomePage: React.FC<HomePageProps> = ({ ebooks }) => {
  const featuredEbooks = ebooks.slice(0, 4);

  return (
    <div className="animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-50 to-teal-50 py-16 md:py-24 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 space-y-6 text-center md:text-left z-10">
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
              Dunia Literasi untuk <span className="text-emerald-700">Bunda & Si Kecil</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-lg mx-auto md:mx-0">
              Temukan koleksi ebook gratis untuk membimbing tumbuh kembang buah hati dan mendampingi perjalanan Bunda.
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <Link
                to="/library"
                className="bg-emerald-700 hover:bg-emerald-800 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-emerald-200 transition-all transform hover:-translate-y-1"
              >
                Mulai Membaca
              </Link>
              <button className="bg-white hover:bg-gray-50 text-gray-700 px-8 py-3 rounded-full font-bold border border-gray-200 transition-all">
                Pelajari Lebih Lanjut
              </button>
            </div>
            <div className="flex items-center justify-center md:justify-start space-x-4 pt-4 text-sm text-gray-500">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map(i => (
                  <img key={i} className="w-8 h-8 rounded-full border-2 border-white" src={`https://i.pravatar.cc/100?u=${i}`} alt="user" />
                ))}
              </div>
              <span>1,200+ Bunda sudah bergabung</span>
            </div>
          </div>
          <div className="md:w-1/2 mt-12 md:mt-0 relative flex justify-center">
            <div className="relative w-72 h-96 md:w-80 md:h-[450px] bg-white rounded-2xl shadow-2xl p-4 rotate-3 z-20">
              <img src="https://picsum.photos/seed/mainbook/400/600" className="w-full h-full object-cover rounded-xl" alt="Featured Book" />
            </div>
            <div className="absolute top-10 right-10 w-64 h-80 bg-emerald-100 rounded-2xl -rotate-6 z-0 opacity-50"></div>
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Buku Terpopuler</h2>
            <p className="text-gray-500 mt-2">Pilihan terbaik untuk keluarga hari ini.</p>
          </div>
          <Link to="/library" className="text-emerald-700 font-semibold hover:underline">
            Lihat Semua <i className="fas fa-arrow-right ml-1"></i>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredEbooks.map((book) => (
            <div key={book.id} className="group bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all border border-gray-100">
              <div className="relative overflow-hidden rounded-xl aspect-[3/4] mb-4">
                <img 
                  src={book.coverUrl} 
                  alt={book.title} 
                  className="w-full h-full object-cover transition-transform group-hover:scale-105" 
                />
                <div className="absolute top-2 right-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    book.category === 'Bunda' ? 'bg-indigo-100 text-indigo-700' : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    {book.category}
                  </span>
                </div>
              </div>
              <h3 className="font-bold text-gray-900 mb-1 group-hover:text-emerald-700 line-clamp-1">{book.title}</h3>
              <p className="text-sm text-gray-500 mb-4">{book.author}</p>
              <Link 
                to={`/read/${book.id}`}
                className="block w-full text-center py-2 bg-gray-50 hover:bg-emerald-50 text-gray-700 hover:text-emerald-700 rounded-lg transition-colors text-sm font-semibold"
              >
                Baca Ebook
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Features CTA */}
      <section className="bg-emerald-800 py-12 px-4 rounded-[2rem] max-w-7xl mx-auto my-16 text-white text-center shadow-2xl shadow-emerald-100">
        <h2 className="text-3xl font-bold mb-4 text-emerald-50">Ingin Berkontribusi?</h2>
        <p className="max-w-2xl mx-auto text-emerald-100 mb-8">
          Kami terbuka untuk penulis dan illustrator yang ingin membagikan karyanya secara gratis untuk membantu Bunda di seluruh Indonesia.
        </p>
        <Link to="/admin" className="bg-white text-emerald-800 px-8 py-3 rounded-full font-bold hover:bg-emerald-50 transition-colors">
          Buka Dashboard Admin
        </Link>
      </section>
    </div>
  );
};
