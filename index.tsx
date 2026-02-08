import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <Suspense fallback={
    <div className="min-h-screen flex flex-col items-center justify-center bg-white">
      <h1 className="font-serif text-3xl font-bold tracking-tighter mb-4">GAL DATA LABS</h1>
      <div className="h-0.5 w-16 bg-black animate-pulse"></div>
      <div className="mt-2 text-[10px] font-mono uppercase tracking-widest text-gray-500">System Loading</div>
    </div>
  }>
    <App />
  </Suspense>
);