
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home-feed',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen flex flex-col font-display bg-background-light dark:bg-background-dark text-primary dark:text-white" style="--color-primary: #0f1729; --color-text-secondary: #64748b; --color-bg-light: #f8fafc; --color-bg-dark: #0f1729;">
      <!-- Top Navigation -->
      <header class="sticky top-0 z-50 w-full bg-white/85 dark:bg-[#0f1729]/85 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 h-16">
        <div class="max-w-[1440px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <!-- Logo -->
          <div class="flex items-center gap-3 min-w-fit">
            <div class="size-8 bg-primary dark:bg-white rounded-lg flex items-center justify-center text-white dark:text-primary">
              <span class="material-symbols-outlined text-[20px]">shield_lock</span>
            </div>
            <h1 class="text-primary dark:text-white font-bold text-xl tracking-tight">NOAI</h1>
          </div>
          
          <!-- Search -->
          <div class="hidden md:flex flex-1 max-w-md">
            <div class="relative w-full group">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-secondary group-focus-within:text-primary transition-colors">
                <span class="material-symbols-outlined text-[20px]">search</span>
              </div>
              <input type="text" class="block w-full pl-10 pr-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg leading-5 bg-white dark:bg-gray-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm transition-all shadow-sm" placeholder="Search posts, hashes, or users...">
              <div class="absolute inset-y-0 right-0 pr-2 flex items-center">
                <kbd class="inline-flex items-center border border-gray-200 dark:border-gray-700 rounded px-2 text-xs font-sans font-medium text-slate-400">⌘K</kbd>
              </div>
            </div>
          </div>

          <!-- Right Actions -->
          <div class="flex items-center gap-4">
            <div class="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <span class="material-symbols-outlined text-primary dark:text-white text-[18px]">account_balance_wallet</span>
              <span class="text-sm font-bold text-primary dark:text-white font-mono">RC 1,240.50</span>
            </div>
            <button class="relative p-2 text-secondary hover:text-primary dark:hover:text-white transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
              <span class="material-symbols-outlined">notifications</span>
              <span class="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white dark:border-[#0f1729]"></span>
            </button>
            <div class="h-8 w-8 rounded-full bg-cover bg-center border border-gray-200 dark:border-gray-700 cursor-pointer shadow-sm" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAfl7EAe_DS198ll0B4gZHVhbq07pjC1lkUFTQguFWjVHAEif_9OdmZuHu_m_0x7GwT5Nswrt9DuHxL2Y00zStohCzu0kUykgSWyBl5zR8m_wQtTGAG2p0szfxJvuVjn5iFgLDvXhNRoBYxHOLkRIEt0hIuhSe0QDe3DkDDg96ub20X7gwkP81JyPPL24Dm0iAREsVvJ-nEWpJDUCXLCrv7OT3ECgOFrqQBG2XmkYxnFDddzYN8bN-tmhVNpWhNthfOAjtG3likQbY');"></div>
          </div>
        </div>
      </header>

      <!-- Grid -->
      <main class="flex-1 w-full max-w-[1440px] mx-auto p-4 sm:px-6 lg:px-8 py-6">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          <!-- LEFT -->
          <aside class="hidden lg:block lg:col-span-3 sticky top-24">
            <div class="bg-white/85 dark:bg-[#0f1729]/85 backdrop-blur-md rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-800 flex flex-col gap-6">
              <!-- Mini Profile -->
              <div class="flex items-center gap-3 pb-4 border-b border-gray-200 dark:border-gray-800">
                <div class="h-12 w-12 rounded-full bg-cover bg-center border border-gray-200 dark:border-gray-700" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCTiOgLCLullE4C1Kxi9hrf1NLPKL4-T4qk2jBUzSAxLw953cB0xnp2HtomEJtHGHYXoPFZK3ZQnhrFHajDmsuirb8H6rGzcch7LNLY1FvFFdcoTfIDpG_gsCZDNTLxJWQTVH3r5MK-kZrKSvUIhI1y8Zz8wfbNn9O4lYNBA4zqrQnmED5NDZMbahckyXU0bRyH7rg__GFeAaESNqfN8CzTNr-ofbfllYUL8H1TQ29ByzDbKU0jOFTDveLaskCjmsFs3UIixUOJ2H4');"></div>
                <div class="flex flex-col">
                  <div class="flex items-center gap-1">
                    <span class="font-bold text-primary dark:text-white text-sm">Alex Morgan</span>
                    <span class="material-symbols-outlined text-emerald-500 text-[16px]" title="Verified Human">verified</span>
                  </div>
                  <span class="text-xs text-secondary">Trust Score: 98/100</span>
                </div>
              </div>
              
              <!-- Menu -->
              <nav class="flex flex-col gap-1">
                <a href="#" class="flex items-center gap-3 px-3 py-2.5 bg-primary/5 dark:bg-white/5 text-primary dark:text-white rounded-lg font-medium text-sm border border-primary/10 dark:border-white/10 transition-colors">
                  <span class="material-symbols-outlined filled">home</span> Home Feed
                </a>
                <a href="#" class="flex items-center gap-3 px-3 py-2.5 text-secondary hover:text-primary dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg font-medium text-sm transition-colors">
                  <span class="material-symbols-outlined">public</span> Global Stream
                </a>
                <a href="#" class="flex items-center gap-3 px-3 py-2.5 text-secondary hover:text-primary dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg font-medium text-sm transition-colors">
                  <span class="material-symbols-outlined">bookmark</span> Saved Reports
                </a>
                <a href="#" class="flex items-center gap-3 px-3 py-2.5 text-secondary hover:text-primary dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg font-medium text-sm transition-colors">
                  <span class="material-symbols-outlined">account_balance</span> Wallet
                </a>
                <a href="#" class="flex items-center gap-3 px-3 py-2.5 text-secondary hover:text-primary dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg font-medium text-sm transition-colors">
                  <span class="material-symbols-outlined">settings</span> Settings
                </a>
              </nav>

              <!-- Ticker -->
              <div class="bg-primary dark:bg-slate-800 rounded-lg p-4 text-white">
                <div class="flex justify-between items-center mb-2">
                  <span class="text-xs font-bold uppercase tracking-wider text-slate-400">RooCoin Market</span>
                  <span class="material-symbols-outlined text-emerald-400 text-sm">trending_up</span>
                </div>
                <div class="flex items-end gap-2">
                  <span class="text-2xl font-bold font-mono">$1.024</span>
                  <span class="text-xs text-emerald-400 font-medium mb-1">+2.4%</span>
                </div>
                <div class="mt-3 pt-3 border-t border-slate-700 flex justify-between text-xs text-slate-400">
                  <span>Vol: 4.2M</span>
                  <span>Cap: $84M</span>
                </div>
              </div>
            </div>
            <div class="mt-6 px-4 text-xs text-secondary flex flex-wrap gap-x-4 gap-y-2">
              <a href="#" class="hover:underline">Privacy</a>
              <a href="#" class="hover:underline">Terms</a>
              <span>© 2023 NOAI Inc.</span>
            </div>
          </aside>

          <!-- CENTER -->
          <section class="col-span-1 lg:col-span-6 flex flex-col gap-6">
            <!-- Composer -->
            <div class="bg-white dark:bg-[#0f1729] border border-gray-200 dark:border-gray-800 rounded-xl p-4 shadow-sm">
              <div class="flex gap-4">
                <div class="h-10 w-10 rounded-full bg-cover bg-center shrink-0" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuA9h4yztDefsAzBRlHVdJBdqqMhSoZQObX80flZI1kECOci3mn8TQLvbUnRtHApZXeeuRo_xfbuM19h-9ZuoqwimatBVi1aMf08l5Zihvy-XC-ohrzEZhhhMR5GtUSv2K6op9NZA7cepvEcqng4xCnTETG_1jLrWIlp0w-FIljNPjAUzhzc7xsPYRvibsP4cfyZ0UGYp-Vd51EE2er_FL2HVvaQdsjuJf1kLkd4oQzW-5rfvmcDqUibvN5g8cZJwc38Ieq_xM99Y00');"></div>
                <div class="flex-1">
                  <textarea class="w-full border-none focus:ring-0 p-0 text-primary dark:text-white placeholder-slate-400 text-base resize-none h-20 bg-transparent" placeholder="Share verified insights..."></textarea>
                  <div class="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-gray-800 mt-2">
                    <div class="flex gap-2 text-secondary">
                      <button class="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors"><span class="material-symbols-outlined text-[20px]">image</span></button>
                      <button class="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors"><span class="material-symbols-outlined text-[20px]">description</span></button>
                      <button class="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-gray-700 rounded-lg text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                        <span class="material-symbols-outlined text-[16px]">verified_user</span> Identity Verified
                      </button>
                    </div>
                    <button class="bg-primary hover:bg-[#1e293b] text-white px-5 py-2 rounded-lg text-sm font-bold transition-all shadow-sm flex items-center gap-2">
                      <span>Run Check & Post</span> <span class="material-symbols-outlined text-[16px]">send</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Post 1 -->
            <article class="bg-white dark:bg-[#0f1729] border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div class="p-4 flex items-start justify-between border-b border-slate-50 dark:border-slate-800">
                <div class="flex gap-3">
                  <div class="h-10 w-10 rounded-full bg-cover bg-center border border-gray-200 dark:border-gray-700" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuBEhKiNkpnSy_e7sdnIORjkocQIcObLW76Rpi45vI_SOxJpGNbL1NIRNbIGGME3aYml3L633aUWNU_l5u7HZnHZbLCmdts2_LnlK28uiZPnILOZWwEjQPHWEyJn_RnKmWnkYs5BrbepHKDq-TcFbz7G0FEDydYMfKgfRT2FaInV-l-TK4ADrXIGFDBjt93Mwlzc8qPYL5ym8hDyYl8YNL82yKo_IutQgunn6SRQrLHNIfI8786mMckFtRLYJ76xvbLW7eFyE8j0ISg');"></div>
                  <div>
                    <div class="flex items-center gap-1.5">
                      <h3 class="font-bold text-primary dark:text-white text-sm">Sarah Jenkins</h3>
                      <span class="material-symbols-outlined text-emerald-500 text-[18px]">verified</span>
                      <span class="text-secondary text-xs">• @sarah_tech</span>
                    </div>
                    <div class="flex items-center gap-2 mt-0.5">
                      <span class="text-xs text-secondary">2 hours ago</span>
                      <span class="text-[10px] text-slate-300">•</span>
                      <div class="flex items-center gap-1 px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700">
                        <span class="material-symbols-outlined text-slate-500 text-[12px]">fingerprint</span>
                        <span class="text-[10px] font-mono font-medium text-slate-600 dark:text-slate-400">ID: 8F2A...99C</span>
                      </div>
                    </div>
                  </div>
                </div>
                <button class="text-slate-400 hover:text-primary dark:hover:text-white"><span class="material-symbols-outlined">more_horiz</span></button>
              </div>
              <div class="p-4">
                <div class="flex items-center gap-3 mb-3">
                  <div class="inline-flex items-center gap-2 px-2.5 py-1 bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-500/20 rounded text-xs font-mono text-emerald-500 font-bold">
                    <span class="relative flex h-2 w-2">
                      <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    ML SCORE: 0.02% [PASS]
                  </div>
                  <span class="text-xs text-slate-400 font-medium">Scanned by NOAI Sentinel v4.2</span>
                </div>
                <p class="text-primary dark:text-slate-300 text-[15px] leading-relaxed mb-4">
                  Just finished a deep dive into the new rendering engine performance metrics. The specific artifacting patterns we're seeing in the shadows suggest manual shading techniques rather than generative interpretation. <br><br> Attached the raw output analysis below. The data integrity holds up under spectral analysis.
                </p>
                <div class="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 bg-slate-50 dark:bg-slate-900 mb-4">
                  <div class="h-64 w-full bg-cover bg-center relative" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuDe4Cerc9MY8USPOjUIrZRXQUKuXltmpbpzLNml7c1RBjsSC19r_KU4OvaVQUHf1Ey5uI-slwt0liLNMdvk30q7mku5cCbmxQUWZkBbD8f2tqSUSX4YRO5F8w7eOrCFAfsvW-AP6Gjz0QgKXdAgMVMjp9q4Y3HZYf3lGzV9rf--LZN2gQbxX0_OczyAzkek7XzO3AxFC7lWhQqppM395K8W0jPx9ER9lI-wHOk3qhe3zmEhp3-67NnVT168XYRMIO2To1IzL4laN1M');">
                    <div class="absolute bottom-2 right-2 px-2 py-1 bg-black/60 backdrop-blur-sm rounded text-[10px] text-white font-mono">IMG_RAW_882.PNG</div>
                  </div>
                </div>
              </div>
              <div class="px-4 py-3 bg-slate-50 dark:bg-[#0f1729] border-t border-gray-200 dark:border-gray-800 flex items-center justify-between">
                <div class="flex items-center gap-6">
                  <button class="flex items-center gap-2 text-secondary hover:text-primary dark:hover:text-white transition-colors group"><span class="material-symbols-outlined group-hover:text-emerald-500 transition-colors">verified</span> <span class="text-xs font-bold tracking-wide">Endorse (24)</span></button>
                  <button class="flex items-center gap-2 text-secondary hover:text-primary dark:hover:text-white transition-colors group"><span class="material-symbols-outlined">chat_bubble</span> <span class="text-xs font-bold tracking-wide">Discuss (8)</span></button>
                  <button class="flex items-center gap-2 text-secondary hover:text-primary dark:hover:text-white transition-colors group"><span class="material-symbols-outlined">cached</span> <span class="text-xs font-bold tracking-wide">Repost</span></button>
                </div>
                <button class="flex items-center gap-1 text-slate-400 hover:text-red-500 transition-colors text-xs font-medium"><span class="material-symbols-outlined text-[16px]">flag</span> <span>Report AI</span></button>
              </div>
            </article>

            <!-- Post 2 -->
            <article class="bg-white dark:bg-[#0f1729] border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div class="p-4 flex items-start justify-between border-b border-slate-50 dark:border-slate-800">
                <div class="flex gap-3">
                  <div class="h-10 w-10 rounded-full bg-cover bg-center border border-gray-200 dark:border-gray-700" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCV_rTVVAQ4Pp1rWpiyw7zeDu7Cq3Ir24Nkqy-OwOSUSNtME4J-yjoKUjQdjvnZoYGdrGYGJ-_W_F-ztysuogw9UGaE1WE2foLuZacft3kv1QoWEiNKTf3NMTdNmsvVOnMs4238mHRu_2mWjzPbqf0NDd0eJnqWG4Wjb_AwbKtokBp2JhtLexaaSBm5K_f2Tfz5oLTaGaGT7lNjeII1Wxo4vbfEn5nCKuvKKU8Lp4Ewd6qTB4VPw8iNHu8P3sIRZ7NwbDbJYWqvDKk');"></div>
                  <div>
                    <div class="flex items-center gap-1.5">
                      <h3 class="font-bold text-primary dark:text-white text-sm">David Chen</h3>
                      <span class="material-symbols-outlined text-emerald-500 text-[18px]" title="Verified Human">verified</span>
                      <span class="text-secondary text-xs">• @dchen_econ</span>
                    </div>
                    <div class="flex items-center gap-2 mt-0.5"><span class="text-xs text-secondary">45 min ago</span></div>
                  </div>
                </div>
                <button class="text-slate-400 hover:text-primary dark:hover:text-white"><span class="material-symbols-outlined">more_horiz</span></button>
              </div>
              <div class="p-4">
                <div class="flex items-center gap-3 mb-3">
                  <div class="inline-flex items-center gap-2 px-2.5 py-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-xs font-mono text-slate-700 dark:text-slate-300 font-bold">
                    ML SCORE: 1.2% [PASS]
                  </div>
                </div>
                <p class="text-primary dark:text-slate-300 text-[15px] leading-relaxed">
                  Market volatility in the RooCoin exchange is stabilizing. The initial influx of automated trading bots has been curbed by the new Proof-of-Humanity (PoH) protocols implemented last week. <br><br> We are seeing a 15% increase in manual, verified transactions. This is a huge win for organic economic growth on the platform.
                </p>
              </div>
              <div class="px-4 py-3 bg-slate-50 dark:bg-[#0f1729] border-t border-gray-200 dark:border-gray-800 flex items-center justify-between">
                <div class="flex items-center gap-6">
                  <button class="flex items-center gap-2 text-secondary hover:text-primary dark:hover:text-white transition-colors group"><span class="material-symbols-outlined group-hover:text-emerald-500 transition-colors">verified</span> <span class="text-xs font-bold tracking-wide">Endorse (142)</span></button>
                  <button class="flex items-center gap-2 text-secondary hover:text-primary dark:hover:text-white transition-colors group"><span class="material-symbols-outlined">chat_bubble</span> <span class="text-xs font-bold tracking-wide">Discuss (31)</span></button>
                  <button class="flex items-center gap-2 text-secondary hover:text-primary dark:hover:text-white transition-colors group"><span class="material-symbols-outlined">cached</span> <span class="text-xs font-bold tracking-wide">Repost</span></button>
                </div>
                <button class="flex items-center gap-1 text-slate-400 hover:text-red-500 transition-colors text-xs font-medium"><span class="material-symbols-outlined text-[16px]">flag</span> <span>Report AI</span></button>
              </div>
            </article>
          </section>

          <!-- RIGHT -->
          <aside class="hidden lg:block lg:col-span-3 sticky top-24 flex flex-col gap-6">
            <!-- Trust Leaders -->
            <div class="bg-white/85 dark:bg-[#0f1729]/85 backdrop-blur-md rounded-xl p-0 shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">
              <div class="p-4 border-b border-gray-200 dark:border-gray-800 bg-slate-50/50 dark:bg-slate-900/50 flex justify-between items-center">
                <h3 class="font-bold text-primary dark:text-white text-sm">Trust Leaders</h3>
                <a href="#" class="text-xs text-primary dark:text-white font-medium hover:underline">View All</a>
              </div>
              <div class="flex flex-col">
                <div class="flex items-center gap-3 p-3 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer border-b border-gray-200/50 dark:border-gray-800/50">
                  <div class="h-8 w-8 rounded-full bg-cover bg-center" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuBF48_QP_7Q6uPSVGhjGm7pG9v0cOQjcJTNT5SnBxI4uV6YrNYVVDE1JrsLCiL9Vdy79fqg3n-o48E1zpqwdi4OOrmsMcRtCvlreLP6tTju3xFgll1w7LE91OKSt8CavCeR7vESP0PH9G4PZj-IU_evli5EcDfyB3jgqH78FTCvg3ee6eJ77ZZlnOTFGvUgulPlPIiMEgYNrzEL4ThwpuxEkzh2feZKG3BpUfnmqFybLWry2ZACuagEX4Mr8sB8LFDaOUWhGJC4dFE');"></div>
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center justify-between">
                      <p class="text-sm font-bold text-primary dark:text-white truncate">@elena_code</p>
                      <span class="text-xs font-mono text-emerald-500 font-bold">99.9%</span>
                    </div>
                    <p class="text-xs text-secondary truncate">Top Human Contributor</p>
                  </div>
                </div>
                <div class="flex items-center gap-3 p-3 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer border-b border-gray-200/50 dark:border-gray-800/50">
                  <div class="h-8 w-8 rounded-full bg-cover bg-center" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuBLry4ftWw6xIQZ3snEVJ3-UcwFqY64UH1hDJaMbapDW07NdnSUkdRqTq4O1rla7jZ4s7skZrDu0cyI7K4QXeVt0sRwmhDHwskrRyv9GYosQg7GAv3ACEb27YOFt7PVyo0z_R2zZZ3e-CemEBULpb0lgROwUT4ocoDNkyakDgoGAuntsxE2dDAadYSEsZ5mQytczSnqXs_A_rVL6aTrMY9TTTPiyEpWYDgl0tIo-yOn7CHWGjOq0lwZQlFpEZTclFRmbyH4Z6S6Omg');"></div>
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center justify-between">
                      <p class="text-sm font-bold text-primary dark:text-white truncate">@mark_analyst</p>
                      <span class="text-xs font-mono text-emerald-500 font-bold">98.5%</span>
                    </div>
                    <p class="text-xs text-secondary truncate">Verified Reporter</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Transparency Report -->
            <div class="bg-white/85 dark:bg-[#0f1729]/85 backdrop-blur-md rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-800">
              <h3 class="font-bold text-primary dark:text-white text-sm mb-4">Daily Transparency Report</h3>
              <div class="space-y-4">
                <div>
                  <div class="flex justify-between text-xs mb-1">
                    <span class="text-secondary">Verified Human Content</span>
                    <span class="font-bold text-primary dark:text-white">8,421</span>
                  </div>
                  <div class="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-1.5 overflow-hidden">
                    <div class="bg-primary dark:bg-white h-1.5 rounded-full" style="width: 85%"></div>
                  </div>
                </div>
                <div>
                  <div class="flex justify-between text-xs mb-1">
                    <span class="text-secondary">AI Content Blocked</span>
                    <span class="font-bold text-red-500">1,204</span>
                  </div>
                  <div class="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-1.5 overflow-hidden">
                    <div class="bg-red-500 h-1.5 rounded-full" style="width: 15%"></div>
                  </div>
                </div>
                <div class="pt-4 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between">
                  <div class="flex items-center gap-1.5 text-xs text-secondary">
                    <span class="material-symbols-outlined text-[16px]">security</span> System Operational
                  </div>
                  <span class="relative flex h-2 w-2">
                    <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span class="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  `
})
export class HomeFeedComponent {}
