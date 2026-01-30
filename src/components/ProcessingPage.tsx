import React from 'react';
import { LayoutDashboard, Hammer } from 'lucide-react';

function ProcessingPage ({ name }: { name: string }) {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-white dark:bg-[#09090b] p-4 text-center">
      

      <div className="relative mb-8">

        <div className="w-32 h-32 bg-white dark:bg-slate-900 rounded-xl shadow-md border border-gray-100 dark:border-slate-800 flex items-center justify-center">
          <LayoutDashboard className="w-10 h-10 text-slate-400 dark:text-slate-500" />
        </div>
        

        <div className="absolute -right-4 -bottom-4 bg-blue-600 text-white p-3 rounded-full shadow-lg border-[4px] border-gray-50 dark:border-[#09090b]">
          <Hammer className="w-6 h-6" />
        </div>
      </div>


      <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
       {name} in Progress
      </h1>
      
      <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
        We are building a new experience for you. This page is currently under development and will be available soon.
      </p>

    </div>
  );
};

export default ProcessingPage;