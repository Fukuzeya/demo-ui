
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen flex flex-col font-display text-text-main" style="--color-primary: #170f29; --color-bg-light: #f8fafc; --color-bg-dark: #0f172a; --color-text-main: #1e293b;">
      <!-- Top Navigation -->
      <header class="w-full bg-white dark:bg-[#1e293b] border-b border-border-subtle dark:border-gray-700 px-8 py-4 sticky top-0 z-50">
        <div class="max-w-7xl mx-auto flex items-center justify-between">
          <div class="flex items-center gap-3 text-primary dark:text-white">
            <div class="size-6 bg-primary dark:bg-white text-white dark:text-primary rounded flex items-center justify-center">
              <span class="material-symbols-outlined text-lg">shield_lock</span>
            </div>
            <h1 class="text-xl font-bold tracking-tight">NOAI</h1>
          </div>
          <div class="flex items-center gap-4">
            <div class="hidden md:flex items-center gap-6">
              <a href="#" class="text-sm font-medium text-text-muted hover:text-primary dark:text-gray-400 dark:hover:text-white transition-colors">Platform Status</a>
              <a href="#" class="text-sm font-medium text-text-muted hover:text-primary dark:text-gray-400 dark:hover:text-white transition-colors">Help Center</a>
            </div>
            
            <!-- Theme Toggle -->
            <button 
              (click)="toggleTheme()" 
              class="flex items-center justify-center p-2 rounded-full text-text-muted hover:bg-gray-100 hover:text-primary dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-primary/50"
              [attr.aria-label]="isDarkMode() ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
            >
              <span class="material-symbols-outlined text-[20px]">
                {{ isDarkMode() ? 'light_mode' : 'dark_mode' }}
              </span>
            </button>
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <main class="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-background-light dark:bg-background-dark">
        <div class="max-w-6xl w-full bg-white dark:bg-[#1e293b] rounded-xl shadow-lg border border-border-subtle dark:border-gray-700 overflow-hidden flex flex-col lg:flex-row">
          
          <!-- Left Side: Login -->
          <div class="flex-1 p-8 lg:p-12 lg:border-r border-border-subtle dark:border-gray-700">
            <div class="max-w-md mx-auto h-full flex flex-col justify-center">
              <div class="mb-8">
                <h2 class="text-2xl font-bold text-primary dark:text-white mb-2">Welcome Back</h2>
                <p class="text-text-muted dark:text-gray-400 text-sm">Securely access your RooCoin wallet and feed.</p>
              </div>
              
              <form action="#" class="space-y-6">
                <div class="space-y-1">
                  <label for="login-id" class="block text-sm font-medium text-text-main dark:text-gray-300">Official ID or Email</label>
                  <div class="relative rounded-lg shadow-sm">
                    <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                      <span class="material-symbols-outlined text-gray-400 text-[20px]">person</span>
                    </div>
                    <input type="text" id="login-id" class="block w-full rounded-lg border-border-subtle dark:border-gray-600 pl-10 py-3 text-sm focus:border-primary focus:ring-primary dark:bg-gray-800 dark:text-white sm:text-sm" placeholder="user@noai.secure">
                  </div>
                </div>

                <div class="space-y-1">
                  <label for="login-password" class="block text-sm font-medium text-text-main dark:text-gray-300">Security Key / Password</label>
                  <div class="relative rounded-lg shadow-sm">
                    <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                      <span class="material-symbols-outlined text-gray-400 text-[20px]">key</span>
                    </div>
                    <input type="password" id="login-password" class="block w-full rounded-lg border-border-subtle dark:border-gray-600 pl-10 pr-10 py-3 text-sm focus:border-primary focus:ring-primary dark:bg-gray-800 dark:text-white sm:text-sm" placeholder="••••••••">
                    <button type="button" class="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                      <span class="material-symbols-outlined text-[20px]">visibility</span>
                    </button>
                  </div>
                </div>

                <div class="flex items-center justify-between">
                  <div class="flex items-center">
                    <input id="remember-me" name="remember-me" type="checkbox" class="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary bg-gray-50 dark:bg-gray-800 dark:border-gray-600">
                    <label for="remember-me" class="ml-2 block text-sm text-text-muted dark:text-gray-400">Trust this device</label>
                  </div>
                  <div class="text-sm">
                    <a href="#" class="font-medium text-primary hover:text-primary/80 dark:text-blue-400 dark:hover:text-blue-300">Recover access?</a>
                  </div>
                </div>

                <div>
                  <button type="submit" class="flex w-full justify-center rounded-lg bg-primary py-3 px-4 text-sm font-bold text-white shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all">
                    <span class="flex items-center gap-2">
                      <span class="material-symbols-outlined text-[18px]">lock_open</span>
                      Access Account
                    </span>
                  </button>
                </div>
              </form>

              <div class="mt-8 pt-6 border-t border-border-subtle dark:border-gray-700 text-center">
                <p class="text-xs text-text-muted dark:text-gray-500">
                  Authorized personnel only. All access attempts are logged and monitored.
                </p>
              </div>
            </div>
          </div>

          <!-- Right Side: Registration -->
          <div class="flex-1 p-8 lg:p-12 bg-gray-50/50 dark:bg-black/20">
            <div class="max-w-md mx-auto h-full flex flex-col justify-center">
              <div class="mb-8">
                <h2 class="text-2xl font-bold text-primary dark:text-white mb-2">Join NOAI</h2>
                <p class="text-text-muted dark:text-gray-400 text-sm">Verify your humanity. Start earning RooCoin.</p>
              </div>
              
              <form action="#" class="space-y-5">
                <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div class="space-y-1">
                    <label for="first-name" class="block text-sm font-medium text-text-main dark:text-gray-300">First Name</label>
                    <input type="text" id="first-name" class="block w-full rounded-lg border-border-subtle dark:border-gray-600 px-4 py-3 text-sm focus:border-primary focus:ring-primary dark:bg-gray-800 dark:text-white" placeholder="Jane">
                  </div>
                  <div class="space-y-1">
                    <label for="last-name" class="block text-sm font-medium text-text-main dark:text-gray-300">Last Name</label>
                    <input type="text" id="last-name" class="block w-full rounded-lg border-border-subtle dark:border-gray-600 px-4 py-3 text-sm focus:border-primary focus:ring-primary dark:bg-gray-800 dark:text-white" placeholder="Doe">
                  </div>
                </div>

                <div class="space-y-1">
                  <label for="reg-email" class="block text-sm font-medium text-text-main dark:text-gray-300">Email Address</label>
                  <input type="email" id="reg-email" class="block w-full rounded-lg border-border-subtle dark:border-gray-600 px-4 py-3 text-sm focus:border-primary focus:ring-primary dark:bg-gray-800 dark:text-white" placeholder="jane.doe@example.com">
                </div>

                <div class="space-y-1">
                  <label for="reg-password" class="block text-sm font-medium text-text-main dark:text-gray-300">Create Password</label>
                  <div class="relative">
                    <input type="password" id="reg-password" class="block w-full rounded-lg border-border-subtle dark:border-gray-600 px-4 py-3 text-sm focus:border-primary focus:ring-primary dark:bg-gray-800 dark:text-white" placeholder="Minimum 12 characters">
                    <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                      <span class="material-symbols-outlined text-green-500 text-[20px] hidden">check_circle</span>
                    </div>
                  </div>
                  <!-- Password Strength Indicator -->
                  <div class="flex gap-1 mt-2 h-1">
                    <div class="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div class="h-full bg-red-500 w-full"></div>
                    </div>
                    <div class="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div class="h-full bg-orange-400 w-1/2"></div>
                    </div>
                    <div class="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                    <div class="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                  </div>
                  <p class="text-xs text-text-muted mt-1">Strength: Weak</p>
                </div>

                <div class="space-y-1">
                  <label for="confirm-password" class="block text-sm font-medium text-text-main dark:text-gray-300">Confirm Password</label>
                  <input type="password" id="confirm-password" class="block w-full rounded-lg border-border-subtle dark:border-gray-600 px-4 py-3 text-sm focus:border-primary focus:ring-primary dark:bg-gray-800 dark:text-white" placeholder="Re-enter password">
                </div>

                <div class="flex items-start">
                  <div class="flex h-5 items-center">
                    <input id="terms" name="terms" type="checkbox" class="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary bg-white dark:bg-gray-800 dark:border-gray-600">
                  </div>
                  <div class="ml-3 text-sm">
                    <label for="terms" class="font-medium text-text-muted dark:text-gray-400">I agree to the <a href="#" class="text-primary hover:underline dark:text-white">Terms of Service</a> and strict <a href="#" class="text-primary hover:underline dark:text-white">No-AI Policy</a>.</label>
                  </div>
                </div>

                <button type="button" class="flex w-full justify-center rounded-lg bg-primary/10 border border-primary/20 py-3 px-4 text-sm font-bold text-primary dark:text-white dark:bg-white/10 dark:border-white/20 hover:bg-primary hover:text-white dark:hover:bg-white dark:hover:text-primary transition-all">
                  <span class="flex items-center gap-2">
                    <span class="material-symbols-outlined text-[18px]">verified_user</span>
                    Create Secure ID
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>

      <!-- Footer -->
      <footer class="bg-white dark:bg-[#1e293b] border-t border-border-subtle dark:border-gray-700 py-6">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p class="text-xs text-text-muted dark:text-gray-500">© 2024 NOAI Inc. All rights reserved. Bank-grade security standards applied.</p>
          <div class="flex gap-6">
            <a href="#" class="text-xs text-text-muted hover:text-primary dark:text-gray-500 dark:hover:text-white">Privacy Policy</a>
            <a href="#" class="text-xs text-text-muted hover:text-primary dark:text-gray-500 dark:hover:text-white">Terms of Service</a>
            <a href="#" class="text-xs text-text-muted hover:text-primary dark:text-gray-500 dark:hover:text-white">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  `
})
export class LoginComponent {
  isDarkMode = signal(false);

  constructor() {
    // Check initial status from DOM if previously set, or simply default
    if (typeof document !== 'undefined') {
      this.isDarkMode.set(document.documentElement.classList.contains('dark'));
    }
  }

  toggleTheme() {
    this.isDarkMode.update(val => !val);
    if (this.isDarkMode()) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }
}
