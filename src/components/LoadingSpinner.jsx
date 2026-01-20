import React from 'react';

export default function LoadingSpinner({ isPageLoad = false }) {
  return (
    <div className={`flex justify-center items-center w-full ${isPageLoad ? 'min-h-[60vh]' : 'h-full py-12'}`}>
      <div 
        className="w-12 h-12 border-4 border-gray-200 border-t-ruby-brand rounded-full animate-spin"
        role="status"
        aria-label="Carregando"
      ></div>
    </div>
  );
}