
import React from 'react';
import { FOOTER_NAV } from '../constants';
import { PageType } from '../types';

interface FooterProps {
  setPage: (page: PageType) => void;
}

const Footer: React.FC<FooterProps> = ({ setPage }) => {
  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-6 cursor-pointer" onClick={() => setPage('home')}>
              <div className="bg-indigo-600 text-white w-8 h-8 rounded-md flex items-center justify-center font-bold text-lg mr-2">I<sup>2</sup>C</div>
              <span className="text-xl font-bold text-gray-900">Image2Code</span>
            </div>
            <p className="text-gray-600 mb-6 max-w-sm">
              Empowering designers and developers to build faster by automating the transition from visual concepts to functional code.
            </p>
            <div className="flex space-x-5">
              <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors"><i className="fa-brands fa-twitter text-xl"></i></a>
              <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors"><i className="fa-brands fa-github text-xl"></i></a>
              <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors"><i className="fa-brands fa-linkedin text-xl"></i></a>
            </div>
          </div>
          
          <div>
            <h3 className="text-gray-900 font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><button onClick={() => setPage('home')} className="text-gray-600 hover:text-indigo-600 text-sm">Convert Image</button></li>
              <li><button onClick={() => setPage('about')} className="text-gray-600 hover:text-indigo-600 text-sm">Our Mission</button></li>
              <li><button onClick={() => setPage('contact')} className="text-gray-600 hover:text-indigo-600 text-sm">Get Help</button></li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-900 font-bold mb-4">Legal</h3>
            <ul className="space-y-2">
              {FOOTER_NAV.map(item => (
                <li key={item.id}>
                  <button 
                    onClick={() => setPage(item.id)} 
                    className="text-gray-600 hover:text-indigo-600 text-sm"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-100 pt-8 text-center">
          <p className="text-gray-500 text-sm italic mb-2">Developed with AI Excellence for the modern web.</p>
          <p className="text-gray-400 text-xs">
            &copy; {new Date().getFullYear()} Image2Code. All rights reserved. 
            <br className="md:hidden" /> Optimized for Google AdSense & SEO.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
