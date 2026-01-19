
import React, { useState } from 'react';
import { Ebook, Category } from '../types';
import { GoogleGenAI, Type } from "@google/genai";

interface AdminPageProps {
  ebooks: Ebook[];
  onAdd: (book: Ebook) => void;
  onUpdate: (book: Ebook) => void;
  onDelete: (id: string) => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({ ebooks, onAdd, onUpdate, onDelete }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Ebook | null>(null);
  const [isAiProcessing, setIsAiProcessing] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    description: '',
    category: 'Bunda' as Category,
    coverUrl: '',
    fileUrl: ''
  });

  const handleOpenAdd = () => {
    setEditingBook(null);
    setFormData({
      title: '',
      author: '',
      description: '',
      category: 'Bunda',
      coverUrl: '',
      fileUrl: ''
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (book: Ebook) => {
    setEditingBook(book);
    setFormData({
      title: book.title,
      author: book.author,
      description: book.description,
      category: book.category,
      coverUrl: book.coverUrl,
      fileUrl: book.fileUrl
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingBook) {
      onUpdate({ ...editingBook, ...formData });
    } else {
      const newBook: Ebook = {
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString(),
        viewCount: 0
      };
      onAdd(newBook);
    }
    setIsModalOpen(false);
  };

  const generateAIdescription = async () => {
    if (!formData.title) return alert('Masukkan judul dulu!');
    
    setIsAiProcessing(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Tuliskan deskripsi pemasaran yang menarik dan singkat (maksimal 150 kata) untuk buku dengan judul "${formData.title}" kategori "${formData.category}". Tujuannya untuk menarik minat pembaca di platform perpustakaan digital Ibu dan Anak.`,
      });
      
      const text = response.text || '';
      setFormData(prev => ({ ...prev, description: text }));
    } catch (err) {
      console.error(err);
      alert('Gagal menghasilkan deskripsi AI.');
    } finally {
      setIsAiProcessing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Admin</h1>
          <p className="text-gray-500">Kelola koleksi ebook perpustakaan digital.</p>
        </div>
        <button 
          onClick={handleOpenAdd}
          className="bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-emerald-100 transition-all"
        >
          <i className="fas fa-plus"></i> Tambah Buku
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">Informasi Buku</th>
                <th className="px-6 py-4">Kategori</th>
                <th className="px-6 py-4">Tgl. Unggah</th>
                <th className="px-6 py-4">Statistik</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {ebooks.map((book) => (
                <tr key={book.id} className="hover:bg-emerald-50/20 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={book.coverUrl} className="w-10 h-14 object-cover rounded shadow-sm" alt="" />
                      <div>
                        <div className="font-bold text-gray-900 line-clamp-1">{book.title}</div>
                        <div className="text-xs text-gray-500">{book.author}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      book.category === 'Bunda' ? 'bg-indigo-100 text-indigo-700' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {book.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {new Date(book.createdAt).toLocaleDateString('id-ID')}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-xs font-semibold text-gray-600">
                      <i className="fas fa-eye mr-1 text-emerald-400"></i> {book.viewCount} views
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button 
                      onClick={() => handleOpenEdit(book)}
                      className="text-emerald-700 hover:text-emerald-900 p-2 rounded-lg hover:bg-emerald-50"
                    >
                      <i className="fas fa-edit"></i>
                    </button>
                    <button 
                      onClick={() => { if(confirm('Hapus buku ini?')) onDelete(book.id) }}
                      className="text-red-600 hover:text-red-800 p-2 rounded-lg hover:bg-red-50"
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-emerald-900/30 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
              <h2 className="text-2xl font-bold text-emerald-900">{editingBook ? 'Edit Ebook' : 'Tambah Ebook Baru'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Judul Buku</label>
                  <input 
                    required
                    type="text" 
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    placeholder="Contoh: MPASI Cerdas"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Penulis</label>
                  <input 
                    required
                    type="text" 
                    value={formData.author}
                    onChange={(e) => setFormData({...formData, author: e.target.value})}
                    placeholder="Nama Penulis"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                   <label className="text-sm font-bold text-gray-700">Deskripsi</label>
                   <button 
                    type="button"
                    onClick={generateAIdescription}
                    disabled={isAiProcessing}
                    className="text-[10px] bg-emerald-50 text-emerald-800 font-bold px-3 py-1 rounded-full hover:bg-emerald-100 disabled:opacity-50 transition-all flex items-center gap-1 border border-emerald-100"
                   >
                     {isAiProcessing ? (
                       <><i className="fas fa-spinner fa-spin"></i> Memproses...</>
                     ) : (
                       <><i className="fas fa-magic"></i> Generate AI</>
                     )}
                   </button>
                </div>
                <textarea 
                  required
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                  placeholder="Ceritakan tentang buku ini..."
                ></textarea>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Kategori</label>
                  <select 
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value as Category})}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Bunda">Bunda</option>
                    <option value="Anak">Anak</option>
                    <option value="Umum">Umum</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Cover URL</label>
                  <input 
                    required
                    type="url" 
                    value={formData.coverUrl}
                    onChange={(e) => setFormData({...formData, coverUrl: e.target.value})}
                    placeholder="https://images.com/cover.jpg"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">PDF File URL</label>
                <div className="flex gap-2">
                   <input 
                    required
                    type="url" 
                    value={formData.fileUrl}
                    onChange={(e) => setFormData({...formData, fileUrl: e.target.value})}
                    placeholder="https://storage.com/book.pdf"
                    className="flex-grow px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <div className="relative group">
                    <input 
                      type="file" 
                      accept=".pdf"
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      title="Simulasi Upload"
                      onChange={(e) => {
                        alert('Dalam versi demo ini, silakan gunakan URL publik atau Cloudinary Link.');
                      }}
                    />
                    <button type="button" className="px-4 py-2.5 bg-gray-100 text-gray-600 rounded-xl group-hover:bg-emerald-50 group-hover:text-emerald-700 transition-colors">
                      <i className="fas fa-upload"></i>
                    </button>
                  </div>
                </div>
                <p className="text-[10px] text-gray-400 italic">Disarankan menggunakan link dari Cloudinary atau S3 bucket.</p>
              </div>

              <div className="pt-4 flex gap-4">
                <button 
                  type="submit"
                  className="flex-grow bg-emerald-700 text-white font-bold py-3 rounded-xl hover:bg-emerald-800 shadow-lg shadow-emerald-100 transition-all"
                >
                  {editingBook ? 'Simpan Perubahan' : 'Terbitkan Sekarang'}
                </button>
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-8 py-3 bg-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-200 transition-all"
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
