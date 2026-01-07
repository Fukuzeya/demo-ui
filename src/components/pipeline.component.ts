
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pipeline',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display antialiased min-h-screen flex flex-col" style="--color-primary: #0f1729;">
      <header class="bg-white dark:bg-[#1e293b] border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50">
        <div class="px-6 h-16 flex items-center justify-between max-w-[1440px] mx-auto w-full">
          <div class="flex items-center gap-4">
            <div class="flex items-center gap-2 text-primary dark:text-white">
              <span class="material-symbols-outlined text-3xl">verified_user</span>
              <h1 class="text-xl font-bold tracking-tight">NOAI <span class="font-normal text-slate-500 dark:text-slate-400">Console</span></h1>
            </div>
            <div class="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-2"></div>
            <nav class="hidden md:flex gap-6 text-sm font-medium">
              <a href="#" class="text-primary dark:text-white border-b-2 border-primary dark:border-white py-5">Ingestion Pipeline</a>
              <a href="#" class="text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white transition-colors py-5">Audit Logs</a>
            </nav>
          </div>
          <div class="flex items-center gap-4">
            <div class="hidden sm:flex items-center gap-3 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-md border border-slate-200 dark:border-slate-700">
              <div class="flex items-center gap-1.5">
                <span class="material-symbols-outlined text-primary dark:text-white text-[20px]">account_balance_wallet</span>
                <span class="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Wallet</span>
              </div>
              <span class="text-sm font-bold text-primary dark:text-white font-mono">2,450 ROO</span>
            </div>
          </div>
        </div>
      </header>

      <main class="flex-1 w-full max-w-[1440px] mx-auto px-6 py-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div class="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-1">
              <span>Dashboard</span> <span class="material-symbols-outlined text-xs">chevron_right</span> <span>Pipeline Monitor</span>
            </div>
            <h2 class="text-2xl font-bold text-primary dark:text-white tracking-tight">Active Ingestion Pipeline</h2>
          </div>
          <div class="flex gap-3">
            <button class="flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-slate-700 rounded-md text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm">
              <span class="material-symbols-outlined text-[20px]">download</span> Export CSV
            </button>
            <button class="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-slate-800 dark:bg-white dark:text-primary dark:hover:bg-slate-200 text-white rounded-md text-sm font-bold shadow-sm transition-colors">
              <span class="material-symbols-outlined text-[20px]">add</span> New Submission
            </button>
          </div>
        </div>

        <!-- Metrics -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div class="bg-white dark:bg-[#1e293b] p-5 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm relative overflow-hidden group">
            <div class="flex justify-between items-start mb-2"><p class="text-sm font-medium text-slate-500 dark:text-slate-400">Total Submissions</p><span class="material-symbols-outlined text-slate-400">dataset</span></div>
            <div class="flex items-baseline gap-2"><h3 class="text-2xl font-bold text-primary dark:text-white">1,204</h3><span class="text-xs font-bold text-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 px-1.5 py-0.5 rounded">12%</span></div>
          </div>
          <div class="bg-white dark:bg-[#1e293b] p-5 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm relative overflow-hidden group">
            <div class="flex justify-between items-start mb-2"><p class="text-sm font-medium text-slate-500 dark:text-slate-400">Avg. Scan Latency</p><span class="material-symbols-outlined text-slate-400">speed</span></div>
            <div class="flex items-baseline gap-2"><h3 class="text-2xl font-bold text-primary dark:text-white">45ms</h3><span class="text-xs font-bold text-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 px-1.5 py-0.5 rounded">2.4%</span></div>
          </div>
          <div class="bg-white dark:bg-[#1e293b] p-5 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm relative overflow-hidden group">
            <div class="flex justify-between items-start mb-2"><p class="text-sm font-medium text-slate-500 dark:text-slate-400">Verification Rate</p><span class="material-symbols-outlined text-slate-400">gpp_good</span></div>
            <div class="flex items-baseline gap-2"><h3 class="text-2xl font-bold text-primary dark:text-white">98.2%</h3><span class="text-xs font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">Stable</span></div>
          </div>
          <div class="bg-white dark:bg-[#1e293b] p-5 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm relative overflow-hidden group">
            <div class="flex justify-between items-start mb-2"><p class="text-sm font-medium text-slate-500 dark:text-slate-400">Stake Locked</p><span class="material-symbols-outlined text-slate-400">lock</span></div>
            <div class="flex items-baseline gap-2"><h3 class="text-2xl font-bold text-primary dark:text-white">45.2k ROO</h3><span class="text-xs font-bold text-rose-500 bg-rose-50 dark:bg-rose-900/30 px-1.5 py-0.5 rounded">Active</span></div>
          </div>
        </div>

        <!-- Table -->
        <div class="bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
                  <th class="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-[120px]">ID</th>
                  <th class="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-[200px]">Timestamp</th>
                  <th class="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Content Hash</th>
                  <th class="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-[140px]">Stake (ROO)</th>
                  <th class="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-[160px]">Status</th>
                  <th class="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-[180px]">AI Probability</th>
                  <th class="px-6 py-4 w-[60px]"></th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200 dark:divide-slate-700">
                <tr class="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td class="px-6 py-4"><span class="text-sm font-mono font-medium text-primary dark:text-white">#8821</span></td>
                  <td class="px-6 py-4"><div class="flex flex-col"><span class="text-sm font-medium text-slate-900 dark:text-slate-200">Oct 24, 10:42 AM</span><span class="text-xs text-slate-500">2 mins ago</span></div></td>
                  <td class="px-6 py-4"><span class="text-sm font-mono text-slate-600 dark:text-slate-300">0x7d9...3a9f</span></td>
                  <td class="px-6 py-4"><span class="text-sm font-bold text-primary dark:text-white">50.00</span></td>
                  <td class="px-6 py-4"><div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20"><span class="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span><span class="text-xs font-bold uppercase tracking-wide">Human Review</span></div></td>
                  <td class="px-6 py-4"><div class="flex flex-col gap-1 w-full max-w-[140px]"><div class="flex justify-between text-xs mb-0.5"><span class="font-medium text-slate-700 dark:text-slate-300">45%</span><span class="text-slate-400">Uncertain</span></div><div class="h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden"><div class="h-full bg-amber-500 w-[45%]"></div></div></div></td>
                  <td class="px-6 py-4 text-right"><span class="material-symbols-outlined text-slate-400">more_horiz</span></td>
                </tr>
                <!-- More rows simulated in design -->
                <tr class="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors bg-white dark:bg-[#1e293b]">
                  <td class="px-6 py-4"><span class="text-sm font-mono font-medium text-primary dark:text-white">#8819</span></td>
                  <td class="px-6 py-4"><div class="flex flex-col"><span class="text-sm font-medium text-slate-900 dark:text-slate-200">Oct 24, 10:15 AM</span><span class="text-xs text-slate-500">27 mins ago</span></div></td>
                  <td class="px-6 py-4"><span class="text-sm font-mono text-slate-600 dark:text-slate-300">0x9f1...1d4a</span></td>
                  <td class="px-6 py-4"><span class="text-sm font-bold text-primary dark:text-white">100.00</span></td>
                  <td class="px-6 py-4"><div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"><span class="material-symbols-outlined text-[14px]">check_circle</span><span class="text-xs font-bold uppercase tracking-wide">Live</span></div></td>
                  <td class="px-6 py-4"><div class="flex flex-col gap-1 w-full max-w-[140px]"><div class="flex justify-between text-xs mb-0.5"><span class="font-medium text-slate-700 dark:text-slate-300">2%</span><span class="text-slate-400">Clean</span></div><div class="h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden"><div class="h-full bg-emerald-500 w-[2%]"></div></div></div></td>
                  <td class="px-6 py-4 text-right"><span class="material-symbols-outlined text-slate-400">more_horiz</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  `
})
export class PipelineComponent {}
