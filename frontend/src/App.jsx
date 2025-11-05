import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './components/Navbar';
import QuoteCard from './components/QuoteCard';
import CategorySection from './components/CategorySection';
import AddQuoteModal from './components/AddQuoteModal';
import PopularQuotes from './components/PopularQuotes';
import Footer from './components/Footer';
import { getDailyQuote, getRandomQuote, getAllQuotes, createQuote, getCategories } from './services/api';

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

  const fetchRandomQuote = async () => {
    try {
      setLoading(true);
      const quote = await getRandomQuote();
      setDailyQuote(quote);
    } catch (error) {
      toast.error('Failed to fetch random quote');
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
              <div className="text-center mb-12">
                <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-3">
                  💫 Quote of the Day
                </h2>
                <p className="text-gray-700 text-lg font-medium">Start your day with inspiration</p>
              </div>
              <QuoteCard quote={dailyQuote} onRefresh={fetchRandomQuote} />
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
          <div className="py-16 px-4 max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-3">
                💡 About InspireQuote
              </h2>
              <p className="text-gray-700 text-lg font-medium">Empowering minds with timeless wisdom</p>
            </div>
            <div className="bg-white rounded-3xl shadow-2xl p-10 border border-gray-200">
              <p className="text-xl text-gray-700 mb-6 leading-relaxed">
                InspireQuote is your daily source of inspiration and motivation. We believe that the right words
                at the right time can change your perspective and fuel your ambition.
              </p>
              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                Our collection features timeless wisdom from great thinkers, leaders, and innovators throughout
                history. Each day, discover a new quote to inspire your journey.
              </p>
              <div className="mt-10">
                <h3 className="text-3xl font-bold text-gray-900 mb-6">🌟 Features</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <span className="text-3xl">✨</span>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Daily Inspiration</h4>
                      <p className="text-gray-700 text-sm">Random inspirational quotes every day</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <span className="text-3xl">📚</span>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Browse by Category</h4>
                      <p className="text-gray-700 text-sm">Filter quotes by your favorite topics</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <span className="text-3xl">➕</span>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Add Your Quotes</h4>
                      <p className="text-gray-700 text-sm">Contribute your favorite quotes</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <span className="text-3xl">📱</span>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Fully Responsive</h4>
                      <p className="text-gray-700 text-sm">Perfect on all devices</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-300/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary-300/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-accent-300/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>
      
      <div className="relative z-10">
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
          theme="colored"
        />
      </div>
    </div>
  );
}

export default App;
