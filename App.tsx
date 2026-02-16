
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ImageTool from './components/ImageTool';
import ContentSection from './components/ContentSection';
import { PageType } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>('home');

  // Handle Hash Routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageType;
      if (['home', 'about', 'privacy', 'terms', 'disclaimer', 'contact'].includes(hash)) {
        setCurrentPage(hash);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Run once on load

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const setPage = (page: PageType) => {
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <ImageTool />
            {/* SEO Content on Home */}
            <section className="py-20 bg-gray-100">
              <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="text-center p-8 bg-white rounded-3xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <i className="fa-solid fa-image text-2xl"></i>
                  </div>
                  <h3 className="text-xl font-bold mb-3">Upload Image</h3>
                  <p className="text-gray-600">Simply drag and drop any UI screenshot. We support multiple formats including PNG, JPEG, and WebP.</p>
                </div>
                <div className="text-center p-8 bg-white rounded-3xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <i className="fa-solid fa-brain text-2xl"></i>
                  </div>
                  <h3 className="text-xl font-bold mb-3">AI Processing</h3>
                  <p className="text-gray-600">Our Gemini-powered AI analyzes the structure, styles, and elements of your image to understand the UI layout.</p>
                </div>
                <div className="text-center p-8 bg-white rounded-3xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <i className="fa-solid fa-code text-2xl"></i>
                  </div>
                  <h3 className="text-xl font-bold mb-3">Instant Code</h3>
                  <p className="text-gray-600">Receive semantic HTML, Tailwind CSS classes, and vanilla JavaScript in seconds, ready to be deployed.</p>
                </div>
              </div>
            </section>
          </>
        );
      case 'contact':
        return (
          <div className="py-20 px-4 max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-16 text-center">
              <h2 className="text-4xl font-extrabold text-gray-900 mb-6">Get in Touch</h2>
              <p className="text-xl text-gray-600 mb-10">Have questions or feedback? We'd love to hear from you!</p>
              
              <form className="space-y-6 text-left max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                  <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" placeholder="How can we help?"></textarea>
                </div>
                <button className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg">Send Message</button>
              </form>

              <div className="mt-16 flex flex-wrap justify-center gap-8">
                <div className="flex items-center space-x-2 text-gray-600">
                  <i className="fa-solid fa-envelope text-indigo-500"></i>
                  <span>support@image2code.app</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <i className="fa-solid fa-location-dot text-indigo-500"></i>
                  <span>San Francisco, CA</span>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return <ContentSection type={currentPage as any} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col pt-16">
      <Header currentPage={currentPage} setPage={setPage} />
      
      <main className="flex-grow">
        {renderContent()}
      </main>

      <Footer setPage={setPage} />
      
      {/* Floating Action Button for Support / AdSense placeholder */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:block">
        <button className="bg-white text-gray-900 p-4 rounded-full shadow-2xl border border-gray-100 flex items-center space-x-2 hover:bg-gray-50 transition-all">
          <i className="fa-solid fa-circle-question text-indigo-600 text-xl"></i>
          <span className="font-semibold pr-2">Help</span>
        </button>
      </div>
    </div>
  );
};

export default App;
