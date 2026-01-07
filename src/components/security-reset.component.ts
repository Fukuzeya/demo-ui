
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-security-reset',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen text-slate-900 dark:text-white flex flex-col font-display antialiased selection:bg-primary selection:text-white bg-background-light dark:bg-background-dark" style="--color-primary: #273c6d; --color-bg-light: #f6f7f8; --color-bg-dark: #0F172A;">
      <div class="w-full border-b border-gray-200 dark:border-slate-700 bg-white dark:bg-[#131416] z-50">
        <div class="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 flex items-center justify-center bg-primary rounded text-white">
              <span class="material-symbols-outlined text-xl">shield_lock</span>
            </div>
            <div>
              <h1 class="text-sm font-bold tracking-tight text-slate-900 dark:text-white leading-none">NOAI</h1>
              <span class="text-[10px] font-medium tracking-wider text-slate-400 uppercase">Secure Systems</span>
            </div>
          </div>
          <div class="flex items-center gap-6">
            <div class="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
              <a href="#" class="hover:text-primary transition-colors flex items-center gap-1">
                <span class="material-symbols-outlined text-base">help</span> Help Center
              </a>
              <a href="#" class="hover:text-primary transition-colors flex items-center gap-1">
                <span class="material-symbols-outlined text-base">dns</span> System Status
              </a>
            </div>
            <div class="h-4 w-px bg-gray-200 dark:bg-slate-700 mx-2"></div>
            <a href="#" class="text-sm font-medium text-slate-900 dark:text-white hover:underline">Return to Login</a>
          </div>
        </div>
      </div>

      <main class="flex-grow flex items-center justify-center py-12 px-4 relative overflow-hidden">
        <div class="absolute inset-0 z-0 opacity-10 pointer-events-none" style="background-image: radial-gradient(#273c6d 1px, transparent 1px); background-size: 32px 32px;"></div>
        
        <div class="w-full max-w-[580px] z-10 flex flex-col gap-6">
          <div class="flex justify-between items-center text-xs text-slate-400 font-mono tracking-wide px-1">
            <div class="flex items-center gap-2">
              <span class="material-symbols-outlined text-sm text-green-500">lock</span>
              <span>ENCRYPTED CONNECTION (TLS 1.3)</span>
            </div>
            <div class="flex items-center gap-2">
              <span>IP: 203.0.113.195</span>
              <span class="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
            </div>
          </div>

          <div class="bg-white dark:bg-[#1E293B] border border-gray-200 dark:border-slate-700 rounded-lg shadow-2xl overflow-hidden relative">
            <div class="bg-gray-50 dark:bg-[#161f2d] border-b border-gray-200 dark:border-slate-700 px-8 py-6">
              <div class="flex justify-between items-center mb-2">
                <h2 class="text-lg font-bold text-slate-900 dark:text-white tracking-tight">Security Reset Protocol</h2>
                <span class="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded border border-primary/20">ID: #RESET-9921</span>
              </div>
              <div class="relative mt-6">
                <div class="absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 dark:bg-slate-700 -translate-y-1/2 rounded"></div>
                <div class="absolute top-1/2 left-0 w-1/3 h-0.5 bg-primary -translate-y-1/2 rounded transition-all duration-500"></div>
                <div class="relative flex justify-between w-full">
                  <div class="flex flex-col items-center gap-2 group cursor-pointer">
                    <div class="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold border-4 border-white dark:border-[#1E293B] z-10 shadow-sm">1</div>
                    <span class="text-[10px] uppercase font-bold tracking-wider text-primary">Identify</span>
                  </div>
                  <div class="flex flex-col items-center gap-2 group">
                    <div class="w-8 h-8 rounded-full bg-white dark:bg-[#1E293B] border-2 border-gray-300 dark:border-slate-700 text-slate-400 flex items-center justify-center text-sm font-bold z-10">2</div>
                    <span class="text-[10px] uppercase font-bold tracking-wider text-slate-400">Verify</span>
                  </div>
                  <div class="flex flex-col items-center gap-2 group">
                    <div class="w-8 h-8 rounded-full bg-white dark:bg-[#1E293B] border-2 border-gray-300 dark:border-slate-700 text-slate-400 flex items-center justify-center text-sm font-bold z-10">3</div>
                    <span class="text-[10px] uppercase font-bold tracking-wider text-slate-400">Update</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="p-8 flex flex-col gap-6">
              <div class="space-y-1">
                <h3 class="text-xl font-semibold text-slate-900 dark:text-white">Identity Verification</h3>
                <p class="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  Initiate credential recovery for your NOAI account. Unauthorized access attempts are logged and reported to RooCoin compliance.
                </p>
              </div>
              <form class="flex flex-col gap-5 mt-2">
                <div class="group">
                  <label class="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Registered Email or Wallet ID</label>
                  <div class="relative">
                    <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <span class="material-symbols-outlined text-[20px]">badge</span>
                    </div>
                    <input type="text" value="alex.chen@noai.sys" class="w-full pl-10 pr-10 py-3 bg-gray-50 dark:bg-[#0F172A] border border-gray-300 dark:border-slate-700 rounded text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-mono" placeholder="user@example.com or 0x...">
                    <div class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-green-500">
                      <span class="material-symbols-outlined text-[20px]">check_circle</span>
                    </div>
                  </div>
                  <p class="mt-1.5 text-xs text-slate-500 flex items-center gap-1">
                    <span class="material-symbols-outlined text-[14px]">info</span> Must match a verified account record.
                  </p>
                </div>

                <div class="bg-gray-50 dark:bg-[#161f2d] border border-gray-200 dark:border-slate-700 rounded p-4 flex items-center justify-between">
                  <div class="flex items-center gap-3">
                    <div class="relative flex items-center justify-center w-6 h-6 border-2 border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-transparent cursor-pointer hover:border-primary transition-colors"></div>
                    <span class="text-sm font-medium text-slate-700 dark:text-slate-300">I am human</span>
                  </div>
                  <div class="flex flex-col items-end">
                    <span class="material-symbols-outlined text-slate-400 dark:text-slate-600 text-2xl">security</span>
                    <span class="text-[9px] text-slate-400 dark:text-slate-600 uppercase font-bold tracking-wider mt-0.5">NOAI Guard</span>
                  </div>
                </div>

                <div class="pt-4 flex items-center gap-4">
                  <button type="button" class="flex-1 bg-primary hover:bg-[#334c85] text-white h-12 px-6 rounded font-semibold text-sm tracking-wide shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 group">
                    <span class="truncate">Proceed to Authorization</span>
                    <span class="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </button>
                </div>
              </form>
            </div>

            <div class="bg-gray-50 dark:bg-[#161f2d] border-t border-gray-200 dark:border-slate-700 px-8 py-4 flex justify-between items-center">
              <div class="flex items-center gap-2 text-xs text-slate-400">
                <span class="material-symbols-outlined text-sm">lock_clock</span>
                <span>Session expires in 09:42</span>
              </div>
              <a href="#" class="text-xs font-semibold text-primary hover:text-[#334c85] uppercase tracking-wide">Contact Support</a>
            </div>
          </div>
        </div>
      </main>

      <footer class="w-full border-t border-gray-200 dark:border-slate-700 bg-white dark:bg-[#131416] py-8">
        <div class="max-w-[1280px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div class="text-xs text-slate-400">© 2024 NOAI Secure Systems Inc. All rights reserved.</div>
          <div class="flex gap-6">
            <a href="#" class="text-xs text-slate-400 hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" class="text-xs text-slate-400 hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" class="text-xs text-slate-400 hover:text-primary transition-colors">RooCoin Compliance</a>
          </div>
        </div>
      </footer>
    </div>
  `
})
export class SecurityResetComponent {}
