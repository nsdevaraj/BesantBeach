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
    <div className="flex flex-col h-screen overflow-hidden bg-gray-50 text-gray-900 font-sans">
      {/* Header */}
      <header className="bg-blue-600 text-white px-6 py-4 shadow-md z-10 flex-shrink-0">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <CreditCard className="w-8 h-8 text-white" />
            <div>
              <h1 className="text-xl font-bold tracking-tight">Pluxee/Sodexo Acceptor</h1>
              <p className="text-blue-100 text-sm">Besant Nagar, Chennai</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col md:flex-row overflow-hidden max-w-[1600px] w-full mx-auto">
        
        {/* Sidebar */}
        <aside className="w-full md:w-[400px] flex-shrink-0 bg-white border-r border-gray-200 flex flex-col h-[50vh] md:h-full z-10 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
          {/* Controls */}
          <div className="p-4 border-b border-gray-100 space-y-4">
            {/* Search */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search restaurants, cafes..."
                className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Filters */}
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
              <button
                onClick={() => setSelectedCategory('All')}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${selectedCategory === 'All' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                All Places
              </button>
              <button
                onClick={() => setSelectedCategory('Restaurant')}
                className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${selectedCategory === 'Restaurant' ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                <Store className="w-3.5 h-3.5" />
                Restaurants
              </button>
              <button
                onClick={() => setSelectedCategory('Grocery')}
                className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${selectedCategory === 'Grocery' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                Groceries
              </button>
              <button
                onClick={() => setSelectedCategory('Cafe/Dessert')}
                className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${selectedCategory === 'Cafe/Dessert' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                <Coffee className="w-3.5 h-3.5" />
                Cafes
              </button>
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {filteredMerchants.length === 0 ? (
              <div className="text-center text-gray-500 mt-10">
                <MapPin className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p>No merchants found.</p>
              </div>
            ) : null}
            {filteredMerchants.map((merchant) => (
              <div
                key={merchant.id}
                onClick={() => setSelectedMerchantId(merchant.id)}
                className={`bg-white border rounded-xl p-4 cursor-pointer transition-all ${selectedMerchantId === merchant.id ? 'border-blue-500 ring-1 ring-blue-500 shadow-md transform -translate-y-0.5' : 'border-gray-200 hover:border-blue-300 hover:shadow-sm'}`}
              >
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-gray-900">{merchant.name}</h3>
                  {merchant.category === 'Restaurant' && <Store className="w-4 h-4 text-orange-500" />}
                  {merchant.category === 'Grocery' && <ShoppingBag className="w-4 h-4 text-green-600" />}
                  {merchant.category === 'Cafe/Dessert' && <Coffee className="w-4 h-4 text-purple-600" />}
                </div>
                <p className="text-sm text-gray-500 line-clamp-2 mb-3">{merchant.address}</p>
                <div className="flex flex-wrap gap-1.5">
                  {merchant.accepts.map((t, idx) => (
                    <span key={idx} className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded-md font-medium border border-blue-100">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Map Area */}
        <section className="flex-1 bg-gray-200 relative h-[50vh] md:h-full z-0 p-0 md:p-3">
          <MapComponent 
            merchants={filteredMerchants} 
            selectedMerchantId={selectedMerchantId} 
            onSelectMerchant={setSelectedMerchantId} 
          />
        </section>

      </main>
    </div>
  );
}

