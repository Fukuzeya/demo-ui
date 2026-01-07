
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-support',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-[#F8FAFC] dark:bg-[#0B1120] text-[#0F172A] dark:text-white font-display antialiased min-h-screen flex flex-col" style="--color-primary: #3b82f6;">
      <header class="flex items-center justify-between border-b border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#0F172A] px-6 py-4 sticky top-0 z-50">
        <div class="flex items-center gap-3">
          <div class="size-8 flex items-center justify-center rounded-lg bg-primary text-white">
            <span class="material-symbols-outlined">support_agent</span>
          </div>
          <h2 class="text-lg font-bold tracking-tight">NOAI Support</h2>
        </div>
        <div class="flex items-center gap-4">
          <button class="text-sm font-medium text-slate-500 hover:text-primary">My Tickets</button>
          <div class="size-8 rounded-full bg-cover bg-center" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCJhCZiTYZcL2_W_CKF-AitsoawfTGwfsAkOLltLl3Tn-u4yf2B16xQ7hfGMCsDJXPGy8MGkurkrvycGWAjhqwpIqd7MPqC0QDqIvWVQ7UhtpJWwkrzxuCApyrAW3Mt8oHSnfLi1hMSbaqkMMiz8Ygs-AOWVKXyAhqGSz0_bjrqHtUOhflx7db0luLKMJyMKbgIjtXEhvuJlrF5jYhoNKC05BwUqKzvK7epjfyRq-JW8UcGsmWJhFxP16KyAU6HUrE5fJPwyIfc9DI');"></div>
        </div>
      </header>

      <main class="flex-grow w-full max-w-5xl mx-auto px-6 py-10">
        <div class="text-center mb-12">
          <h1 class="text-3xl font-black mb-3">How can we help you?</h1>
          <div class="max-w-xl mx-auto relative">
            <span class="absolute left-4 top-3.5 material-symbols-outlined text-slate-400">search</span>
            <input type="text" class="w-full pl-12 pr-4 py-3 rounded-full border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#1E293B] shadow-sm focus:ring-2 focus:ring-primary focus:outline-none" placeholder="Search for answers...">
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div class="bg-white dark:bg-[#1E293B] p-6 rounded-xl border border-[#E2E8F0] dark:border-[#2a3855] shadow-sm hover:border-primary/50 transition-colors cursor-pointer group">
            <div class="size-12 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span class="material-symbols-outlined text-2xl">verified_user</span>
            </div>
            <h3 class="font-bold text-lg mb-2">Verification</h3>
            <p class="text-slate-500 text-sm">Issues with biometrics, document uploads, or proof-of-humanity challenges.</p>
          </div>
          <div class="bg-white dark:bg-[#1E293B] p-6 rounded-xl border border-[#E2E8F0] dark:border-[#2a3855] shadow-sm hover:border-primary/50 transition-colors cursor-pointer group">
            <div class="size-12 rounded-full bg-amber-50 dark:bg-amber-900/20 text-amber-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span class="material-symbols-outlined text-2xl">account_balance_wallet</span>
            </div>
            <h3 class="font-bold text-lg mb-2">Wallet & Billing</h3>
            <p class="text-slate-500 text-sm">RooCoin withdrawals, staking rewards, and transaction disputes.</p>
          </div>
          <div class="bg-white dark:bg-[#1E293B] p-6 rounded-xl border border-[#E2E8F0] dark:border-[#2a3855] shadow-sm hover:border-primary/50 transition-colors cursor-pointer group">
            <div class="size-12 rounded-full bg-purple-50 dark:bg-purple-900/20 text-purple-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span class="material-symbols-outlined text-2xl">gavel</span>
            </div>
            <h3 class="font-bold text-lg mb-2">Appeals</h3>
            <p class="text-slate-500 text-sm">Contest a content takedown or account suspension.</p>
          </div>
        </div>

        <div class="bg-white dark:bg-[#1E293B] rounded-xl border border-[#E2E8F0] dark:border-[#2a3855] overflow-hidden">
          <div class="p-6 border-b border-[#E2E8F0] dark:border-[#2a3855] flex justify-between items-center">
            <h3 class="font-bold text-lg">Recent Tickets</h3>
            <button class="text-primary text-sm font-bold">New Ticket</button>
          </div>
          <div class="divide-y divide-[#E2E8F0] dark:divide-[#2a3855]">
            <div class="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-[#253346] transition-colors">
              <div class="flex items-center gap-4">
                 <div class="size-2 rounded-full bg-green-500"></div>
                 <div>
                   <p class="font-medium text-sm">Biometric Scan Failing on Step 3</p>
                   <p class="text-xs text-slate-500">ID: #8829 • Updated 2h ago</p>
                 </div>
              </div>
              <span class="px-2 py-1 bg-green-50 text-green-700 text-xs font-bold rounded">Resolved</span>
            </div>
            <div class="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-[#253346] transition-colors">
              <div class="flex items-center gap-4">
                 <div class="size-2 rounded-full bg-amber-500"></div>
                 <div>
                   <p class="font-medium text-sm">Staking Yield Discrepancy</p>
                   <p class="text-xs text-slate-500">ID: #9102 • Updated 1d ago</p>
                 </div>
              </div>
              <span class="px-2 py-1 bg-amber-50 text-amber-700 text-xs font-bold rounded">In Progress</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  `
})
export class SupportComponent {}
