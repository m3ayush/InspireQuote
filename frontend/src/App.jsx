import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './components/Navbar';
import QuoteCard from './components/QuoteCard';
import CategorySection from './components/CategorySection';
import AddQuoteModal from './components/AddQuoteModal';
import PopularQuotes from './components/PopularQuotes';
import Footer from './components/Footer';
import { getDailyQuote, getAllQuotes, createQuote, getCategories } from './services/api';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [dailyQuote, setDailyQuote] = useState(null);
  const [allQuotes, setAllQuotes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch daily quote on mount
  useEffect(() => {
    fetchDailyQuote();
    fetchAllQuotes();
    fetchCategories();
  }, []);

  // Fetch quotes when category changes
  useEffect(() => {
    if (selectedCategory !== null) {
      fetchAllQuotes({ category: selectedCategory });
    } else {
      fetchAllQuotes();
    }
  }, [selectedCategory]);

  const fetchDailyQuote = async () => {
    try {
      setLoading(true);
      const quote = await getDailyQuote();
      setDailyQuote(quote);
    } catch (error) {
      toast.error('Failed to fetch daily quote');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAllQuotes = async (filters = {}) => {
    try {
      const quotes = await getAllQuotes(filters);
      setAllQuotes(quotes);
    } catch (error) {
      console.error('Failed to fetch quotes:', error);
    }
  };

  const fetchCategories = async () => {
    try {
      const cats = await getCategories();
      setCategories(cats);
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    }
  };

  const handleAddQuote = async (quoteData) => {
    try {
      await createQuote(quoteData);
      toast.success('Quote added successfully! 🎉');
      setIsModalOpen(false);
      fetchAllQuotes();
      fetchCategories();
    } catch (error) {
      toast.error('Failed to add quote');
      console.error(error);
    }
  };

  const handleNavigate = (view) => {
    setCurrentView(view);
    if (view === 'add') {
      setIsModalOpen(true);
    }
  };

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return (
          <>
            <div className="py-16 px-4">
              <h2 className="text-4xl font-bold text-center text-gray-800 mb-8">
                Quote of the Day
              </h2>
              <QuoteCard quote={dailyQuote} onRefresh={fetchDailyQuote} />
            </div>
            <CategorySection
              categories={categories}
              onSelectCategory={setSelectedCategory}
              selectedCategory={selectedCategory}
            />
            <PopularQuotes quotes={allQuotes} />
          </>
        );
      case 'about':
        return (
          <div className="py-16 px-4 max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-gray-800 mb-8">
              About InspireQuote
            </h2>
            <div className="bg-white rounded-lg shadow-xl p-8">
              <p className="text-lg text-gray-700 mb-4">
                InspireQuote is your daily source of inspiration and motivation. We believe that the right words
                at the right time can change your perspective and fuel your ambition.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                Our collection features timeless wisdom from great thinkers, leaders, and innovators throughout
                history. Each day, discover a new quote to inspire your journey.
              </p>
              <div className="mt-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Features</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>✨ Daily random inspirational quotes</li>
                  <li>📚 Browse quotes by category</li>
                  <li>➕ Add your own favorite quotes</li>
                  <li>🔍 Search functionality</li>
                  <li>📱 Responsive design for all devices</li>
                </ul>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar onNavigate={handleNavigate} currentView={currentView} />
      {renderContent()}
      <AddQuoteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddQuote}
      />
      <Footer />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
}

export default App;
