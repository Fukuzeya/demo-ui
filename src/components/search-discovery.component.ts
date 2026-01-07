
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-search-discovery',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-[#F8FAFC] dark:bg-[#101622] text-[#0F172A] dark:text-white font-display min-h-screen flex flex-col" style="--color-primary: #135bec; --color-text-main: #0F172A;">
      <!-- Header -->
      <header class="sticky top-0 z-50 flex items-center justify-between border-b border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#101622] px-6 py-3 shadow-sm">
        <div class="flex items-center gap-4">
          <div class="size-8 flex items-center justify-center rounded bg-primary/10 text-primary">
            <span class="material-symbols-outlined">security</span>
          </div>
          <h2 class="text-xl font-bold tracking-tight">NOAI</h2>
        </div>
        <div class="flex flex-1 justify-end items-center gap-6">
          <div class="hidden lg:flex items-center gap-8 text-sm font-medium">
            <a href="#" class="text-primary font-bold flex items-center gap-2"><span class="material-symbols-outlined text-[20px] fill-1">explore</span> Discovery</a>
            <a href="#" class="text-[#0F172A]/70 dark:text-slate-400 hover:text-primary flex items-center gap-2"><span class="material-symbols-outlined text-[20px]">account_balance_wallet</span> Wallet</a>
          </div>
          <div class="flex items-center gap-4">
            <div class="flex items-center gap-2 rounded-full border border-[#E2E8F0] dark:border-slate-700 bg-[#f6f6f8] dark:bg-slate-800 px-3 py-1.5">
              <span class="material-symbols-outlined text-orange-500 text-[18px]">monetization_on</span>
              <span class="font-mono text-sm font-bold">1,240 RC</span>
            </div>
            <div class="bg-center bg-cover rounded-full size-9 border border-[#E2E8F0]" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuDJnEJV7Eb1qt4feS0JLcpo4fkhLdb0NiqBvhyuuqo8Uhv8fk9jJtHwOBBswHd9Mo3C0sjftx3PbB9ogElfXieSXxKIDn7Ba9w1rxmXreqU2xFS6Z8XsRhWmgu0ecYWyPwkn3dUVWrMkD7aMJvqayhfIXPLX8EyiA8ryhdvPSZeay7hsACuBxJ965fWehvspJA9TtLB4dmd3GJXXzFTCOjVCvU921fJqajjUYeJWxWhRuSsdzAWfm-AqAV0yX0C4ehrO1EBe2C5seU');"></div>
          </div>
        </div>
      </header>

      <div class="flex flex-1 w-full max-w-[1440px] mx-auto">
        <!-- Sidebar Filters -->
        <aside class="w-72 hidden md:flex flex-col border-r border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#101622] h-[calc(100vh-65px)] sticky top-[65px] overflow-y-auto">
          <div class="p-5 border-b border-[#E2E8F0] dark:border-slate-800">
            <div class="flex items-center justify-between mb-4">
              <h3 class="font-bold text-[#0F172A] dark:text-white">Refine Search</h3>
              <button class="text-xs text-primary font-medium hover:underline">Reset</button>
            </div>
            <!-- Date -->
            <div class="flex flex-col gap-3 mb-6">
              <label class="text-xs font-semibold uppercase tracking-wider text-[#0F172A]/60 dark:text-slate-400">Publication Date</label>
              <input type="date" class="w-full rounded border-[#E2E8F0] dark:border-slate-700 bg-[#f6f6f8] dark:bg-slate-900 text-xs p-2" value="2023-10-01">
            </div>
            <!-- Toggle -->
            <div class="flex items-center justify-between mb-6">
              <label class="text-sm font-medium">Verified Human Only</label>
              <div class="relative inline-block w-10 align-middle select-none">
                <input type="checkbox" checked class="absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer border-primary right-0"/>
                <label class="block overflow-hidden h-5 rounded-full bg-primary cursor-pointer"></label>
              </div>
            </div>
            <!-- Slider -->
            <div class="flex flex-col gap-3 mb-6">
              <div class="flex items-center justify-between">
                <label class="text-xs font-semibold uppercase tracking-wider text-[#0F172A]/60 dark:text-slate-400">Min. Human Score</label>
                <span class="font-mono text-xs font-bold bg-[#0F172A] text-white px-1.5 rounded">85%</span>
              </div>
              <div class="flex h-4 w-full items-center">
                <div class="flex h-1 flex-1 rounded-sm bg-[#E2E8F0] dark:bg-slate-700">
                  <div class="h-full w-[85%] rounded-sm bg-primary relative">
                    <div class="absolute -right-1.5 -top-1.5 size-4 rounded-full bg-primary border-2 border-white shadow-sm"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="p-5">
            <label class="text-xs font-semibold uppercase tracking-wider text-[#0F172A]/60 dark:text-slate-400 mb-3 block">Content Type</label>
            <div class="flex flex-col gap-2">
              <label class="flex items-center gap-3 p-2 rounded hover:bg-[#f6f6f8] dark:hover:bg-slate-800 cursor-pointer group">
                <input type="checkbox" checked class="rounded border-[#E2E8F0] text-primary focus:ring-primary">
                <div class="flex items-center gap-2 text-sm"><span class="material-symbols-outlined text-[18px]">article</span> Articles</div>
                <span class="ml-auto text-xs font-mono opacity-50">1.2k</span>
              </label>
              <label class="flex items-center gap-3 p-2 rounded hover:bg-[#f6f6f8] dark:hover:bg-slate-800 cursor-pointer group">
                <input type="checkbox" class="rounded border-[#E2E8F0] text-primary focus:ring-primary">
                <div class="flex items-center gap-2 text-sm"><span class="material-symbols-outlined text-[18px]">image</span> Images</div>
                <span class="ml-auto text-xs font-mono opacity-50">840</span>
              </label>
            </div>
          </div>
        </aside>

        <!-- Main Results -->
        <main class="flex-1 flex flex-col min-w-0 bg-[#F8FAFC] dark:bg-[#020617]">
          <div class="p-6 md:p-10 border-b border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#101622]">
            <div class="max-w-4xl">
              <h1 class="text-3xl font-bold leading-tight mb-6">Search & Discovery</h1>
              <div class="relative w-full group">
                <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span class="material-symbols-outlined text-[#0F172A]/40 dark:text-slate-500">search</span>
                </div>
                <input type="text" class="block w-full pl-12 pr-4 py-4 rounded-lg bg-[#f6f6f8] dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 text-lg shadow-inner focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" placeholder="Search keywords..." value="Market analysis Q4">
              </div>
              <div class="flex flex-wrap gap-2 mt-4">
                <button class="flex items-center gap-1.5 bg-primary/10 text-primary px-3 py-1.5 rounded-full text-xs font-bold border border-primary/20"><span class="material-symbols-outlined text-[16px]">check_circle</span> Verified Human</button>
                <button class="flex items-center gap-1.5 bg-white dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 px-3 py-1.5 rounded-full text-xs font-medium hover:border-primary/50 transition-colors"><span class="material-symbols-outlined text-[16px]">trending_up</span> Trending</button>
              </div>
            </div>
          </div>

          <!-- List -->
          <div class="flex flex-col">
            <!-- Item 1 -->
            <div class="group flex flex-col sm:flex-row gap-4 p-6 md:px-10 border-b border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#101622] hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer">
              <div class="flex-1 min-w-0 flex gap-4">
                <div class="shrink-0 size-20 rounded bg-slate-200 bg-cover bg-center border border-[#E2E8F0] shadow-sm" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAPM7Vz8KtDmasHM1FvpLOF6Szczm1PXEmwvPMRsk_MMz9ycYcGJ3P4ghSc84ATIJLLF_2G6EmFMVwm62XsxY-Bfofd27NGmjOOk9fLnXXQXurEH_jPnJ17rvrVqg6n5G2vOVfkEfuiPs2GEZp3Qv8y2CMQl9okLI9E46X19_LDJYscBArL08YYYHiqCQDa96ynGTWo9xxM-c3OYg1AQ5xD9kZ4ocWD9Xjm9fRQBm6tBMPLqTklQZsnonJoB5qCu_gne64UOivRT_o');"></div>
                <div class="flex flex-col justify-between py-0.5">
                  <div>
                    <div class="flex items-center gap-2 mb-1">
                      <span class="px-1.5 py-0.5 rounded bg-blue-100 text-blue-700 text-[10px] font-bold uppercase tracking-wide">Article</span>
                      <span class="text-xs opacity-50">2 hours ago</span>
                    </div>
                    <h3 class="text-lg font-bold leading-snug group-hover:text-primary transition-colors">Analysis of Market Trends in Q4 2024</h3>
                    <p class="text-sm opacity-60 line-clamp-1 mt-1">A deep dive into the emerging sectors and the impact of RooCoin liquidity pools...</p>
                  </div>
                  <div class="flex items-center gap-2 mt-2">
                    <div class="size-5 rounded-full bg-cover bg-center border border-white shadow-sm" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuATx3y4iwDqrjHOV-BEC1rwfaU0aXRVpD4btNNJnQBbpomFBLHOBhFW_SQOcDPgvo_zaKtmQm6Hf15VZBnyPp-fJGQoJ4fxpbE14v5CEZZmsSIkioYCdAhh_xlWU-N5Elh8uiZjAdn5VuCA3cBKQFAmO8KgMVUCBSEPZnJYML9XGtjXiPpvpDXKchQNAt4E2ETnzXXIYvY3Ym9s3j7ApgLJ4h6AiL7iRY6Y9y_lO-FG7b7s7r-Ipi0qWv_V9hONZDd7nTKuQWZiVPI');"></div>
                    <span class="text-xs font-medium">@Sarah_Research</span>
                  </div>
                </div>
              </div>
              <div class="flex items-center sm:items-start sm:justify-end gap-6 sm:gap-12 sm:w-auto mt-2 sm:mt-0">
                <div class="flex flex-col items-end min-w-[100px]">
                  <div class="flex items-center gap-2">
                    <span class="text-sm font-bold text-[#16a34a] font-mono">98%</span>
                    <div class="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden"><div class="bg-[#16a34a] h-full w-[98%]"></div></div>
                  </div>
                  <span class="text-[10px] opacity-40 mt-1">Pass</span>
                </div>
                <div class="flex flex-col items-end min-w-[80px]">
                  <div class="flex items-center gap-1 text-primary bg-primary/5 px-2 py-1 rounded border border-primary/10">
                    <span class="material-symbols-outlined text-[16px] fill-1">verified</span>
                    <span class="text-xs font-bold">Human</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Item 2 -->
            <div class="group flex flex-col sm:flex-row gap-4 p-6 md:px-10 border-b border-[#E2E8F0] dark:border-slate-800 bg-red-50/30 dark:bg-red-900/10 hover:bg-red-50/50 dark:hover:bg-red-900/20 transition-colors cursor-pointer border-l-4 border-l-[#ea580c]">
              <div class="flex-1 min-w-0 flex gap-4">
                <div class="shrink-0 size-20 rounded bg-slate-200 bg-cover bg-center border border-[#E2E8F0] shadow-sm" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAGPfombpoN5YMIJtuY81dROC8Ui5qb6rDJeqhn88-F-kZdRGjEEVIw7asZB7lwLOSOfA4U4kESZkKlvwswbAL6KiDA_3BfYbxlkgDMxJbZU2iNq3Ka-y-y-8Mzke4Qwwihs8sac4wpFC1BjNwDAbG0NW16wOiUBv4gw7EdwtGq63xMjdVFVA0NoqqDjJSgvOfiMEeHeAHYiwa2DxI7ymRUJouXsgM9y5mpxU1mcMeU55Ojtn9GBXGy1_TAY9gD2v3j6rjbD5D8eqU');"></div>
                <div class="flex flex-col justify-between py-0.5">
                  <div>
                    <div class="flex items-center gap-2 mb-1">
                      <span class="px-1.5 py-0.5 rounded bg-orange-100 text-orange-800 text-[10px] font-bold uppercase tracking-wide">Image</span>
                      <span class="text-xs opacity-50">5 hours ago</span>
                    </div>
                    <h3 class="text-lg font-bold leading-snug group-hover:text-primary transition-colors">Automated Weekly Summary</h3>
                    <p class="text-sm opacity-60 line-clamp-1 mt-1">Generated overview of market cap changes and new user registrations...</p>
                  </div>
                  <div class="flex items-center gap-2 mt-2">
                    <span class="text-xs font-medium">@NewsBot_v2</span>
                  </div>
                </div>
              </div>
              <div class="flex items-center sm:items-start sm:justify-end gap-6 sm:gap-12 sm:w-auto mt-2 sm:mt-0">
                <div class="flex flex-col items-end min-w-[100px]">
                  <div class="flex items-center gap-2">
                    <span class="text-sm font-bold text-[#ea580c] font-mono">12%</span>
                    <div class="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden"><div class="bg-[#ea580c] h-full w-[12%]"></div></div>
                  </div>
                  <span class="text-[10px] text-[#ea580c] font-bold mt-1">Flagged AI</span>
                </div>
                <div class="flex flex-col items-end min-w-[80px]">
                  <div class="flex items-center gap-1 opacity-40 px-2 py-1">
                    <span class="material-symbols-outlined text-[16px]">smart_toy</span>
                    <span class="text-xs font-medium">Bot</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  `
})
export class SearchDiscoveryComponent {}
