
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-[#f6f8f7] dark:bg-[#112118] text-[#0F172A] dark:text-white font-display antialiased min-h-screen flex flex-col" style="--color-primary: #11b65e;">
      <header class="flex items-center justify-between border-b border-[#E2E8F0] dark:border-[#1e3b2e] bg-white dark:bg-[#152e26] px-6 md:px-10 py-3 sticky top-0 z-50">
        <div class="flex items-center gap-4">
          <div class="size-8 flex items-center justify-center rounded bg-primary/10 text-primary">
            <span class="material-symbols-outlined">notifications</span>
          </div>
          <h2 class="text-xl font-black tracking-tight">NOAI</h2>
        </div>
        <div class="flex gap-3 items-center border-l border-[#E2E8F0] dark:border-[#1e3b2e] pl-6">
          <button class="flex items-center justify-center rounded-lg size-10 bg-[#F8FAFC] dark:bg-[#1e3b2e] hover:bg-slate-200 dark:hover:bg-[#2a5242] transition-colors relative">
             <span class="material-symbols-outlined text-slate-500 dark:text-slate-300">settings</span>
          </button>
          <div class="size-9 rounded-full bg-cover bg-center border border-[#E2E8F0] dark:border-[#1e3b2e]" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCJhCZiTYZcL2_W_CKF-AitsoawfTGwfsAkOLltLl3Tn-u4yf2B16xQ7hfGMCsDJXPGy8MGkurkrvycGWAjhqwpIqd7MPqC0QDqIvWVQ7UhtpJWwkrzxuCApyrAW3Mt8oHSnfLi1hMSbaqkMMiz8Ygs-AOWVKXyAhqGSz0_bjrqHtUOhflx7db0luLKMJyMKbgIjtXEhvuJlrF5jYhoNKC05BwUqKzvK7epjfyRq-JW8UcGsmWJhFxP16KyAU6HUrE5fJPwyIfc9DI');"></div>
        </div>
      </header>

      <main class="flex-grow w-full max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div class="flex flex-col gap-6">
          <div class="flex items-center justify-between">
            <h1 class="text-2xl font-bold">Notifications</h1>
            <button class="text-sm text-primary font-bold hover:underline">Mark all as read</button>
          </div>
          
          <div class="bg-white dark:bg-[#152e26] border border-[#E2E8F0] dark:border-[#1e3b2e] rounded-xl shadow-sm overflow-hidden">
            <!-- New Item -->
            <div class="p-4 border-b border-[#E2E8F0] dark:border-[#1e3b2e] bg-primary/5 hover:bg-primary/10 transition-colors cursor-pointer relative group">
              <div class="absolute top-4 right-4 size-2 bg-primary rounded-full"></div>
              <div class="flex gap-4">
                <div class="size-10 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 flex items-center justify-center flex-shrink-0">
                  <span class="material-symbols-outlined filled">verified</span>
                </div>
                <div class="flex-1">
                  <p class="text-sm text-[#0F172A] dark:text-white leading-relaxed">
                    <span class="font-bold">System</span> verified your recent post "Market Analysis Q4". You earned <span class="font-bold text-primary">50.00 ROO</span>.
                  </p>
                  <p class="text-xs text-slate-500 mt-1">2 minutes ago</p>
                </div>
              </div>
            </div>

            <!-- Item -->
            <div class="p-4 border-b border-[#E2E8F0] dark:border-[#1e3b2e] hover:bg-slate-50 dark:hover:bg-[#1e3b2e] transition-colors cursor-pointer">
              <div class="flex gap-4">
                <div class="size-10 rounded-full bg-cover bg-center flex-shrink-0" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuADoXbwucsvaVauUz-s7Yhc0GeMkXUf9AG2TKOG01Si0kFcN5BN_QPIAnEsF5PkhweqUG_CzuoT9BDNech3ygMZlS8R16o8daSb5yYWJ5lsOyqgZlhjObGr-zik3-hzE_ML75bpdLHZQAmGWTp82rfaFHd1b84R6U-aDWJMeqw4MHhDWmALLgzO3QL0zoDrAe0CqO-65aqUxygagdj0K_DpzmAf0KMc6AHKZXTp2uGwwUXSEJ6-yKz6SwEJoGwTTI2NsQP5i86XVvA');"></div>
                <div class="flex-1">
                  <p class="text-sm text-[#0F172A] dark:text-white leading-relaxed">
                    <span class="font-bold">Sarah Chen</span> replied to your comment on "Algorithmic Transparency".
                  </p>
                  <p class="text-xs text-slate-500 mt-1">1 hour ago</p>
                </div>
              </div>
            </div>

            <!-- Item -->
            <div class="p-4 border-b border-[#E2E8F0] dark:border-[#1e3b2e] hover:bg-slate-50 dark:hover:bg-[#1e3b2e] transition-colors cursor-pointer">
               <div class="flex gap-4">
                <div class="size-10 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-300 flex items-center justify-center flex-shrink-0">
                  <span class="material-symbols-outlined filled">warning</span>
                </div>
                <div class="flex-1">
                  <p class="text-sm text-[#0F172A] dark:text-white leading-relaxed">
                    <span class="font-bold">Moderation Alert</span>: Content #9921 flagged for AI Probability check.
                  </p>
                  <p class="text-xs text-slate-500 mt-1">5 hours ago</p>
                </div>
              </div>
            </div>

            <!-- Item -->
            <div class="p-4 hover:bg-slate-50 dark:hover:bg-[#1e3b2e] transition-colors cursor-pointer">
              <div class="flex gap-4">
                <div class="size-10 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-300 flex items-center justify-center flex-shrink-0">
                  <span class="material-symbols-outlined filled">savings</span>
                </div>
                <div class="flex-1">
                  <p class="text-sm text-[#0F172A] dark:text-white leading-relaxed">
                    Staking Yield Payout: <span class="font-bold text-green-600">+12.50 ROO</span> deposited to your wallet.
                  </p>
                  <p class="text-xs text-slate-500 mt-1">Yesterday</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  `
})
export class NotificationsComponent {}
