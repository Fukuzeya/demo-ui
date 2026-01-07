
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-post-detail',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-background-light dark:bg-background-dark text-text-main dark:text-slate-100 min-h-screen flex flex-col font-display" style="--color-primary: #f9bc06; --color-text-main: #0F172A; --color-text-secondary: #64748B;">
      <!-- Header -->
      <header class="sticky top-0 z-50 bg-white dark:bg-[#1E293B] border-b border-border-color dark:border-slate-700 px-6 py-3 shadow-sm">
        <div class="max-w-[1280px] mx-auto flex items-center justify-between">
          <div class="flex items-center gap-8">
            <div class="flex items-center gap-3 text-text-main dark:text-white">
              <div class="size-8 flex items-center justify-center bg-text-main dark:bg-white dark:text-black text-white rounded-lg">
                <span class="material-symbols-outlined text-xl">shield_lock</span>
              </div>
              <h2 class="text-xl font-bold tracking-tight">NOAI</h2>
            </div>
            <label class="hidden md:flex relative group w-64">
              <div class="absolute inset-y-0 left-0 flex items-center pl-3 text-text-secondary pointer-events-none">
                <span class="material-symbols-outlined text-[20px]">search</span>
              </div>
              <input type="text" class="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg bg-slate-50 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors dark:bg-slate-800 dark:border-slate-600 dark:text-white" placeholder="Search verified content...">
            </label>
          </div>
          <div class="flex items-center gap-6">
            <button class="flex items-center gap-2 bg-primary/10 hover:bg-primary/20 border border-primary/30 rounded-lg px-3 py-1.5 transition-colors group">
              <span class="material-symbols-outlined text-primary text-lg filled">monetization_on</span>
              <span class="text-sm font-bold text-text-main dark:text-white">1,240.00 ROC</span>
            </button>
            <div class="size-9 rounded-full bg-cover bg-center border border-slate-200 dark:border-slate-600 cursor-pointer" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCJhCZiTYZcL2_W_CKF-AitsoawfTGwfsAkOLltLl3Tn-u4yf2B16xQ7hfGMCsDJXPGy8MGkurkrvycGWAjhqwpIqd7MPqC0QDqIvWVQ7UhtpJWwkrzxuCApyrAW3Mt8oHSnfLi1hMSbaqkMMiz8Ygs-AOWVKXyAhqGSz0_bjrqHtUOhflx7db0luLKMJyMKbgIjtXEhvuJlrF5jYhoNKC05BwUqKzvK7epjfyRq-JW8UcGsmWJhFxP16KyAU6HUrE5fJPwyIfc9DI');"></div>
          </div>
        </div>
      </header>

      <main class="flex-grow py-8 px-4 sm:px-6">
        <div class="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          <!-- Main Content -->
          <div class="lg:col-span-8 flex flex-col gap-6">
            <!-- Breadcrumbs -->
            <div class="flex items-center gap-2 text-sm text-text-secondary">
              <a href="#" class="hover:text-primary hover:underline">Home</a>
              <span class="material-symbols-outlined text-xs">chevron_right</span>
              <a href="#" class="hover:text-primary hover:underline">Politics & Economics</a>
              <span class="material-symbols-outlined text-xs">chevron_right</span>
              <span class="text-text-main font-medium dark:text-slate-300">Post #8921</span>
            </div>

            <article class="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden shadow-sm">
              <!-- Post Header -->
              <div class="p-6 border-b border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row justify-between gap-4">
                <div class="flex items-start gap-4">
                  <div class="relative">
                    <div class="size-14 rounded-full bg-cover bg-center border-2 border-primary/20" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuADoXbwucsvaVauUz-s7Yhc0GeMkXUf9AG2TKOG01Si0kFcN5BN_QPIAnEsF5PkhweqUG_CzuoT9BDNech3ygMZlS8R16o8daSb5yYWJ5lsOyqgZlhjObGr-zik3-hzE_ML75bpdLHZQAmGWTp82rfaFHd1b84R6U-aDWJMeqw4MHhDWmALLgzO3QL0zoDrAe0CqO-65aqUxygagdj0K_DpzmAf0KMc6AHKZXTp2uGwwUXSEJ6-yKz6SwEJoGwTTI2NsQP5i86XVvA');"></div>
                    <div class="absolute -bottom-1 -right-1 bg-white dark:bg-[#1E293B] rounded-full p-0.5" title="Verified Human">
                      <span class="material-symbols-outlined text-primary text-[20px] filled">verified</span>
                    </div>
                  </div>
                  <div>
                    <h3 class="text-lg font-bold text-text-main dark:text-white flex items-center gap-2">
                      Dr. Sarah Chen
                      <span class="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-[10px] uppercase font-bold tracking-wider rounded border border-blue-200 dark:border-blue-800">Verified</span>
                    </h3>
                    <div class="flex items-center gap-3 text-sm text-text-secondary mt-1">
                      <span>ID: 0x892...a4</span>
                      <span class="size-1 bg-text-secondary rounded-full"></span>
                      <span>2 hours ago</span>
                      <span class="size-1 bg-text-secondary rounded-full"></span>
                      <span class="flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                        <span class="material-symbols-outlined text-[14px]">trending_up</span> Top Contributor
                      </span>
                    </div>
                  </div>
                </div>
                <div class="flex items-center gap-2">
                  <button class="p-2 text-text-secondary hover:text-text-main hover:bg-slate-50 dark:hover:bg-slate-800 rounded transition-colors" title="Copy Link"><span class="material-symbols-outlined text-[20px]">link</span></button>
                  <button class="p-2 text-text-secondary hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors" title="Report"><span class="material-symbols-outlined text-[20px]">flag</span></button>
                </div>
              </div>

              <!-- AI Analysis Banner -->
              <div class="bg-slate-50 dark:bg-slate-800/50 px-6 py-4 border-b border-slate-200 dark:border-slate-700 flex flex-wrap gap-4 items-center">
                <div class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-text-main dark:text-slate-300">analytics</span>
                  <span class="text-sm font-semibold text-text-main dark:text-slate-300">Content Analysis</span>
                </div>
                <div class="h-4 w-px bg-slate-300 dark:bg-slate-600 hidden sm:block"></div>
                <div class="flex items-center gap-2">
                  <span class="text-xs text-text-secondary uppercase tracking-wide">ML Detection Score</span>
                  <span class="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 text-xs font-bold rounded border border-emerald-200 dark:border-emerald-800">0.02% AI</span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="text-xs text-text-secondary uppercase tracking-wide">Human Probability</span>
                  <span class="px-2 py-0.5 bg-white dark:bg-slate-700 text-text-main dark:text-white text-xs font-bold rounded border border-slate-200 dark:border-slate-600">99.98%</span>
                </div>
              </div>

              <!-- Content Body -->
              <div class="p-8">
                <h1 class="text-2xl md:text-3xl font-bold text-text-main dark:text-white mb-6 leading-tight">The Economic Implications of Algorithmic Transparency in Digital Markets</h1>
                <div class="prose prose-slate dark:prose-invert max-w-none text-text-main dark:text-slate-300 leading-relaxed space-y-4">
                  <p>The rapid integration of opaque algorithms in financial market-making has created a new class of information asymmetry. Unlike traditional insider trading, which relies on privileged access to information, algorithmic asymmetry relies on privileged access to execution speed and order flow logic.</p>
                  <p>In our recent audit of decentralized exchange protocols, we observed that platforms enforcing "Proof of Logic" saw a 40% reduction in predatory front-running bots compared to black-box competitors.</p>
                  <div class="my-8 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900">
                    <div class="h-64 w-full bg-cover bg-center" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuDG-qjeFLh9IXFIkAePj90DKj4371AfPevZTrhXepTwTzc8EF6N5qJyzjcS_iMlyT372Lsl1C-yrphGoFCe70xQpGZfloPX_jRRikOWn6fWOBfwFoY_MG9wrDlZYBZk2ICjc1at0q-RSjl_dBFbSeF82dbiSLVoRyNiaNd2KYOOW1jy_uFxLwcoYxaVzubGGKK-PRJ4YcIj14xcSoAD4SQUOcBDABH6MKgCc7M5uYanoHYUNJ6yWkol8SZsfE0WXrOsUNia1BFNBsU');"></div>
                    <div class="p-3 text-xs text-text-secondary border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">Figure 1: Market Efficiency Correlation (2020-2023)</div>
                  </div>
                  <p>This suggests that the future of digital trust isn't just about "human verification" but about "logic verification". We propose a new standard for NOAI governance: <strong>Protocol 89</strong>.</p>
                </div>
              </div>

              <!-- Footer Actions -->
              <div class="bg-slate-50 dark:bg-slate-800/30 border-t border-slate-200 dark:border-slate-700 p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div class="flex items-center gap-6 w-full sm:w-auto">
                  <button class="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-text-main hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 px-6 py-2.5 rounded-lg font-semibold transition-all shadow-sm group">
                    <span class="material-symbols-outlined text-primary group-hover:scale-110 transition-transform filled">diamond</span>
                    <span>Tip RooCoin</span>
                  </button>
                  <div class="flex items-center gap-1 text-sm font-medium text-text-secondary">
                    <span class="text-text-main dark:text-white font-bold">50.00 ROC</span> tipped total
                  </div>
                </div>
                <div class="flex items-center gap-4 text-text-secondary text-sm font-medium">
                  <button class="flex items-center gap-2 hover:text-text-main transition-colors"><span class="material-symbols-outlined">chat_bubble</span> 12 Comments</button>
                  <button class="flex items-center gap-2 hover:text-text-main transition-colors"><span class="material-symbols-outlined">share</span> Share</button>
                  <button class="flex items-center gap-2 hover:text-text-main transition-colors"><span class="material-symbols-outlined">bookmark</span> Save</button>
                </div>
              </div>
            </article>

            <!-- Comments -->
            <section class="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 rounded-lg p-6 shadow-sm">
              <h3 class="text-lg font-bold text-text-main dark:text-white mb-6 flex items-center gap-2">
                Discussion <span class="text-xs font-normal text-text-secondary bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-600">12 verified</span>
              </h3>
              <!-- Input -->
              <div class="flex gap-4 mb-8">
                <div class="size-10 rounded-full bg-cover bg-center shrink-0 border border-slate-200" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuBPkUDoxNwldN3vpbpHDtxsg3SRGq3z7HSwh6ilh--gREBsOKnjd68HrYChMFMLIXgRQnZa3wDKixPm0qG1LRIY_S33Ba3TCpAugmlueF1wxGc0pSji9Zm2RAivriB4fpZbPHFxg4xiwLUzM20qkhPRp07CTUCdoH3L3d96GkTh7n52vgCpuPfGRIx4kkIZX0CB2q-aXVMNjLtcw0OPLrX9QVZBZM2buguIdvFWVx7Zg9xnUfe-r2NPyF7Oq_ARC0dwRhPTH3-hfSo');"></div>
                <div class="flex-grow">
                  <div class="relative">
                    <textarea class="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg p-3 text-sm focus:ring-1 focus:ring-primary focus:border-primary resize-y min-h-[100px] text-text-main dark:text-white placeholder-text-secondary" placeholder="Contribute to the discussion (Markdown supported)..."></textarea>
                    <div class="absolute bottom-2 right-2 flex items-center gap-2">
                      <button class="p-1.5 text-text-secondary hover:text-primary rounded hover:bg-slate-100 dark:hover:bg-slate-700"><span class="material-symbols-outlined text-[18px]">format_bold</span></button>
                      <button class="p-1.5 text-text-secondary hover:text-primary rounded hover:bg-slate-100 dark:hover:bg-slate-700"><span class="material-symbols-outlined text-[18px]">link</span></button>
                    </div>
                  </div>
                  <div class="flex justify-end mt-2">
                    <button class="bg-primary hover:bg-primary/90 text-text-main font-bold text-sm px-4 py-2 rounded-lg transition-colors">Post Contribution</button>
                  </div>
                </div>
              </div>
              
              <!-- Comment Thread -->
              <div class="space-y-6">
                <div class="group flex gap-4">
                  <div class="flex flex-col items-center gap-2">
                    <div class="size-10 rounded-full bg-cover bg-center border border-slate-200" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuDgzKWMc69zPxoi-M7v4GONwJzgz__4l8d3g_PgNwZGI524eS06413gKua5dKZRAHsYNiBYqPgPR23bImHBBvoUwawNEZ7vn9dxzB61-pFk9iqKd_m6qMzb7SHUWaIBsddbzUnrAS8gnGfHG6mYHGIrRtl0zSYZXhenxwi_Joe47jaB8nKFUr9oac6yiWnXo6HKbd3Z-VO0msNeYFTi0Tp50EfV29k7QcxSNSzwQAeCZa9WnWNx2DrvYC8Fc2DRMiaORV7_kX_T8lg');"></div>
                    <div class="w-px h-full bg-slate-200 dark:bg-slate-700 group-last:hidden"></div>
                  </div>
                  <div class="flex-grow pb-6">
                    <div class="flex items-center justify-between mb-1">
                      <div class="flex items-center gap-2">
                        <span class="font-bold text-sm text-text-main dark:text-white">Marcus Webb</span>
                        <span class="material-symbols-outlined text-primary text-[16px] filled" title="Verified Human">verified</span>
                        <span class="text-xs text-text-secondary">• 45 min ago</span>
                      </div>
                      <button class="flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary/80 border border-primary/20 bg-primary/5 px-2 py-1 rounded">
                        <span class="material-symbols-outlined text-[14px] filled">diamond</span> Tip
                      </button>
                    </div>
                    <p class="text-sm text-text-main dark:text-slate-300 leading-relaxed mb-3">
                      The distinction between "insider info" and "execution speed" is critical here. Protocol 89 sounds promising, but how do we ensure the published logic tree matches the actual executed binary?
                    </p>
                    <div class="flex items-center gap-4 text-xs font-medium text-text-secondary">
                      <button class="hover:text-text-main flex items-center gap-1"><span class="material-symbols-outlined text-[16px]">arrow_upward</span> 24</button>
                      <button class="hover:text-text-main">Reply</button>
                      <span class="text-primary font-bold">5.00 ROC Tipped</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <!-- Sidebar -->
          <aside class="lg:col-span-4 flex flex-col gap-6">
            <div class="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 rounded-lg p-5 shadow-sm">
              <div class="flex items-center gap-2 mb-4 border-b border-slate-200 dark:border-slate-700 pb-3">
                <span class="material-symbols-outlined text-text-secondary">deployed_code</span>
                <h4 class="font-bold text-text-main dark:text-white text-sm">Blockchain Record</h4>
              </div>
              <div class="space-y-4">
                <div>
                  <p class="text-xs text-text-secondary uppercase tracking-wider mb-1">Transaction Hash</p>
                  <div class="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 p-2 rounded border border-slate-200 dark:border-slate-600">
                    <code class="text-xs text-primary font-mono truncate">0x7f9a...3a21</code>
                    <button class="text-text-secondary hover:text-text-main ml-auto"><span class="material-symbols-outlined text-[16px]">content_copy</span></button>
                  </div>
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <p class="text-xs text-text-secondary uppercase tracking-wider mb-1">Block Height</p>
                    <p class="text-sm font-mono font-medium text-text-main dark:text-slate-300">19,204,921</p>
                  </div>
                  <div>
                    <p class="text-xs text-text-secondary uppercase tracking-wider mb-1">Timestamp</p>
                    <p class="text-sm font-mono font-medium text-text-main dark:text-slate-300">14:02:11 UTC</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 rounded-lg p-5 shadow-sm">
              <h4 class="font-bold text-text-main dark:text-white text-sm mb-4">Author Reputation</h4>
              <div class="flex items-center justify-between mb-2">
                <span class="text-sm text-text-secondary">Community Trust</span>
                <span class="text-sm font-bold text-emerald-600">Tier 1 (98/100)</span>
              </div>
              <div class="w-full bg-slate-50 dark:bg-slate-800 rounded-full h-2 mb-4">
                <div class="bg-emerald-500 h-2 rounded-full" style="width: 98%"></div>
              </div>
              <div class="space-y-3">
                <div class="flex items-center gap-3">
                  <div class="bg-primary/10 p-1.5 rounded text-primary"><span class="material-symbols-outlined text-[18px]">history_edu</span></div>
                  <div>
                    <p class="text-sm font-bold text-text-main dark:text-white">450+ Papers</p>
                    <p class="text-xs text-text-secondary">Published Content</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  `
})
export class PostDetailComponent {}
