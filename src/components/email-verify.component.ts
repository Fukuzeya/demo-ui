
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-email-verify',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen flex flex-col font-display antialiased text-deep-navy dark:text-white bg-background-light dark:bg-background-dark" style="--color-primary: #13a4ec; --color-text-main: #0F172A; --color-bg-light: #f6f7f8; --color-bg-dark: #101c22;">
      <!-- Header -->
      <header class="w-full bg-white dark:bg-background-dark border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between h-16">
            <div class="flex items-center gap-3">
              <div class="size-8 text-primary">
                <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full"><path d="M44 11.2727C44 14.0109 39.8386 16.3957 33.69 17.6364C39.8386 18.877 44 21.2618 44 24C44 26.7382 39.8386 29.123 33.69 30.3636C39.8386 31.6043 44 33.9891 44 36.7273C44 40.7439 35.0457 44 24 44C12.9543 44 4 40.7439 4 36.7273C4 33.9891 8.16144 31.6043 14.31 30.3636C8.16144 29.123 4 26.7382 4 24C4 21.2618 8.16144 18.877 14.31 17.6364C8.16144 16.3957 4 14.0109 4 11.2727C4 7.25611 12.9543 4 24 4C35.0457 4 44 7.25611 44 11.2727Z" fill="currentColor"/></svg>
              </div>
              <span class="text-deep-navy dark:text-white text-xl font-bold tracking-tight">NOAI</span>
            </div>
            <div class="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
              <span class="material-symbols-outlined text-emerald-600 text-[18px]">lock</span>
              <span class="text-xs font-semibold text-slate-600 dark:text-slate-300">Bank-Grade Security</span>
            </div>
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <main class="flex-grow flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div class="w-full max-w-lg">
          <div class="bg-white dark:bg-[#15232a] rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div class="h-1.5 w-full bg-gradient-to-r from-primary to-blue-400"></div>
            <div class="p-8 sm:p-10 flex flex-col items-center text-center">
              
              <div class="mb-6 relative group">
                <div class="absolute inset-0 bg-primary/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div class="relative size-20 bg-primary/10 rounded-full flex items-center justify-center text-primary border border-primary/10">
                  <span class="material-symbols-outlined text-[40px]">mark_email_unread</span>
                </div>
                <div class="absolute -bottom-1 -right-1 bg-white dark:bg-[#15232a] rounded-full p-1 border border-slate-100 dark:border-slate-800">
                  <span class="material-symbols-outlined text-emerald-500 text-[20px] block">shield_person</span>
                </div>
              </div>

              <h1 class="text-2xl font-bold text-deep-navy dark:text-white mb-3">Verify your email address</h1>
              
              <div class="space-y-4 mb-8">
                <p class="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  To maintain the integrity of the NOAI network and ensure a human-first environment, we need to verify your identity.
                </p>
                <div class="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-md p-3">
                  <p class="text-sm text-slate-700 dark:text-slate-200">
                    We've sent a secure link to <strong class="text-deep-navy dark:text-white font-semibold">john.doe&#64;example.com</strong>
                  </p>
                </div>
                <p class="text-xs text-slate-500 dark:text-slate-400">
                  Please click the link to activate your wallet and start earning <strong>RooCoin</strong>. The link expires in 30 minutes.
                </p>
              </div>

              <div class="w-full space-y-3">
                <button class="w-full flex items-center justify-center gap-2 bg-primary hover:bg-sky-500 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors duration-200 shadow-sm">
                  <span class="material-symbols-outlined text-[20px]">send</span>
                  Resend Verification Email
                </button>
                <div class="flex justify-center pt-2">
                  <a href="#" class="text-slate-500 hover:text-primary text-sm font-medium transition-colors duration-200 flex items-center gap-1">
                    <span class="material-symbols-outlined text-[16px]">help</span>
                    Didn't receive the email?
                  </a>
                </div>
              </div>
            </div>
            
            <div class="bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800 px-8 py-4 text-center">
              <p class="text-xs text-slate-500 flex items-center justify-center gap-1">
                <span class="material-symbols-outlined text-[14px]">lock</span>
                Protected by NOAI Human-Verification Protocols
              </p>
            </div>
          </div>

          <div class="mt-6 text-center space-y-2">
            <p class="text-xs text-slate-400 dark:text-slate-500">
              Wrong email address? <a href="#" class="text-primary hover:underline font-medium">Change email</a>
            </p>
          </div>
        </div>
      </main>

      <footer class="bg-white dark:bg-background-dark border-t border-slate-200 dark:border-slate-800 py-8">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-4">
          <div class="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
            <a href="#" class="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" class="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" class="hover:text-primary transition-colors">Anti-AI Policy</a>
          </div>
          <div class="text-center">
            <p class="text-xs text-slate-400 dark:text-slate-600">© 2024 NOAI Platform. Human-First Policy.</p>
            <p class="text-[10px] text-slate-300 dark:text-slate-700 mt-1 uppercase tracking-wider">Internal Currency: RooCoin</p>
          </div>
        </div>
      </footer>
    </div>
  `
})
export class EmailVerifyComponent {}
