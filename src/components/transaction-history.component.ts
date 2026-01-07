
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-transaction-history',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-[#f8f8f5] dark:bg-[#221e10] text-[#0F172A] dark:text-white min-h-screen flex flex-col font-display" style="--color-primary: #f2b90d;">
      <header class="w-full bg-white dark:bg-[#1a160b] border-b border-[#E2E8F0] dark:border-[#332f25] sticky top-0 z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <div class="size-8 text-primary"><svg fill="currentColor" viewBox="0 0 48 48" class="w-full h-full"><path d="M44 11.2727C44 14.0109 39.8386 16.3957 33.69 17.6364C39.8386 18.877 44 21.2618 44 24C44 26.7382 39.8386 29.123 33.69 30.3636C39.8386 31.6043 44 33.9891 44 36.7273C44 40.7439 35.0457 44 24 44C12.9543 44 4 40.7439 4 36.7273C4 33.9891 8.16144 31.6043 14.31 30.3636C8.16144 29.123 4 26.7382 4 24C4 21.2618 8.16144 18.877 14.31 17.6364C8.16144 16.3957 4 14.0109 4 11.2727C4 7.25611 12.9543 4 24 4C35.0457 4 44 7.25611 44 11.2727Z"/></svg></div>
            <span class="text-xl font-bold tracking-tight">NOAI</span>
          </div>
          <div class="flex items-center gap-4">
            <div class="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-[#f8f8f5] dark:bg-[#2a261b] rounded-full border border-[#E2E8F0] dark:border-[#332f25]">
              <span class="material-symbols-outlined text-primary text-sm">account_balance_wallet</span>
              <span class="text-sm font-semibold tabular-nums">2,450.00 ROO</span>
            </div>
          </div>
        </div>
      </header>

      <main class="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 class="text-3xl md:text-4xl font-black text-[#0F172A] dark:text-white tracking-tight mb-2">Transaction History</h1>
        <p class="text-gray-600 dark:text-gray-400 max-w-2xl mb-8">Official ledger of all RooCoin movements associated with your account.</p>

        <div class="bg-white dark:bg-[#1a160b] rounded-lg border border-[#E2E8F0] dark:border-[#332f25] shadow-sm">
          <div class="overflow-x-auto">
            <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
              <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-[#221e10] dark:text-gray-400 border-b border-[#E2E8F0] dark:border-[#332f25]">
                <tr>
                  <th class="px-6 py-4 font-semibold whitespace-nowrap">Date</th>
                  <th class="px-6 py-4 font-semibold whitespace-nowrap">Transaction ID</th>
                  <th class="px-6 py-4 font-semibold whitespace-nowrap">Type</th>
                  <th class="px-6 py-4 font-semibold whitespace-nowrap w-1/3">Description</th>
                  <th class="px-6 py-4 font-semibold whitespace-nowrap text-right">Amount</th>
                  <th class="px-6 py-4 font-semibold whitespace-nowrap text-center">Status</th>
                </tr>
              </thead>
              <tbody class="bg-white dark:bg-[#1a160b]">
                <tr class="hover:bg-gray-50 dark:hover:bg-[#221e10] transition-colors">
                  <td class="px-6 py-4 font-medium text-[#0F172A] dark:text-white whitespace-nowrap">Oct 24, 2023 <div class="text-xs text-gray-400 font-normal mt-0.5">14:30 PM</div></td>
                  <td class="px-6 py-4 font-mono text-xs text-gray-500">#8821-X92</td>
                  <td class="px-6 py-4"><span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300 border border-purple-200 dark:border-purple-800">Staking</span></td>
                  <td class="px-6 py-4 font-medium text-[#0F172A] dark:text-white">Weekly Content Staking <div class="text-xs text-gray-400 font-normal mt-0.5">Reward for verifying 12 AI-free posts</div></td>
                  <td class="px-6 py-4 text-right tabular-nums"><span class="text-primary font-bold text-base">+ 50.00</span> <span class="text-xs text-gray-400 ml-1">ROO</span></td>
                  <td class="px-6 py-4 text-center"><div class="inline-flex items-center justify-center p-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"><span class="material-symbols-outlined text-[16px]">check</span></div></td>
                </tr>
                <!-- More rows typically here -->
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  `
})
export class TransactionHistoryComponent {}
