
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contract',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="h-screen w-full font-display text-deep-navy dark:text-white antialiased overflow-hidden bg-background-light dark:bg-background-dark" style="--color-primary: #170f29; --color-bg-light: #f7f6f8; --color-bg-dark: #17141e;">
      <!-- Background Layer -->
      <div class="fixed inset-0 z-0 opacity-20 pointer-events-none" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuB1R84YSpDQPGZWqui2VmJs7HuV489ZugLuJCG40fy3whDl--13Gm_PiuyXkMEWuPNeMtYSuDZXurl1umR9hT53ShR6gM3_bysW0peg4U8KXz8Y43qcyAdO3HtYTm5mGHGo-sHpUfPLjdA5mQw69_o_0mRGi7vkQ8l75Q5lAaNxJC0utz7F4diSICofsBAt_D3tiXYW_7ZEWojBJ296hk4KTIDzmv4UTAyzegKKNz4W5pYUpRrztb0tsAlkVj5tPUyKaE-s9-ubnn4'); background-size: cover;"></div>
      
      <!-- Modal Overlay -->
      <div class="relative z-10 flex h-full w-full flex-col items-center justify-center bg-primary/40 backdrop-blur-sm p-4">
        <!-- Modal Container -->
        <div class="flex flex-col w-full max-w-[800px] max-h-[90vh] bg-white dark:bg-[#1e1b24] rounded-xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-700">
          
          <!-- Header -->
          <div class="flex flex-col border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#23202b] px-8 py-6">
            <div class="flex justify-between items-start mb-4">
              <div class="flex items-center gap-3">
                <div class="h-10 w-10 bg-primary text-white rounded-lg flex items-center justify-center">
                  <span class="material-symbols-outlined text-2xl">policy</span>
                </div>
                <div>
                  <h1 class="text-xl font-bold text-primary dark:text-white leading-tight">The Humanity Contract</h1>
                  <p class="text-slate-500 text-sm font-medium">Zero-AI Policy Agreement</p>
                </div>
              </div>
              <div class="flex items-center gap-2 px-3 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-full border border-green-100 dark:border-green-800">
                <span class="material-symbols-outlined text-[18px]">verified_user</span>
                <span class="text-xs font-bold uppercase tracking-wider">Secure Doc</span>
              </div>
            </div>
            
            <!-- Meta Data Strip -->
            <div class="flex flex-wrap gap-4 text-xs font-mono text-slate-500 dark:text-slate-400 bg-white dark:bg-[#17141e] p-3 rounded border border-slate-200 dark:border-slate-700">
              <span class="flex items-center gap-1">
                <span class="material-symbols-outlined text-[14px]">fingerprint</span>
                REF: #HUM-2024-X92
              </span>
              <span class="hidden sm:inline text-slate-300">|</span>
              <span class="flex items-center gap-1">
                <span class="material-symbols-outlined text-[14px]">schedule</span>
                TIMESTAMP: <span>2023-10-27 14:02:11 UTC</span>
              </span>
              <span class="hidden sm:inline text-slate-300">|</span>
              <span class="flex items-center gap-1 text-primary dark:text-indigo-400 font-bold">
                STATUS: PENDING SIGNATURE
              </span>
            </div>
          </div>

          <!-- Content -->
          <div class="flex-1 overflow-y-auto p-8 bg-slate-100 dark:bg-[#17141e]">
            <div class="bg-white dark:bg-[#1e1b24] shadow-sm border border-slate-200 dark:border-slate-700 p-8 min-h-full rounded-lg max-w-[700px] mx-auto">
              <div class="mb-8 text-center pb-6 border-b border-slate-100 dark:border-slate-800">
                <h2 class="font-display font-bold text-2xl text-primary dark:text-white mb-2">TERMS OF HUMAN AUTHENTICITY</h2>
                <p class="text-slate-500 text-sm">Valid as of October 2023</p>
              </div>

              <div class="mb-8">
                <h3 class="text-primary dark:text-white tracking-tight text-lg font-bold leading-tight flex items-center gap-2 mb-3">
                  <span class="bg-primary/10 text-primary dark:text-white dark:bg-white/10 w-6 h-6 rounded flex items-center justify-center text-xs">1</span>
                  The Pledge of Origin
                </h3>
                <p class="text-slate-700 dark:text-slate-300 text-[15px] leading-relaxed pl-8 text-justify">
                  I certify that I am a biological human being and that all content uploaded, shared, or distributed through my account on the NOAI platform originates exclusively from human creativity and effort. I acknowledge that the use of Generative AI tools (LLMs, image generators, synthetic voice) to create primary content is strictly prohibited.
                </p>
              </div>

              <div class="mb-8">
                <h3 class="text-primary dark:text-white tracking-tight text-lg font-bold leading-tight flex items-center gap-2 mb-3">
                  <span class="bg-primary/10 text-primary dark:text-white dark:bg-white/10 w-6 h-6 rounded flex items-center justify-center text-xs">2</span>
                  RooCoin Bond & Accountability
                </h3>
                <p class="text-slate-700 dark:text-slate-300 text-[15px] leading-relaxed pl-8 text-justify">
                  I understand that to activate my account, a refundable bond of <span class="font-bold text-primary dark:text-white">50.00 ROC (RooCoin)</span> will be staked. This bond serves as a trust anchor. If my content is flagged and verified as AI-generated by the Community Consensus Protocol, this bond will be forfeited to the Community Treasury, and my account will be subject to the "Three-Strike" suspension policy.
                </p>
              </div>

              <div class="mb-8">
                <h3 class="text-primary dark:text-white tracking-tight text-lg font-bold leading-tight flex items-center gap-2 mb-3">
                  <span class="bg-primary/10 text-primary dark:text-white dark:bg-white/10 w-6 h-6 rounded flex items-center justify-center text-xs">3</span>
                  Verification Rights
                </h3>
                <p class="text-slate-700 dark:text-slate-300 text-[15px] leading-relaxed pl-8 text-justify">
                  I grant NOAI the right to employ cryptographic provenance checks and random "Proof-of-Humanity" challenges. Failure to respond to a challenge within the allotted timeframe may result in temporary account freezing until manual verification is completed.
                </p>
              </div>

              <div class="mb-4">
                <h3 class="text-primary dark:text-white tracking-tight text-lg font-bold leading-tight flex items-center gap-2 mb-3">
                  <span class="bg-primary/10 text-primary dark:text-white dark:bg-white/10 w-6 h-6 rounded flex items-center justify-center text-xs">4</span>
                  Legal Recourse
                </h3>
                <p class="text-slate-700 dark:text-slate-300 text-[15px] leading-relaxed pl-8 text-justify">
                  This agreement constitutes a binding digital contract. By appending my digital signature below, I waive any right to claim ignorance of platform policies regarding synthetic media.
                </p>
              </div>
            </div>
          </div>

          <!-- Footer / Signature -->
          <div class="bg-white dark:bg-[#1e1b24] border-t border-slate-200 dark:border-slate-700 p-8 z-20 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
            <div class="flex gap-4 p-4 mb-6 bg-primary/5 dark:bg-primary/20 border border-primary/10 rounded-lg items-start">
              <span class="material-symbols-outlined text-primary dark:text-indigo-300 mt-0.5">monetization_on</span>
              <div>
                <h4 class="text-sm font-bold text-primary dark:text-white">Account Activation Stake</h4>
                <p class="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  By signing, you authorize the locking of <span class="font-mono font-medium text-primary dark:text-white">50 ROC</span>. This amount is refundable upon account closure, provided no policy violations occurred.
                </p>
              </div>
            </div>
            
            <div class="flex flex-col md:flex-row gap-6 items-end">
              <div class="flex-1 w-full">
                <label for="signature" class="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Digital Signature</label>
                <div class="relative">
                  <input type="text" id="signature" class="w-full bg-slate-50 dark:bg-[#17141e] border border-slate-300 dark:border-slate-600 rounded px-4 py-3 text-primary dark:text-white font-serif italic text-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-slate-400 placeholder:font-sans placeholder:not-italic placeholder:text-sm" placeholder="Type 'I AGREE' or your full name">
                  <div class="absolute right-3 top-3 text-slate-400 pointer-events-none">
                    <span class="material-symbols-outlined text-lg">edit_note</span>
                  </div>
                </div>
                <p class="text-xs text-slate-400 mt-2">By typing your name, you execute this contract legally.</p>
              </div>
              
              <div class="flex gap-3 w-full md:w-auto shrink-0">
                <button class="flex-1 md:flex-none px-6 py-3 rounded text-slate-500 font-medium hover:text-slate-800 dark:hover:text-slate-200 transition-colors text-sm">
                  Decline & Logout
                </button>
                <button class="flex-1 md:flex-none bg-primary hover:bg-[#2a2442] text-white px-8 py-3 rounded shadow-lg shadow-primary/20 font-medium transition-all flex items-center justify-center gap-2 group">
                  <span>Sign & Accept</span>
                  <span class="material-symbols-outlined text-sm group-hover:translate-x-0.5 transition-transform">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
          
          <div class="mt-4 text-center pb-4">
            <p class="text-xs text-primary/60 dark:text-slate-500 font-medium flex items-center justify-center gap-2">
              <span class="material-symbols-outlined text-[14px]">lock</span>
              256-bit Encrypted Transaction. Powered by RooCoin Blockchain.
            </p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ContractComponent {}
