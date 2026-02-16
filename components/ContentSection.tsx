
import React from 'react';
import { SEO_CONTENT } from '../constants';
import { PageType } from '../types';

interface ContentSectionProps {
  type: Exclude<PageType, 'home' | 'contact'>;
}

const ContentSection: React.FC<ContentSectionProps> = ({ type }) => {
  const content = SEO_CONTENT[type];

  return (
    <div className="py-20 px-4 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white rounded-3xl shadow-xl p-8 md:p-16 border border-gray-100">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-8 border-b border-indigo-100 pb-4">
          {content.title}
        </h2>
        <div className="prose prose-indigo prose-lg text-gray-600 leading-relaxed space-y-6">
          {'description' in content && (
            <p className="text-xl text-indigo-900 font-medium italic bg-indigo-50 p-6 rounded-2xl border-l-4 border-indigo-500">
              {content.description}
            </p>
          )}
          <div className="whitespace-pre-wrap">
            {content.content}
          </div>
          
          <div className="mt-12 p-6 bg-gray-50 rounded-2xl">
            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">Why users choose us:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3 text-gray-700">
                <i className="fa-solid fa-bolt text-indigo-500"></i>
                <span>Lightning fast conversion</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-700">
                <i className="fa-solid fa-shield-check text-indigo-500"></i>
                <span>Privacy-first architecture</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-700">
                <i className="fa-solid fa-microchip text-indigo-500"></i>
                <span>Advanced Gemini AI models</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-700">
                <i className="fa-solid fa-mobile-screen text-indigo-500"></i>
                <span>Responsive code by default</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentSection;
