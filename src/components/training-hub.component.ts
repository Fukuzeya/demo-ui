
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-training-hub',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-[#F8FAFC] dark:bg-[#0F172A] text-[#0F172A] dark:text-white font-display antialiased min-h-screen flex flex-col" style="--color-primary: #8b5cf6;">
      <header class="bg-white dark:bg-[#1E293B] border-b border-[#E2E8F0] dark:border-[#334155] px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div class="flex items-center gap-3">
          <span class="material-symbols-outlined text-primary text-3xl">school</span>
          <h1 class="text-xl font-bold">Training Hub</h1>
        </div>
        <div class="flex items-center gap-4 text-sm font-medium">
          <div class="flex flex-col items-end">
             <span>Level 3 Certified</span>
             <div class="w-24 h-1.5 bg-slate-100 rounded-full mt-1"><div class="bg-primary w-3/4 h-full rounded-full"></div></div>
          </div>
        </div>
      </header>

      <main class="max-w-6xl mx-auto w-full px-6 py-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
           <div class="col-span-1 md:col-span-2 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl p-8 text-white flex flex-col justify-center relative overflow-hidden">
             <div class="absolute right-0 top-0 opacity-10 transform translate-x-10 -translate-y-10"><span class="material-symbols-outlined text-[200px]">auto_stories</span></div>
             <div class="relative z-10">
               <span class="bg-white/20 text-white text-xs font-bold px-2 py-1 rounded mb-4 inline-block">Recommended</span>
               <h2 class="text-3xl font-black mb-2">Spotting Deepfakes V2</h2>
               <p class="text-indigo-100 max-w-md mb-6">Advanced techniques for identifying GAN-generated artifacts in video streams. Required for Level 4 clearance.</p>
               <button class="bg-white text-indigo-600 px-6 py-2.5 rounded-lg font-bold shadow-lg hover:bg-indigo-50 transition-colors">Start Module</button>
             </div>
           </div>
           
           <div class="bg-white dark:bg-[#1E293B] rounded-2xl p-6 border border-[#E2E8F0] dark:border-[#334155] shadow-sm flex flex-col">
             <h3 class="font-bold text-lg mb-4">Daily Challenge</h3>
             <div class="flex-1 flex items-center justify-center bg-slate-50 dark:bg-[#0F172A] rounded-xl border border-dashed border-slate-300 dark:border-slate-700 mb-4 relative">
               <span class="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">LIVE</span>
               <img src="https://picsum.photos/seed/ai/300/200" class="opacity-50 grayscale" alt="Challenge">
               <button class="absolute bg-primary text-white px-4 py-2 rounded-full font-bold shadow-md hover:scale-105 transition-transform">Identify Real vs AI</button>
             </div>
             <p class="text-xs text-center text-slate-500">Earn 5 ROO for correct streak</p>
           </div>
        </div>

        <h3 class="font-bold text-xl mb-4">Core Curriculum</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="bg-white dark:bg-[#1E293B] rounded-xl border border-[#E2E8F0] dark:border-[#334155] overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
            <div class="h-32 bg-slate-200 dark:bg-slate-700 relative">
               <div class="absolute inset-0 flex items-center justify-center text-slate-400"><span class="material-symbols-outlined text-5xl">fingerprint</span></div>
               <div class="absolute bottom-0 left-0 h-1 bg-green-500 w-full"></div>
            </div>
            <div class="p-4">
              <h4 class="font-bold mb-1">Biometric Security</h4>
              <p class="text-xs text-slate-500 mb-3">Completed • Score 98%</p>
              <button class="text-xs font-bold text-slate-400 hover:text-primary uppercase">Review</button>
            </div>
          </div>
          
          <div class="bg-white dark:bg-[#1E293B] rounded-xl border border-[#E2E8F0] dark:border-[#334155] overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
            <div class="h-32 bg-slate-200 dark:bg-slate-700 relative">
               <div class="absolute inset-0 flex items-center justify-center text-slate-400"><span class="material-symbols-outlined text-5xl">key</span></div>
               <div class="absolute bottom-0 left-0 h-1 bg-primary w-1/2"></div>
            </div>
            <div class="p-4">
              <h4 class="font-bold mb-1">Key Management</h4>
              <p class="text-xs text-slate-500 mb-3">In Progress • 50%</p>
              <button class="text-xs font-bold text-primary uppercase">Resume</button>
            </div>
          </div>

          <div class="bg-white dark:bg-[#1E293B] rounded-xl border border-[#E2E8F0] dark:border-[#334155] overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
            <div class="h-32 bg-slate-200 dark:bg-slate-700 relative">
               <div class="absolute inset-0 flex items-center justify-center text-slate-400"><span class="material-symbols-outlined text-5xl">policy</span></div>
            </div>
            <div class="p-4">
              <h4 class="font-bold mb-1">NOAI Constitution</h4>
              <p class="text-xs text-slate-500 mb-3">Not Started</p>
              <button class="text-xs font-bold text-primary uppercase">Start</button>
            </div>
          </div>

           <div class="bg-white dark:bg-[#1E293B] rounded-xl border border-[#E2E8F0] dark:border-[#334155] overflow-hidden hover:shadow-md transition-shadow cursor-pointer opacity-75">
            <div class="h-32 bg-slate-100 dark:bg-slate-800 relative">
               <div class="absolute inset-0 flex items-center justify-center text-slate-300"><span class="material-symbols-outlined text-5xl">lock</span></div>
            </div>
            <div class="p-4">
              <h4 class="font-bold mb-1 text-slate-500">Advanced Forensics</h4>
              <p class="text-xs text-slate-400 mb-3">Locked (Requires Lvl 4)</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  `
})
export class TrainingHubComponent {}
