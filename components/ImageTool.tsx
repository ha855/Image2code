
import React, { useState, useRef } from 'react';
import { convertImageToCode } from '../services/geminiService';

const ImageTool: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [code, setCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setCode(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleConvert = async () => {
    if (!image) return;
    setLoading(true);
    setError(null);
    try {
      const result = await convertImageToCode(image);
      setCode(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (code) {
      navigator.clipboard.writeText(code);
      alert("Code copied to clipboard!");
    }
  };

  return (
    <section className="py-12 px-4 max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Image<span className="text-indigo-600">2</span>Code
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Upload any screenshot of a website or app UI and get production-ready HTML, CSS, and JS code in seconds.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left: Upload Area */}
        <div className="space-y-6">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className={`relative border-2 border-dashed rounded-3xl p-8 flex flex-col items-center justify-center transition-all cursor-pointer bg-white group hover:border-indigo-400 ${
              image ? 'border-indigo-200 shadow-sm' : 'border-gray-300 py-20'
            }`}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              className="hidden" 
              accept="image/*" 
            />
            
            {!image ? (
              <>
                <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <i className="fa-solid fa-cloud-arrow-up text-2xl"></i>
                </div>
                <p className="text-lg font-semibold text-gray-700">Click to upload image</p>
                <p className="text-gray-400 text-sm mt-1">Supports PNG, JPG, WEBP</p>
              </>
            ) : (
              <div className="w-full">
                <img src={image} alt="Upload preview" className="rounded-xl max-h-96 w-full object-contain mx-auto" />
                <div className="mt-4 flex justify-center">
                  <button 
                    onClick={(e) => { e.stopPropagation(); setImage(null); setCode(null); }}
                    className="text-red-500 text-sm font-medium hover:underline"
                  >
                    Remove Image
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={handleConvert}
            disabled={!image || loading}
            className={`w-full py-4 rounded-2xl text-lg font-bold transition-all shadow-xl flex items-center justify-center space-x-2 ${
              !image || loading 
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95'
            }`}
          >
            {loading ? (
              <>
                <i className="fa-solid fa-circle-notch fa-spin mr-2"></i>
                <span>Analyzing UI...</span>
              </>
            ) : (
              <>
                <i className="fa-solid fa-wand-magic-sparkles mr-2"></i>
                <span>Generate Code</span>
              </>
            )}
          </button>
          
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm flex items-start space-x-2">
              <i className="fa-solid fa-triangle-exclamation mt-1"></i>
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Right: Code Output */}
        <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl min-h-[500px] flex flex-col border border-slate-800">
          <div className="bg-slate-800/50 px-6 py-4 flex justify-between items-center border-b border-slate-700">
            <div className="flex space-x-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
            </div>
            <div className="text-slate-400 text-xs font-mono uppercase tracking-widest">Output Code</div>
            {code && (
              <button 
                onClick={copyToClipboard}
                className="text-indigo-400 hover:text-white transition-colors text-sm flex items-center bg-indigo-500/10 px-2 py-1 rounded"
              >
                <i className="fa-regular fa-copy mr-1.5"></i> Copy
              </button>
            )}
          </div>
          
          <div className="p-6 flex-grow overflow-auto">
            {!code && !loading && (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-4">
                <i className="fa-solid fa-code text-4xl opacity-20"></i>
                <p className="text-sm font-mono italic">Upload an image to see magic happen...</p>
              </div>
            )}
            
            {loading && (
              <div className="space-y-3">
                <div className="h-4 bg-slate-800 rounded w-3/4 animate-pulse"></div>
                <div className="h-4 bg-slate-800 rounded w-full animate-pulse delay-75"></div>
                <div className="h-4 bg-slate-800 rounded w-5/6 animate-pulse delay-150"></div>
                <div className="h-4 bg-slate-800 rounded w-2/3 animate-pulse delay-200"></div>
              </div>
            )}

            {code && (
              <pre className="text-emerald-400 font-mono text-sm leading-relaxed whitespace-pre-wrap">
                {code}
              </pre>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageTool;
