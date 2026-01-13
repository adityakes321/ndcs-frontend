import React from 'react';
import { LayoutDashboard, Hammer } from 'lucide-react';

function ProcessingPage ({ name }: { name: string }) {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gray-50 dark:bg-[#09090b] p-4 text-center">
      

      <div className="relative mb-12">

        <div className="w-40 h-40 bg-white dark:bg-slate-900 rounded-[2rem] shadow-xl border border-gray-100 dark:border-slate-800 flex items-center justify-center">
          <LayoutDashboard className="w-20 h-20 text-slate-400 dark:text-slate-500" />
        </div>
        

        <div className="absolute -right-5 -bottom-5 bg-blue-600 text-white p-4 rounded-full shadow-lg border-[6px] border-gray-50 dark:border-[#09090b]">
          <Hammer className="w-8 h-8" />
        </div>
      </div>


      <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">
       {name} in Progress
      </h1>
      
      <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto text-xl md:text-2xl leading-relaxed">
        We are building a new experience for you. This page is currently under development and will be available soon.
      </p>

    </div>
  );
};

export default ProcessingPage;