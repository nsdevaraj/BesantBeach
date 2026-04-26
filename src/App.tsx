import React, { useState } from 'react';
import { MapPin, Search, Store, ShoppingBag, Coffee, CreditCard } from 'lucide-react';
import MapComponent from './MapComponent';
import { merchants, Category } from './merchantData';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [selectedMerchantId, setSelectedMerchantId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMerchants = merchants.filter(merchant => {
    const matchesCategory = selectedCategory === 'All' || merchant.category === selectedCategory;
    const matchesSearch = merchant.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          merchant.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col md:flex-row h-screen w-full overflow-hidden bg-slate-50 font-sans">
      {/* Sidebar */}
      <aside className="w-full md:w-96 flex-shrink-0 bg-white border-r border-slate-200 flex flex-col h-[50vh] md:h-full z-10 shadow-lg">
        {/* Header & Controls */}
        <div className="p-6 border-b border-slate-100 flex-shrink-0 space-y-4">
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center flex-shrink-0">
              <div className="w-4 h-4 bg-white rounded-full"></div>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800 tracking-tight">Pluxee Acceptor</h1>
              <p className="text-xs text-slate-500 font-medium">Besant Nagar & Surrounding (5km)</p>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search merchants..."
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Filters */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`flex-shrink-0 px-3 py-1 text-xs font-semibold rounded-full border transition-colors ${selectedCategory === 'All' ? 'bg-orange-100 text-orange-700 border-orange-200' : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'}`}
            >
              All Places
            </button>
            <button
              onClick={() => setSelectedCategory('Restaurant')}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full border transition-colors ${selectedCategory === 'Restaurant' ? 'bg-orange-100 text-orange-700 border-orange-200' : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'}`}
            >
              Restaurants
            </button>
            <button
              onClick={() => setSelectedCategory('Grocery')}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full border transition-colors ${selectedCategory === 'Grocery' ? 'bg-orange-100 text-orange-700 border-orange-200' : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'}`}
            >
              Groceries
            </button>
            <button
              onClick={() => setSelectedCategory('Cafe/Dessert')}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full border transition-colors ${selectedCategory === 'Cafe/Dessert' ? 'bg-orange-100 text-orange-700 border-orange-200' : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'}`}
            >
              Cafes
            </button>
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
          {filteredMerchants.length === 0 ? (
            <div className="text-center text-slate-500 mt-10">
              <MapPin className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No merchants found.</p>
            </div>
          ) : null}
          {filteredMerchants.map((merchant) => (
            <div
              key={merchant.id}
              onClick={() => setSelectedMerchantId(merchant.id)}
              className={`p-4 rounded-xl border bg-white shadow-sm cursor-pointer transition-colors ${selectedMerchantId === merchant.id ? 'border-orange-500 ring-1 ring-orange-500 bg-orange-50/20' : 'border-slate-100 hover:bg-slate-50'}`}
            >
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-slate-900">{merchant.name}</h3>
                <span className="text-[10px] uppercase font-bold tracking-wider text-orange-600 bg-orange-50 px-2 py-0.5 rounded ml-2 whitespace-nowrap">
                  {merchant.category.split('/')[0]}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 line-clamp-2">{merchant.address}</p>
              <div className="flex flex-wrap gap-1.5 mt-3 items-center text-[10px]">
                 {merchant.accepts.map((t, idx) => (
                  <span key={idx} className="px-2 py-0.5 bg-green-50 border border-green-100 text-green-700 rounded font-medium">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 text-center flex-shrink-0">
           <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">{filteredMerchants.length} Partners Found</p>
        </div>
      </aside>

      {/* Map Area */}
      <main className="flex-1 relative bg-slate-200 h-[50vh] md:h-full z-0 overflow-hidden">
        <MapComponent 
          merchants={filteredMerchants} 
          selectedMerchantId={selectedMerchantId} 
          onSelectMerchant={setSelectedMerchantId} 
        />
      </main>
    </div>
  );
}

