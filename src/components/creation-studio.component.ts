
import { Component, signal, computed, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

// Declare marked which is loaded via CDN in index.html
declare var marked: any;

@Component({
  selector: 'app-creation-studio',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 flex flex-col min-h-screen" style="--color-primary: #0f1729;">
      <header class="sticky top-0 z-50 bg-surface-light border-b border-border-light h-16 px-6 flex items-center justify-between shadow-subtle bg-white dark:bg-slate-900 dark:border-slate-800">
        <div class="flex items-center gap-3">
          <div class="size-8 bg-primary dark:bg-white dark:text-primary rounded-lg flex items-center justify-center text-white">
            <span class="material-symbols-outlined text-xl">security</span>
          </div>
          <h1 class="text-primary dark:text-white text-lg font-bold tracking-tight">NOAI <span class="text-slate-500 font-medium">Creation Studio</span></h1>
        </div>
        <div class="flex items-center gap-6">
          <div class="hidden md:flex items-center bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 gap-2">
            <span class="material-symbols-outlined text-slate-500 text-sm">account_balance_wallet</span>
            <div class="flex flex-col items-end leading-none">
              <span class="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Balance</span>
              <span class="text-sm font-bold text-primary dark:text-white">4,500 <span class="text-xs font-normal text-slate-500">RooCoin</span></span>
            </div>
          </div>
        </div>
      </header>

      <main class="flex-1 w-full max-w-[1600px] mx-auto p-4 md:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <!-- Editor -->
        <section class="lg:col-span-7 flex flex-col gap-6">
          <div class="flex flex-col gap-1">
            <h2 class="text-2xl font-bold text-primary dark:text-white tracking-tight">New Analysis</h2>
            <p class="text-slate-500 text-sm">Compose high-trust content for the NOAI network.</p>
          </div>
          <div class="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col">
            <div class="p-5 border-b border-slate-200 dark:border-slate-800">
              <label class="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Title</label>
              <input type="text" class="w-full text-xl font-bold text-primary dark:text-white bg-transparent border-none p-0 focus:ring-0 placeholder-slate-300" placeholder="Enter headline..." [value]="title()" (input)="updateTitle($event)">
            </div>
            <div class="px-4 py-2 bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex gap-1 items-center">
              <div class="flex items-center bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-md shadow-sm">
                <button (click)="insertMarkdown('bold')" class="p-1.5 text-slate-500 hover:text-primary active:bg-slate-100 dark:active:bg-slate-600 transition-colors" title="Bold">
                  <span class="material-symbols-outlined text-[20px]">format_bold</span>
                </button>
                <button (click)="insertMarkdown('italic')" class="p-1.5 text-slate-500 hover:text-primary active:bg-slate-100 dark:active:bg-slate-600 transition-colors" title="Italic">
                  <span class="material-symbols-outlined text-[20px]">format_italic</span>
                </button>
              </div>
              <button class="flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-md text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary shadow-sm ml-auto">
                <span class="material-symbols-outlined text-[18px]">add_photo_alternate</span> <span>Add Media</span>
              </button>
            </div>
            <div class="flex-1 min-h-[320px] p-5">
              <textarea 
                #editor
                class="w-full h-full resize-none border-none focus:ring-0 text-base text-slate-700 dark:text-slate-300 bg-transparent p-0 font-mono" 
                placeholder="Start writing in markdown..."
                [value]="content()"
                (input)="updateContent($event)">
              </textarea>
            </div>
            <div class="px-5 pb-5">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="relative group rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden bg-slate-50 dark:bg-slate-800">
                  <div class="aspect-video bg-cover bg-center" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuBLVxaxzkSDOH3LAU0WPF7Cy5yIFidOl8DGGcDX6_Mwy5PpBrDJGEh3s979G8LxDSFPMWJvfKGe71lItzTBaSzrcLImTMYjMtjc-bSOVcZ2OUTtGAwdXhGJ3xEKqEWZ4qlSjceGQmzJcgRQNmD9frF-Tlxo-NgOAUOnrSS6M8j-1RUxlVt01HHqwQo3mS9Fw-2Y5UsGiS_0RIynpopk96ky4MyCPVVEM5lrYvhEpvDEmRcjiRzMLw5D2PWGCdq426U1vIFmrJ4m4EA');"></div>
                  <div class="absolute bottom-2 left-2 px-2 py-0.5 bg-black/60 backdrop-blur-sm rounded text-[10px] text-white font-mono flex items-center gap-1">
                    <span class="material-symbols-outlined text-[10px]">camera_alt</span> Sony A7III
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm">
              <div class="flex items-start gap-3">
                <span class="material-symbols-outlined text-amber-500 mt-0.5">verified_user</span>
                <div>
                  <h3 class="text-sm font-bold text-primary dark:text-white">Content Authenticity</h3>
                  <p class="text-xs text-slate-500 mt-1 mb-3">AI-generated content is strictly prohibited.</p>
                  <label class="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" class="rounded border-slate-300 text-primary focus:ring-primary h-4 w-4">
                    <span class="text-sm font-medium text-slate-700 dark:text-slate-300">I certify this content is human-generated.</span>
                  </label>
                </div>
              </div>
            </div>
            <div class="bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
              <div class="flex justify-between items-center mb-4">
                <span class="text-xs font-semibold text-slate-500 uppercase">Est. Cost</span>
                <span class="text-lg font-bold text-primary dark:text-white tabular-nums">50.00 <span class="text-xs font-normal text-slate-500">RooCoin</span></span>
              </div>
              <div class="flex gap-3">
                <button class="flex-1 px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm hover:bg-slate-50 dark:hover:bg-slate-800">Save Draft</button>
                <button class="flex-1 px-4 py-2 bg-primary hover:bg-slate-800 dark:bg-white dark:text-primary dark:hover:bg-slate-200 text-white rounded-lg text-sm font-bold shadow-md flex items-center justify-center gap-2"><span>Publish</span> <span class="material-symbols-outlined text-sm">send</span></button>
              </div>
            </div>
          </div>
        </section>

        <!-- Preview -->
        <section class="lg:col-span-5 relative">
          <div class="sticky top-24 flex flex-col gap-4">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2"><span class="material-symbols-outlined text-lg">visibility</span> Live Preview</h3>
            </div>
            <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">
              <div class="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <div class="size-10 rounded-full bg-slate-200 bg-cover bg-center" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAqtswJ3vkxJ73JlVZWlNP57jUpGbD2c6dYdar8Sp392Wc9hyFqbewv7OeFpvThGWlpzdPd-G4Vihd5DLeyB5SauqLPzR7KWaZX84YxdS1JF2zQSPb-AUAQkaoQU1AturGdzLQZk42YIoiWYUO4LaACdM6qa47IUzdzTDsCXkg-1dTuIq7QPQvsy5fH1D4oFOe-AyBNm3ivbKHuBscTJxgFvU9opF89Seue_fdZjP8U_Kg893f0NlCE3Uqd0TnEB4CslUUjvqMzBDE');"></div>
                  <div>
                    <div class="flex items-center gap-1.5"><span class="text-sm font-bold text-primary dark:text-white">Alex Sterling</span> <span class="material-symbols-outlined text-[16px] text-blue-500 filled">verified</span></div>
                    <span class="text-xs text-slate-500">Just now • Financial Analyst</span>
                  </div>
                </div>
                <span class="material-symbols-outlined text-slate-400">more_horiz</span>
              </div>
              <div class="p-5">
                <h4 class="text-lg font-bold text-primary dark:text-white mb-2 leading-tight">{{ title() }}</h4>
                
                <!-- Error Banner -->
                @if (markdownState().error) {
                  <div class="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-2 text-red-600 dark:text-red-400 text-sm">
                    <span class="material-symbols-outlined text-[18px] mt-0.5">warning</span>
                    <div class="flex flex-col">
                      <span class="font-bold text-xs uppercase">Rendering Error</span>
                      <span>{{ markdownState().error }}</span>
                    </div>
                  </div>
                }

                <!-- Dynamic Preview -->
                <div class="prose prose-sm prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-400 mb-4" [innerHTML]="markdownState().html">
                </div>
                
                <div class="rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 mb-4 relative group">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6MrEgGCU74qpMAjd1IRf8jAqp-gIFLfd3aMT2pezf1BB74ihqasADptzEkMWvnpc0frBIf2oFVlhX_03ssWaWtTtNA77YnrtESex_s1Zf4b69VWPa3jVcJUVi-9zK4HN8H0nLwu-Cy_mncJUKfVAxZENyCUUuSxRuC-nmJ3ecrcbtqAxvdXF5M0mlvVjygD7BVKMSOc7YTXxuC42vXJq0I65BN4gZ2UwmVxI1UK3TBiR_ESloE2kUeZkYlGht9gisM-yweZfv6h6mg3IEvEOBoO7A1xFixgWvDA-hxpQj8JPq_hLRRI" class="w-full h-auto object-cover block">
                  <div class="absolute bottom-3 left-3 flex gap-2">
                    <div class="bg-black/70 backdrop-blur-md px-2 py-1 rounded flex items-center gap-1.5 text-white shadow-sm">
                      <span class="material-symbols-outlined text-[14px] text-green-400">fingerprint</span> <span class="text-[10px] font-bold tracking-wide uppercase">Human Verified</span>
                    </div>
                  </div>
                </div>
                <div class="flex flex-wrap gap-2 mb-2">
                  <span class="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-semibold uppercase rounded">#Finance</span>
                  <span class="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-semibold uppercase rounded">#NOAI</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  `
})
export class CreationStudioComponent {
  @ViewChild('editor') editorRef!: ElementRef<HTMLTextAreaElement>;

  title = signal('Market Volatility: A Deep Dive into Synthetic Assets');
  content = signal(`The recent fluctuations in the synthetic asset market are not just noise; they represent a fundamental shift in liquidity provision strategies.

### Key Observations

*   **Volume spikes** correlate with AI-driven arbitrage bots.
*   _Manual_ intervention is becoming increasingly expensive.

We verified 3 distinct patterns of algorithmic wash trading...`);

  // Computed state for markdown parsing with robust error handling
  markdownState = computed(() => {
    const rawText = this.content();
    try {
      if (typeof marked === 'undefined') {
        // Fallback if marked.js fails to load
        return { 
          html: rawText.replace(/\n/g, '<br>'), 
          error: 'Markdown parser resources could not be loaded. Displaying raw text.' 
        };
      }
      
      // Parse with GFM line breaks enabled
      const parsed = marked.parse(rawText, { breaks: true });
      return { html: parsed, error: null };
    } catch (e) {
      console.error('Markdown parse error', e);
      return { 
        html: rawText.replace(/\n/g, '<br>'), 
        error: 'Failed to render markdown syntax. Please check your formatting.' 
      };
    }
  });

  updateTitle(event: Event) {
    this.title.set((event.target as HTMLInputElement).value);
  }

  updateContent(event: Event) {
    this.content.set((event.target as HTMLTextAreaElement).value);
  }

  insertMarkdown(type: 'bold' | 'italic') {
    const textarea = this.editorRef.nativeElement;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = this.content();
    
    const before = text.substring(0, start);
    const selected = text.substring(start, end);
    const after = text.substring(end);

    const symbol = type === 'bold' ? '**' : '_';
    
    // Insert markdown symbols around selection
    const newText = before + symbol + selected + symbol + after;
    this.content.set(newText);
    
    // Reset selection to wrap around the newly inserted text
    setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start + symbol.length, end + symbol.length);
    }, 0);
  }
}
