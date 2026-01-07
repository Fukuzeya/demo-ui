
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-staking',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-[#f8f7f5] dark:bg-[#1a1a1a] text-[#0f172a] font-display min-h-screen flex flex-col" style="--color-primary: #f59f0a;">
      <header class="sticky top-0 z-50 bg-white border-b border-[#E2E8F0] shadow-sm">
        <div class="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="size-8 bg-[#0f172a] text-white rounded flex items-center justify-center"><span class="material-symbols-outlined text-xl">security</span></div>
            <h1 class="text-xl font-bold tracking-tight text-[#0f172a]">NOAI</h1>
          </div>
          <div class="flex items-center gap-4">
            <button class="bg-[#0f172a] hover:bg-slate-800 text-white text-sm font-semibold h-9 px-4 rounded transition-colors flex items-center gap-2">
              <span class="material-symbols-outlined text-[18px]">account_balance_wallet</span> <span>0x84...9a2</span>
            </button>
          </div>
        </div>
      </header>

      <main class="flex-grow w-full max-w-[1280px] mx-auto px-6 py-8">
        <div class="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 class="text-3xl font-bold text-[#0f172a] tracking-tight">Staking & Reputation</h2>
            <p class="text-slate-500 mt-1 max-w-2xl">Lock your RooCoin to validate your humanity, earn yields, and gain visibility priority.</p>
          </div>
          <div class="flex items-center gap-2 text-sm font-medium text-slate-500 bg-white border border-[#E2E8F0] px-3 py-1.5 rounded shadow-sm">
            <span class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Network Status: Operational
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div class="lg:col-span-8 flex flex-col gap-6">
            <!-- Stats -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div class="bg-white p-5 rounded border border-[#E2E8F0] shadow-sm flex flex-col justify-between h-32 relative overflow-hidden group">
                <p class="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Locked Value</p>
                <div>
                  <p class="text-2xl font-bold text-[#0f172a] font-mono">12,450 <span class="text-primary text-base align-middle">ROC</span></p>
                  <div class="flex items-center gap-1 text-xs font-medium text-green-600 mt-1"><span class="material-symbols-outlined text-[14px]">trending_up</span> <span>+250 ROC (Last 30d)</span></div>
                </div>
              </div>
              <div class="bg-white p-5 rounded border border-[#E2E8F0] shadow-sm flex flex-col justify-between h-32 relative overflow-hidden group">
                <p class="text-xs font-semibold text-slate-500 uppercase tracking-wider">Current APY</p>
                <div><p class="text-2xl font-bold text-[#0f172a] font-mono">5.2%</p><p class="text-xs text-slate-400 mt-1">Variable rate based on network trust</p></div>
              </div>
              <div class="bg-white p-5 rounded border border-[#E2E8F0] shadow-sm flex flex-col justify-between h-32 relative overflow-hidden group">
                <p class="text-xs font-semibold text-slate-500 uppercase tracking-wider">Reputation Score</p>
                <div><p class="text-2xl font-bold text-[#0f172a] font-mono">850 <span class="text-sm font-normal text-slate-400">/ 1000</span></p><div class="flex items-center gap-1 text-xs font-medium text-primary mt-1"><span class="material-symbols-outlined text-[14px] fill">stars</span> <span>High Trust Level</span></div></div>
              </div>
            </div>

            <!-- Staking Manager -->
            <div class="bg-white rounded border border-[#E2E8F0] shadow-sm overflow-hidden flex flex-col">
              <div class="border-b border-[#E2E8F0] bg-slate-50 px-6 py-4 flex items-center justify-between">
                <h3 class="font-bold text-[#0f172a] flex items-center gap-2"><span class="material-symbols-outlined text-slate-400">tune</span> Staking Manager</h3>
              </div>
              <div class="p-6 md:p-8 flex flex-col gap-8">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div class="flex flex-col gap-4">
                    <label class="text-sm font-medium text-slate-700">Amount to Lock</label>
                    <div class="relative">
                      <input type="text" class="w-full h-12 pl-4 pr-16 text-lg font-mono font-medium text-[#0f172a] border border-[#E2E8F0] rounded focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" placeholder="0.00" value="5,000">
                      <div class="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2"><span class="text-xs font-bold text-primary cursor-pointer hover:underline">MAX</span> <span class="text-slate-400 text-sm font-medium">ROC</span></div>
                    </div>
                  </div>
                  <div class="flex flex-col gap-4">
                    <label class="text-sm font-medium text-slate-700 flex justify-between">Lock-up Period <span class="text-primary font-bold">90 Days</span></label>
                    <div class="h-12 flex items-center px-2"><input type="range" min="30" max="365" value="90" class="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"></div>
                  </div>
                </div>
                <button class="w-full h-12 bg-primary hover:bg-[#b45309] text-white font-bold rounded shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 uppercase tracking-wide text-sm"><span class="material-symbols-outlined">lock</span> Confirm Staking</button>
              </div>
            </div>
          </div>
          
          <div class="lg:col-span-4 flex flex-col gap-6">
            <div class="bg-white rounded border border-[#E2E8F0] shadow-sm p-6 flex flex-col items-center text-center relative overflow-hidden">
              <div class="relative z-10 w-24 h-24 rounded-full bg-white border-4 border-primary/20 flex items-center justify-center mb-4 p-1">
                <div class="w-full h-full rounded-full bg-[#F8FAFC] flex items-center justify-center overflow-hidden"><img src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2tl0IoMiHpe9isKwg_93sP33M9oqwSApWe7K24_vY6-kMLXOifwIv-WGBGYL61xi_Dzt3KQ-DjWQ5UWBdpFbMXFfyQt4UzhHZqv4Eeor-h-bLETV2hZYSAm-SB2q0SIKCwTiksL1fCH3du2k7jRx0A8dfzhqC4ZMX4slHbzW5M2x5uAK5OgSCY_lMtnZOIJ9Ze2ReTdshrvvKG6XPhkeLlYWyTOZebmRn9GxtLalmgj4JmNA1w0uhTNl0HH3abs057HZQ2Kcr0Es" alt="User" class="w-full h-full object-cover"></div>
                <div class="absolute bottom-0 right-0 bg-primary text-white p-1.5 rounded-full border-2 border-white shadow-sm"><span class="material-symbols-outlined text-sm font-bold block">check</span></div>
              </div>
              <h3 class="text-lg font-bold text-[#0f172a]">Verified Human</h3>
              <p class="text-sm text-slate-500 mt-1 mb-4">Level 3 Clearance</p>
              <div class="w-full bg-slate-100 rounded-full h-2 mb-2 overflow-hidden"><div class="bg-primary h-2 rounded-full" style="width: 85%"></div></div>
              <div class="w-full flex justify-between text-xs text-slate-400 font-medium mb-6"><span>850 Pts</span><span>Next Level: 1000</span></div>
            </div>
          </div>
        </div>
      </main>
    </div>
  `
})
export class StakingComponent {}
