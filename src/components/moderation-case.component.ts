
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-moderation-case',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-[#F8FAFC] text-[#0F172A] antialiased min-h-screen flex flex-col font-display" style="--color-primary: #ea1047;">
      <!-- Top Navigation -->
      <header class="bg-white border-b border-[#E2E8F0] sticky top-0 z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex h-16 items-center justify-between">
            <div class="flex items-center gap-8">
              <div class="flex items-center gap-3 cursor-pointer">
                <div class="w-8 h-8 flex items-center justify-center bg-[#0F172A] text-white rounded-lg">
                  <span class="material-symbols-outlined text-[20px]">verified_user</span>
                </div>
                <h1 class="text-[#0F172A] text-xl font-bold tracking-tight">NOAI</h1>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <div class="flex flex-col items-end mr-2">
                <span class="text-xs font-semibold text-[#0F172A]">Mod. Officer Sarah</span>
                <span class="text-[10px] text-[#64748B] tracking-wider">LEVEL 4 CLEARANCE</span>
              </div>
              <div class="w-9 h-9 rounded-full bg-slate-200 bg-cover bg-center" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuArGL6FCC3VaO78MuNAMqTobvfubvAtkBBo1_JnSCAxc2zlKLMRHGJaiouJDttE_ia8SHTUeY6pnYwb9PDww27H7h7mrggjDNHsjBE2M_RVZezPYxUXhHtuW87Jt7cpcgBCJlfIwWqTSM6iZ42qdF-OQDTZNzykaL3VbfpcarjcwsQZOWfH5aG1QXReqznpZ_vt_pPAjC4W3kPkWH81Zw-MlM2oeXwIHm-yM2oj0YxIqYmjEH6TmxXnV49U95SFBJ_FKCsuBFYntRY');"></div>
            </div>
          </div>
        </div>
      </header>

      <main class="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav aria-label="Breadcrumb" class="flex mb-6 text-sm text-[#64748B]">
          <ol class="flex items-center gap-2">
            <li><a class="hover:text-primary" href="#">Dashboard</a></li>
            <span class="material-symbols-outlined text-[16px]">chevron_right</span>
            <li><a class="hover:text-primary" href="#">Flagged Content</a></li>
            <span class="material-symbols-outlined text-[16px]">chevron_right</span>
            <li class="font-medium text-primary">Case #8291-X</li>
          </ol>
        </nav>

        <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
          <div>
            <div class="flex items-center gap-3 mb-1">
              <h2 class="text-3xl font-bold text-[#0F172A] tracking-tight">Moderation Case #8291-X</h2>
              <span class="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20 uppercase tracking-wide">High Priority</span>
            </div>
            <p class="text-[#64748B] text-sm flex items-center gap-2"><span class="material-symbols-outlined text-[16px]">schedule</span> Automated Analysis Report • 14 Oct 2023 • 14:02 UTC</p>
          </div>
          <div class="flex gap-3">
            <button class="flex items-center gap-2 px-4 py-2 bg-white border border-[#E2E8F0] rounded-lg text-sm font-semibold hover:bg-slate-50 transition-colors shadow-sm"><span class="material-symbols-outlined text-[20px]">download</span> Export Report</button>
            <button class="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-[#be0d39] transition-colors shadow-md"><span class="material-symbols-outlined text-[20px]">gavel</span> Finalize Decision</button>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div class="lg:col-span-8 flex flex-col gap-6">
            <div class="bg-white rounded-lg border-l-4 border-l-primary shadow-sm overflow-hidden">
              <div class="p-5 flex items-start gap-4">
                <div class="flex-shrink-0 w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-primary"><span class="material-symbols-outlined">warning</span></div>
                <div class="flex-1">
                  <h3 class="text-lg font-bold text-[#0F172A] mb-1">Status: Content Removed</h3>
                  <p class="text-[#64748B] text-sm leading-relaxed">Our Sentinel v4.2 engine has identified significant patterns consistent with LLM output. The content has been hidden from public view pending review or appeal.</p>
                </div>
              </div>
            </div>

            <div class="bg-white rounded-lg border border-[#E2E8F0] shadow-sm flex flex-col h-full">
              <div class="px-6 py-4 border-b border-[#E2E8F0] bg-slate-50 flex items-center justify-between rounded-t-lg">
                <div class="flex items-center gap-2"><span class="material-symbols-outlined text-[#64748B]">description</span><span class="font-semibold text-[#0F172A] text-sm">Post Content Analysis</span></div>
                <div class="flex items-center gap-4 text-xs font-mono text-[#64748B]">
                  <span class="flex items-center gap-1"><div class="w-2 h-2 rounded-full bg-primary"></div> AI DETECTED</span>
                  <span class="flex items-center gap-1"><div class="w-2 h-2 rounded-full bg-slate-300"></div> HUMAN</span>
                </div>
              </div>
              <div class="p-8 font-serif text-lg leading-relaxed text-slate-800">
                <div class="flex items-center gap-3 mb-6 pb-4 border-b border-dashed border-[#E2E8F0]">
                  <div class="w-10 h-10 rounded-full bg-gray-200 bg-cover bg-center" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuATJvBQ7mUMTK8HN5ECzibbJLq7UqoCVTdEWqcUeE2mrqABZUiZGznuw6MaNRqO93sw8-mQWg3ps2cC0gJCecO_T756InOlKB7YXK1F4w1QcGB6rMYh2NqwhSeVAY5CXIBpcCwAZt7O4UctRXcs16lxLPbMhX3MMFnPreRpam9PUKdcgth8QOSdR3XjOxvlnLjAAKAm5dbk2v8gNS8bC3vYXWKOwomlqYHW0rswW_4s8D-cfdU5QxAKTK2Iv2LoWeG5SEc-I4KfxMY');"></div>
                  <div><div class="font-bold text-base text-[#0F172A] font-sans">Alex_Crypto_99</div><div class="text-xs text-[#64748B] font-sans">Posted 2 hours ago</div></div>
                </div>
                <p class="mb-4">Hey community, I've been thinking a lot about the future of decentralized finance. <span class="bg-primary/15 border-b-2 border-primary cursor-help">The integration of blockchain technology into traditional banking systems represents a paradigm shift of unprecedented magnitude.</span> It's not just about currency; it's about the fundamental restructuring of trust in a digital age.</p>
                <p class="mb-4"><span class="bg-primary/15 border-b-2 border-primary cursor-help">Furthermore, the scalability solutions provided by Layer 2 protocols are essential for mass adoption, ensuring that transaction throughput meets global demand without compromising security.</span> I honestly believe RooCoin is positioned perfectly to leverage this.</p>
                <p>I'm just a guy who loves tech, but <span class="bg-primary/15 border-b-2 border-primary cursor-help">the synergistic effects of cross-chain interoperability cannot be overstated in this context.</span> Let's discuss!</p>
              </div>
            </div>
          </div>

          <div class="lg:col-span-4 flex flex-col gap-6">
            <div class="bg-white rounded-lg border border-[#E2E8F0] shadow-sm p-6 text-center relative overflow-hidden">
              <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-primary"></div>
              <h3 class="text-sm font-bold text-[#64748B] uppercase tracking-wider mb-6">AI Generation Probability</h3>
              <div class="relative w-48 h-48 mx-auto mb-6 flex items-center justify-center">
                <!-- Simple SVG Circle for gauge -->
                <svg class="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" fill="none" r="45" stroke="#F1F5F9" stroke-width="8"></circle>
                  <circle cx="50" cy="50" fill="none" r="45" stroke="#ea1047" stroke-dasharray="283" stroke-dashoffset="10" stroke-linecap="round" stroke-width="8"></circle>
                </svg>
                <div class="absolute inset-0 flex flex-col items-center justify-center">
                  <span class="text-5xl font-black text-[#0F172A] tracking-tighter">98%</span>
                  <span class="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded mt-1">CONFIRMED</span>
                </div>
              </div>
            </div>

            <div class="bg-[#0F172A] rounded-lg shadow-sm p-6 text-white relative overflow-hidden">
              <div class="flex items-center gap-3 mb-4">
                <div class="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"><span class="material-symbols-outlined text-[20px]">account_balance_wallet</span></div>
                <span class="font-bold text-sm tracking-wide">ROOCOIN WALLET</span>
              </div>
              <div class="flex justify-between items-end mb-6">
                <div><div class="text-3xl font-mono font-bold">1,240 RC</div><div class="text-xs text-slate-400 mt-1">Available Balance</div></div>
                <div class="text-right"><div class="text-xl font-mono font-bold text-primary">-50 RC</div><div class="text-xs text-primary/80 mt-1">Penalty Frozen</div></div>
              </div>
              <div class="p-3 bg-white/5 border border-white/10 rounded text-xs text-slate-300 leading-relaxed"><span class="material-symbols-outlined text-[14px] align-middle mr-1">info</span> Appealing this decision requires staking 100 RC.</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  `
})
export class ModerationCaseComponent {}
