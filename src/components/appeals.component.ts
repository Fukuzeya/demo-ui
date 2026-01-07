
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-appeals',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-[#F8FAFC] dark:bg-[#10221c] font-display text-[#0F172A] dark:text-white" style="--color-primary: #0fb37c;">
      <div class="relative flex min-h-screen w-full flex-col overflow-x-hidden">
        <header class="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-[#E2E8F0] bg-white dark:bg-[#152e26] px-6 py-3 shadow-sm">
          <div class="flex items-center gap-4 text-[#0F172A] dark:text-white">
            <div class="flex items-center gap-2">
              <div class="size-8 flex items-center justify-center rounded bg-[#0F172A] text-white">
                <span class="material-symbols-outlined text-xl">gavel</span>
              </div>
              <h2 class="text-xl font-black tracking-tight">NOAI</h2>
            </div>
          </div>
          <div class="flex flex-1 justify-end gap-8">
            <div class="flex gap-3 items-center">
              <div class="flex items-center gap-2 rounded-lg bg-[#f6f8f7] dark:bg-[#1e3b33] border border-[#E2E8F0] dark:border-[#2a5247] px-3 py-1.5 h-9">
                <span class="material-symbols-outlined text-primary text-lg">token</span>
                <span class="text-sm font-bold font-mono">1,240 ROO</span>
              </div>
            </div>
          </div>
        </header>

        <div class="flex h-full grow flex-col max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div class="flex flex-col gap-1">
              <h1 class="text-3xl font-black tracking-tight">Appeals Center</h1>
              <p class="text-slate-500 dark:text-gray-400 text-base font-normal">Manage disputes and verify human authorship.</p>
            </div>
            <button class="flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white dark:bg-[#1e3b33] dark:border-[#2a5247] px-4 py-2 text-sm font-medium shadow-sm hover:bg-gray-50 transition-colors">
              <span class="material-symbols-outlined text-lg">history</span> Export Log
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div class="flex flex-col gap-1 rounded-lg border border-[#E2E8F0] bg-white dark:bg-[#152e26] dark:border-[#2a5247] p-5 shadow-sm relative overflow-hidden group">
              <p class="text-slate-500 dark:text-gray-400 text-sm font-medium uppercase tracking-wider">Total Appeals</p>
              <p class="text-3xl font-bold tracking-tight">12</p>
              <div class="mt-2 flex items-center gap-1 text-xs text-[#10B981] font-medium"><span class="material-symbols-outlined text-sm">trending_up</span> <span>+2 this week</span></div>
            </div>
            <div class="flex flex-col gap-1 rounded-lg border border-[#E2E8F0] bg-white dark:bg-[#152e26] dark:border-[#2a5247] p-5 shadow-sm relative overflow-hidden group">
              <p class="text-slate-500 dark:text-gray-400 text-sm font-medium uppercase tracking-wider">Success Rate</p>
              <p class="text-3xl font-bold tracking-tight">75%</p>
            </div>
            <div class="flex flex-col gap-1 rounded-lg border border-[#E2E8F0] bg-white dark:bg-[#152e26] dark:border-[#2a5247] p-5 shadow-sm relative overflow-hidden group">
              <p class="text-slate-500 dark:text-gray-400 text-sm font-medium uppercase tracking-wider">RooCoin at Risk</p>
              <p class="text-3xl font-bold tracking-tight">450 ROO</p>
              <div class="mt-2 flex items-center gap-1 text-xs text-[#E11D48] font-medium"><span class="material-symbols-outlined text-sm">error</span> <span>Action required on 2 cases</span></div>
            </div>
          </div>

          <div class="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
            <div class="xl:col-span-7 flex flex-col gap-4">
              <h3 class="text-lg font-bold">Recent History</h3>
              <div class="overflow-hidden rounded-lg border border-[#E2E8F0] bg-white dark:bg-[#152e26] dark:border-[#2a5247] shadow-sm">
                <table class="w-full text-left border-collapse">
                  <thead>
                    <tr class="bg-gray-50/50 dark:bg-[#1e3b33] border-b border-[#E2E8F0] dark:border-[#2a5247]">
                      <th class="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-gray-400">Case ID</th>
                      <th class="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-gray-400">Date</th>
                      <th class="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-gray-400">Type</th>
                      <th class="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-gray-400">Status</th>
                      <th class="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-gray-400 text-right">Outcome</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-[#E2E8F0] dark:divide-[#2a5247]">
                    <tr class="group hover:bg-slate-50 dark:hover:bg-[#1e3b33] transition-colors cursor-pointer">
                      <td class="px-5 py-4"><span class="font-mono text-sm font-bold">#4921</span></td>
                      <td class="px-5 py-4"><div class="text-sm">Oct 24, 2023</div><div class="text-xs text-slate-500">10:42 AM</div></td>
                      <td class="px-5 py-4"><div class="flex items-center gap-2"><span class="material-symbols-outlined text-slate-400 text-lg">image</span><span class="text-sm">Image Post</span></div></td>
                      <td class="px-5 py-4"><span class="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 px-2.5 py-1 text-xs font-medium text-[#10B981] border border-emerald-100 dark:border-emerald-800"><span class="size-1.5 rounded-full bg-[#10B981]"></span> Approved</span></td>
                      <td class="px-5 py-4 text-right"><div class="flex items-center justify-end gap-1 text-[#10B981]"><span class="text-sm font-bold">+50 ROO</span><span class="material-symbols-outlined text-base">verified</span></div></td>
                    </tr>
                    <tr class="group hover:bg-slate-50 dark:hover:bg-[#1e3b33] transition-colors cursor-pointer">
                      <td class="px-5 py-4"><span class="font-mono text-sm font-bold">#4810</span></td>
                      <td class="px-5 py-4"><div class="text-sm">Oct 20, 2023</div><div class="text-xs text-slate-500">02:15 PM</div></td>
                      <td class="px-5 py-4"><div class="flex items-center gap-2"><span class="material-symbols-outlined text-slate-400 text-lg">article</span><span class="text-sm">Article</span></div></td>
                      <td class="px-5 py-4"><span class="inline-flex items-center gap-1.5 rounded-full bg-rose-50 dark:bg-rose-900/30 px-2.5 py-1 text-xs font-medium text-[#E11D48] border border-rose-100 dark:border-rose-800"><span class="size-1.5 rounded-full bg-[#E11D48]"></span> Rejected</span></td>
                      <td class="px-5 py-4 text-right"><div class="text-sm font-bold text-slate-500 dark:text-gray-400">Content Removed</div><div class="text-xs text-slate-400">Violation C2</div></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div class="xl:col-span-5">
              <div class="rounded-lg border border-[#E2E8F0] bg-white dark:bg-[#152e26] dark:border-[#2a5247] shadow-sm flex flex-col">
                <div class="px-6 py-4 border-b border-[#E2E8F0] dark:border-[#2a5247] bg-gray-50/50 dark:bg-[#1e3b33]">
                  <h3 class="text-lg font-bold flex items-center gap-2"><span class="material-symbols-outlined text-primary">gavel</span> Submit Appeal Evidence</h3>
                </div>
                <div class="p-6 flex flex-col gap-6">
                  <div class="flex flex-col gap-1.5">
                    <label class="text-sm font-semibold">Case Reference</label>
                    <select class="w-full h-10 rounded-lg border border-[#E2E8F0] bg-white dark:bg-[#152e26] dark:border-[#2a5247] pl-3 pr-10 text-sm focus:border-[#0F172A] focus:ring-1 focus:ring-[#0F172A]"><option>Select a flagged item...</option></select>
                  </div>
                  <div class="flex flex-col gap-1.5">
                    <label class="text-sm font-semibold">Defense Argument</label>
                    <textarea class="w-full min-h-[100px] rounded-lg border border-[#E2E8F0] bg-white dark:bg-[#152e26] dark:border-[#2a5247] p-3 text-sm focus:border-[#0F172A] focus:ring-1 focus:ring-[#0F172A] resize-none" placeholder="Describe your creation process..."></textarea>
                  </div>
                  <div class="flex gap-3 pt-2">
                    <button class="flex-1 rounded-lg border border-[#E2E8F0] bg-white dark:bg-[#152e26] dark:border-[#2a5247] px-4 py-2.5 text-sm font-bold hover:bg-gray-50 transition-colors">Save Draft</button>
                    <button class="flex-1 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-[#0da06f] transition-colors shadow-sm flex items-center justify-center gap-2"><span>Submit Appeal</span><span class="material-symbols-outlined text-sm">send</span></button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class AppealsComponent {}
