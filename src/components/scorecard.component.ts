
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-scorecard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white dark:bg-[#0f172a] text-[#0F172A] dark:text-white min-h-screen font-display flex flex-col" style="--color-primary: #10B981;">
      <header class="p-6 flex justify-between items-center max-w-5xl mx-auto w-full">
        <div class="font-black text-2xl tracking-tighter">NOAI <span class="text-primary font-normal">SCORECARD</span></div>
        <button class="text-sm font-bold text-slate-500 hover:text-primary">Download Certificate</button>
      </header>

      <main class="flex-grow flex items-center justify-center p-6">
        <div class="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <!-- Visual Card -->
          <div class="relative bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-[32px] p-8 shadow-2xl aspect-[3/4] md:aspect-[4/5] flex flex-col justify-between overflow-hidden">
            <!-- Background Pattern -->
            <div class="absolute inset-0 opacity-20" style="background-image: radial-gradient(#10B981 1px, transparent 1px); background-size: 20px 20px;"></div>
            
            <div class="relative z-10 flex justify-between items-start">
              <span class="material-symbols-outlined text-4xl text-primary">fingerprint</span>
              <div class="text-right">
                <div class="text-xs font-mono text-slate-400 uppercase tracking-widest">Global Rank</div>
                <div class="text-2xl font-bold">Top 5%</div>
              </div>
            </div>

            <div class="relative z-10 text-center my-8">
               <div class="inline-block relative">
                 <svg class="size-48 transform -rotate-90" viewBox="0 0 100 100">
                   <circle cx="50" cy="50" r="45" fill="none" stroke="#334155" stroke-width="6"/>
                   <circle cx="50" cy="50" r="45" fill="none" stroke="#10B981" stroke-width="6" stroke-dasharray="283" stroke-dashoffset="10" stroke-linecap="round"/>
                 </svg>
                 <div class="absolute inset-0 flex flex-col items-center justify-center">
                   <span class="text-6xl font-black">98</span>
                   <span class="text-xs font-bold text-primary uppercase tracking-wide">Excellent</span>
                 </div>
               </div>
            </div>

            <div class="relative z-10">
              <div class="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10 mb-4">
                <div class="flex justify-between text-sm mb-1">
                  <span class="text-slate-300">Biometric Confidence</span>
                  <span class="font-bold">100%</span>
                </div>
                <div class="w-full bg-slate-700 h-1.5 rounded-full"><div class="bg-primary w-full h-full rounded-full"></div></div>
              </div>
              <div class="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10">
                <div class="flex justify-between text-sm mb-1">
                  <span class="text-slate-300">Social Graph Depth</span>
                  <span class="font-bold">94%</span>
                </div>
                <div class="w-full bg-slate-700 h-1.5 rounded-full"><div class="bg-primary w-[94%] h-full rounded-full"></div></div>
              </div>
            </div>
            
            <div class="relative z-10 mt-6 text-center">
              <p class="text-[10px] text-slate-500 font-mono">ID: 8821-X92-ALPHA • VERIFIED ON CHAIN</p>
            </div>
          </div>

          <!-- Info -->
          <div class="flex flex-col gap-8">
            <div>
              <h1 class="text-4xl md:text-5xl font-black mb-4 leading-tight">Your Humanity <br>is Verified.</h1>
              <p class="text-slate-500 text-lg leading-relaxed">
                You have successfully demonstrated proof-of-humanity across all 3 vectors: Biometrics, Behavior, and Social Trust. Your content receives <span class="text-primary font-bold">Tier 1 Visibility</span> on the network.
              </p>
            </div>

            <div class="space-y-6">
              <div class="flex gap-4 items-start">
                <div class="size-10 rounded-full bg-green-100 dark:bg-green-900/20 text-green-600 flex items-center justify-center shrink-0">
                  <span class="material-symbols-outlined">check</span>
                </div>
                <div>
                  <h3 class="font-bold text-lg">Liveness Check Passed</h3>
                  <p class="text-slate-500 text-sm">3D Face map verified against stored hash.</p>
                </div>
              </div>
              <div class="flex gap-4 items-start">
                <div class="size-10 rounded-full bg-green-100 dark:bg-green-900/20 text-green-600 flex items-center justify-center shrink-0">
                  <span class="material-symbols-outlined">check</span>
                </div>
                <div>
                  <h3 class="font-bold text-lg">Behavioral Consistency</h3>
                  <p class="text-slate-500 text-sm">Keystroke dynamics match human patterns.</p>
                </div>
              </div>
              <div class="flex gap-4 items-start">
                <div class="size-10 rounded-full bg-green-100 dark:bg-green-900/20 text-green-600 flex items-center justify-center shrink-0">
                  <span class="material-symbols-outlined">check</span>
                </div>
                <div>
                  <h3 class="font-bold text-lg">Community Voucher</h3>
                  <p class="text-slate-500 text-sm">Endorsed by 5+ trusted Tier 1 members.</p>
                </div>
              </div>
            </div>

            <button class="bg-[#0F172A] dark:bg-white text-white dark:text-[#0F172A] py-4 px-8 rounded-full font-bold text-lg hover:scale-105 transition-transform w-fit shadow-xl">
              Boost Reputation
            </button>
          </div>
        </div>
      </main>
    </div>
  `
})
export class ScorecardComponent {}
