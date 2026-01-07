
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen flex flex-col bg-background-light dark:bg-background-dark font-display text-text-primary dark:text-white" style="--color-primary: #0f1829; --color-text-primary: #0f172a; --color-text-secondary: #64748b;">
      <header class="flex items-center justify-between border-b border-[#e2e8f0] dark:border-[#2a3038] bg-white dark:bg-[#1e2329] px-6 py-3 sticky top-0 z-50">
        <div class="flex items-center gap-8">
          <div class="flex items-center gap-3">
            <div class="size-6 text-primary dark:text-white"><span class="material-symbols-outlined text-2xl">verified_user</span></div>
            <h2 class="text-xl font-bold tracking-tight">NOAI</h2>
          </div>
        </div>
      </header>

      <main class="flex-1 flex justify-center py-8 px-4 sm:px-6 lg:px-8">
        <div class="w-full max-w-[1200px] flex flex-col gap-6">
          <nav class="flex text-sm font-medium text-text-secondary">
            <a href="#" class="hover:text-primary dark:hover:text-white transition-colors">Home</a>
            <span class="mx-2">/</span>
            <a href="#" class="hover:text-primary dark:hover:text-white transition-colors">Directory</a>
            <span class="mx-2">/</span>
            <span class="text-text-primary dark:text-white">@DesignExpert88</span>
          </nav>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <aside class="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-24">
              <!-- Profile Card -->
              <div class="bg-white dark:bg-[#1e2329] rounded-lg border border-[#e2e8f0] dark:border-[#2a3038] p-6 shadow-sm">
                <div class="flex flex-col items-center text-center">
                  <div class="relative mb-4">
                    <div class="w-28 h-28 rounded-lg bg-cover bg-center border border-[#e2e8f0]" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuDY5YiUVcUE2aw2Obxy6F89whZQ1kJt0hh3W0UKiD2jF_Hm9JTI7ott5j309wmelKRIKmTIGa8wIPla0HW-Jphw4MWgJ63Fio53dBESEzrS1a3n0RyrD2GFE7Rde1g40yiQiagcnbwIgJjcYcdfafFseJBTlRHXC6Kx_6RrHZSzASZJWoBAnDiutdhU31D9u988ubyJNIWr_KHgf0M-CCPnrHb2cCLgRZT8JL3DaPB6QUfT_dUpl6smVpLZtDyJBehfeI0Ovpc9jDo');"></div>
                    <div class="absolute -bottom-2 -right-2 bg-white dark:bg-[#1e2329] p-1 rounded-full border border-[#e2e8f0]">
                      <span class="material-symbols-outlined text-[#10b981] text-xl">check_circle</span>
                    </div>
                  </div>
                  <h1 class="text-xl font-bold">DesignExpert88</h1>
                  <p class="text-sm text-text-secondary mb-4">Member since Nov 2021</p>
                  <div class="flex flex-wrap justify-center gap-2 mb-6">
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-800 border border-blue-100">Verified Human</span>
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-50 text-purple-800 border border-purple-100">Top Contributor</span>
                  </div>
                  <div class="w-full border-t border-[#e2e8f0] dark:border-[#2a3038] my-4"></div>
                  <div class="w-full flex justify-between items-center mb-2">
                    <span class="text-sm font-medium text-text-secondary">RooCoin Balance</span>
                    <span class="text-sm font-bold font-mono">4,250 RC</span>
                  </div>
                  <div class="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-1.5 mb-6">
                    <div class="bg-primary dark:bg-white h-1.5 rounded-full" style="width: 75%"></div>
                  </div>
                  <button class="w-full flex items-center justify-center gap-2 rounded-lg h-10 px-4 bg-white border border-[#e2e8f0] hover:bg-gray-50 text-text-primary text-sm font-semibold transition-colors dark:bg-transparent dark:border-[#2a3038] dark:text-white dark:hover:bg-[#2a3038]">
                    <span class="material-symbols-outlined text-lg">policy</span> Request Audit
                  </button>
                </div>
              </div>

              <!-- Stats -->
              <div class="bg-white dark:bg-[#1e2329] rounded-lg border border-[#e2e8f0] dark:border-[#2a3038] shadow-sm overflow-hidden">
                <div class="bg-gray-50 dark:bg-[#252b32] px-4 py-3 border-b border-[#e2e8f0] dark:border-[#2a3038] flex justify-between items-center">
                  <h3 class="text-xs font-bold text-text-secondary uppercase tracking-wider">Humanity Metrics</h3>
                  <span class="material-symbols-outlined text-text-secondary text-sm">info</span>
                </div>
                <div class="divide-y divide-[#e2e8f0] dark:divide-[#2a3038]">
                  <div class="px-4 py-3 flex justify-between items-center">
                    <div class="flex flex-col">
                      <span class="text-xs text-text-secondary">Trust Score</span>
                      <span class="text-lg font-bold">98<span class="text-sm font-normal text-text-secondary">/100</span></span>
                    </div>
                    <div class="h-8 w-8 rounded-full border-2 border-[#10b981] flex items-center justify-center">
                      <span class="text-[10px] font-bold text-[#10b981]">A+</span>
                    </div>
                  </div>
                  <div class="px-4 py-3 flex justify-between items-center">
                    <div class="flex flex-col">
                      <span class="text-xs text-text-secondary">Human-Verified Posts</span>
                      <span class="text-base font-bold">450</span>
                    </div>
                    <span class="material-symbols-outlined text-text-secondary">post_add</span>
                  </div>
                </div>
              </div>
            </aside>

            <!-- Activity Log -->
            <div class="lg:col-span-8 flex flex-col gap-6">
              <div class="border-b border-[#e2e8f0] dark:border-[#2a3038] flex gap-8 px-2">
                <button class="pb-3 border-b-2 border-primary dark:border-white text-primary dark:text-white font-semibold text-sm flex items-center gap-2">
                  <span class="material-symbols-outlined text-[18px]">history_edu</span> Activity Log
                </button>
                <button class="pb-3 border-b-2 border-transparent text-text-secondary hover:text-primary transition-colors font-medium text-sm flex items-center gap-2">
                  <span class="material-symbols-outlined text-[18px]">verified</span> Reputation History
                </button>
              </div>

              <div class="bg-white dark:bg-[#1e2329] rounded-lg border border-[#e2e8f0] dark:border-[#2a3038] shadow-sm flex flex-col">
                <div class="grid grid-cols-12 gap-4 p-4 border-b border-[#e2e8f0] dark:border-[#2a3038] bg-gray-50 dark:bg-[#252b32] text-xs font-bold text-text-secondary uppercase tracking-wider rounded-t-lg">
                  <div class="col-span-6 md:col-span-7 pl-2">Content / Activity</div>
                  <div class="col-span-3 md:col-span-2 text-right">ML Score</div>
                  <div class="col-span-3 md:col-span-3 text-right pr-2">Verification</div>
                </div>
                
                <!-- Item 1 -->
                <div class="group grid grid-cols-12 gap-4 p-4 border-b border-[#e2e8f0] dark:border-[#2a3038] hover:bg-gray-50 dark:hover:bg-[#252b32] transition-colors items-center">
                  <div class="col-span-6 md:col-span-7 flex flex-col gap-1 pl-2">
                    <div class="flex items-center gap-2 mb-1">
                      <span class="text-[10px] font-mono text-text-secondary border border-[#e2e8f0] px-1 rounded bg-white dark:bg-black dark:border-gray-700">POST #8392</span>
                      <span class="text-xs text-text-secondary">2 hours ago</span>
                    </div>
                    <p class="text-sm font-medium line-clamp-2">Just published my thoughts on the ethical implications of large language models in creative writing...</p>
                  </div>
                  <div class="col-span-3 md:col-span-2 text-right flex flex-col items-end justify-center">
                    <span class="inline-flex items-center px-2 py-1 rounded bg-green-50 text-green-700 text-xs font-bold border border-green-100">0.02% AI</span>
                    <span class="text-[10px] text-text-secondary mt-1">Pass</span>
                  </div>
                  <div class="col-span-3 md:col-span-3 text-right flex flex-col items-end justify-center pr-2">
                    <div class="flex items-center gap-1 text-primary dark:text-white text-xs font-medium">
                      <span class="material-symbols-outlined text-[16px] text-blue-600">fingerprint</span> Keystroke Dynamics
                    </div>
                    <span class="text-[10px] text-text-secondary mt-0.5">Session ID: 8X9-22</span>
                  </div>
                </div>

                <!-- Item 2 -->
                <div class="group grid grid-cols-12 gap-4 p-4 border-b border-[#e2e8f0] dark:border-[#2a3038] bg-yellow-50/30 dark:bg-yellow-900/5 hover:bg-yellow-50/50 transition-colors items-center">
                  <div class="col-span-6 md:col-span-7 flex flex-col gap-1 pl-2">
                    <div class="flex items-center gap-2 mb-1">
                      <span class="text-[10px] font-mono text-text-secondary border border-[#e2e8f0] px-1 rounded bg-white dark:bg-black">POST #8100</span>
                      <span class="text-xs text-text-secondary">Oct 22, 2023</span>
                    </div>
                    <p class="text-sm font-medium line-clamp-2 italic text-opacity-80">[Flagged Content] This post was removed due to high probability of synthetic generation without disclosure.</p>
                  </div>
                  <div class="col-span-3 md:col-span-2 text-right flex flex-col items-end justify-center">
                    <span class="inline-flex items-center px-2 py-1 rounded bg-red-50 text-red-700 text-xs font-bold border border-red-100">92.4% AI</span>
                    <span class="text-[10px] text-red-600 mt-1 font-medium">Flagged</span>
                  </div>
                  <div class="col-span-3 md:col-span-3 text-right flex flex-col items-end justify-center pr-2">
                    <div class="flex items-center gap-1 text-primary dark:text-white text-xs font-medium">
                      <span class="material-symbols-outlined text-[16px] text-red-500">warning</span> Model Pattern
                    </div>
                    <span class="text-[10px] text-text-secondary mt-0.5">GPT-4 Syntax Match</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  `
})
export class UserProfileComponent {}
