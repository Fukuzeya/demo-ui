
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-wallet',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-[#F8FAFC] dark:bg-[#020617] text-[#0F172A] dark:text-slate-100 font-display antialiased min-h-screen" style="--color-primary: #f59f0a;">
      <div class="flex h-screen w-full overflow-hidden">
        <!-- Sidebar Navigation -->
        <aside class="w-64 flex-shrink-0 bg-white dark:bg-[#111827] border-r border-[#E2E8F0] dark:border-[#1E293B] flex flex-col justify-between hidden md:flex z-10">
          <div class="flex flex-col h-full">
            <div class="p-6 border-b border-[#E2E8F0] dark:border-[#1E293B]">
              <div class="flex items-center gap-3">
                <div class="bg-primary/10 rounded-full p-0.5 border border-primary/20">
                  <div class="bg-center bg-no-repeat bg-cover rounded-full h-10 w-10" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCu-zVaTKDd7AjRKgF7Amw22r1d5jHospwwwVAhuML-vHY5QgG0EENk9-9hvMzmh0LNfrC2DpJWCmJqFbrtieqq22tz7gXwMeaqYJfJAXvIQ4FALj_tr4NWhJ1fRaFt4yQ7wPYtFIZtK6yVMZvImcDIYB5aKsoHRcY9LlxxEh0Ff3NqKsyCfe_TW_B1CuPN1kQIVU4xYGPe7FHcD0a-QjrRin4CJ60z3q_zqX6U5pnIGqVA3EBof9bmH1HXnlR8joNjjS29f0jAlxM');"></div>
                </div>
                <div class="flex flex-col">
                  <h1 class="text-[#0F172A] dark:text-white text-sm font-bold leading-tight">Alex Sterling</h1>
                  <p class="text-slate-500 text-xs font-medium">Verified Member</p>
                </div>
              </div>
            </div>
            <nav class="flex-1 overflow-y-auto py-6 px-3 flex flex-col gap-1">
              <a class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group" href="#">
                <span class="material-symbols-outlined text-slate-500 group-hover:text-primary transition-colors">grid_view</span>
                <span class="text-sm font-medium">Dashboard</span>
              </a>
              <a class="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/10 text-primary dark:text-primary" href="#">
                <span class="material-symbols-outlined text-primary fill-1">account_balance_wallet</span>
                <span class="text-sm font-bold">Wallet</span>
              </a>
            </nav>
            <div class="p-4 border-t border-[#E2E8F0] dark:border-[#1E293B] bg-slate-50 dark:bg-[#0B1120]">
              <div class="flex items-center gap-2 text-green-700 dark:text-green-500">
                <span class="material-symbols-outlined text-[18px]">verified_user</span>
                <span class="text-xs font-semibold">Custodial Protection Active</span>
              </div>
              <p class="text-[10px] text-slate-500 mt-1">Assets secured by NOAI Vault.</p>
            </div>
          </div>
        </aside>

        <!-- Main Content Area -->
        <main class="flex-1 flex flex-col h-full overflow-hidden relative">
          <div class="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12 scroll-smooth">
            <div class="max-w-6xl mx-auto flex flex-col gap-8">
              <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div class="flex flex-col gap-1">
                  <h1 class="text-[#0F172A] dark:text-white text-3xl font-black tracking-tight">Wallet Overview</h1>
                  <p class="text-slate-500 dark:text-slate-400 text-base">Manage your RooCoin assets and track yield performance.</p>
                </div>
                <div class="flex items-center gap-2 text-sm text-slate-500 bg-white dark:bg-[#111827] px-3 py-1.5 rounded-full border border-[#E2E8F0] dark:border-[#1E293B] shadow-sm">
                  <span class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Network Status: Online
                </div>
              </div>

              <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <!-- Balance Card -->
                <div class="lg:col-span-2 bg-white dark:bg-[#111827] rounded-lg p-6 border border-[#E2E8F0] dark:border-[#1E293B] shadow-sm flex flex-col justify-between relative overflow-hidden">
                  <div class="absolute top-0 right-0 p-4 opacity-5"><span class="material-symbols-outlined text-[120px]">account_balance_wallet</span></div>
                  <div class="flex flex-col gap-1 z-10">
                    <p class="text-slate-500 dark:text-slate-400 text-sm font-semibold uppercase tracking-wider">Total Balance</p>
                    <div class="flex items-baseline gap-2 flex-wrap">
                      <h2 class="text-primary text-5xl font-bold tracking-tight">12,450.00 <span class="text-3xl font-medium text-slate-400 dark:text-slate-600">ROO</span></h2>
                    </div>
                    <p class="text-slate-500 dark:text-slate-400 text-lg font-medium mt-1">≈ $4,233.00 USD</p>
                  </div>
                  <div class="flex flex-wrap gap-3 mt-8 z-10">
                    <button class="flex items-center justify-center gap-2 h-11 px-6 bg-primary hover:bg-amber-600 text-white text-sm font-bold rounded-lg transition-all shadow-md">
                      <span class="material-symbols-outlined text-[20px]">savings</span> Earn Yield
                    </button>
                    <button class="flex items-center justify-center gap-2 h-11 px-6 bg-white dark:bg-slate-800 border border-primary/30 text-primary hover:bg-primary/5 text-sm font-bold rounded-lg transition-all">
                      <span class="material-symbols-outlined text-[20px]">payments</span> Spend
                    </button>
                  </div>
                </div>
                <!-- Mini Stats -->
                <div class="flex flex-col gap-4">
                  <div class="flex-1 bg-white dark:bg-[#111827] rounded-lg p-5 border border-[#E2E8F0] dark:border-[#1E293B] shadow-sm flex flex-col justify-center">
                    <div class="flex items-center justify-between mb-2">
                      <p class="text-slate-500 text-xs font-semibold uppercase">Current Staking APY</p>
                      <span class="material-symbols-outlined text-primary text-xl">trending_up</span>
                    </div>
                    <div class="flex items-end gap-2">
                      <p class="text-[#0F172A] dark:text-white text-2xl font-bold">5.2%</p>
                      <p class="text-green-600 text-sm font-medium mb-1 bg-green-50 dark:bg-green-900/20 px-1.5 py-0.5 rounded">+0.05%</p>
                    </div>
                  </div>
                  <div class="flex-1 bg-white dark:bg-[#111827] rounded-lg p-5 border border-[#E2E8F0] dark:border-[#1E293B] shadow-sm flex flex-col justify-center">
                    <div class="flex items-center justify-between mb-2">
                      <p class="text-slate-500 text-xs font-semibold uppercase">Total Earned</p>
                      <span class="material-symbols-outlined text-primary text-xl">monetization_on</span>
                    </div>
                    <div class="flex items-end gap-2">
                      <p class="text-[#0F172A] dark:text-white text-2xl font-bold">845.00 ROO</p>
                      <p class="text-green-600 text-sm font-medium mb-1">+120 this month</p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Transactions -->
              <div class="flex flex-col gap-4">
                <div class="flex items-center justify-between">
                  <h3 class="text-xl font-bold text-[#0F172A] dark:text-white">Recent Activity</h3>
                  <a href="#" class="text-sm font-medium text-primary hover:text-amber-600 flex items-center gap-1">View All <span class="material-symbols-outlined text-sm">arrow_forward</span></a>
                </div>
                <div class="bg-white dark:bg-[#111827] rounded-lg border border-[#E2E8F0] dark:border-[#1E293B] shadow-sm overflow-hidden">
                  <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                      <thead>
                        <tr class="bg-slate-50 dark:bg-slate-800/50 border-b border-[#E2E8F0] dark:border-[#1E293B]">
                          <th class="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider w-1/4">Transaction Type</th>
                          <th class="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider w-1/4">Date</th>
                          <th class="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right w-1/4">Amount</th>
                          <th class="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right w-1/4">Status</th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-[#E2E8F0] dark:divide-[#1E293B]">
                        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                          <td class="py-4 px-6"><div class="flex items-center gap-3"><div class="bg-green-100 dark:bg-green-900/30 p-2 rounded-full text-green-600 dark:text-green-400"><span class="material-symbols-outlined text-sm font-bold">arrow_downward</span></div><div><p class="text-sm font-semibold text-[#0F172A] dark:text-white">Staking Reward</p><p class="text-xs text-slate-500">Yield Payout #4402</p></div></div></td>
                          <td class="py-4 px-6"><p class="text-sm text-slate-600 dark:text-slate-300">Oct 24, 2023</p></td>
                          <td class="py-4 px-6 text-right"><p class="text-sm font-bold text-green-600">+ 45.20 ROO</p></td>
                          <td class="py-4 px-6 text-right"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">Completed</span></td>
                        </tr>
                      </tbody>
                    </table>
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
export class WalletComponent {}
