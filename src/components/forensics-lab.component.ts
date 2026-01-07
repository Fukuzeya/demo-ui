
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-forensics-lab',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-[#0f172a] text-slate-300 font-mono min-h-screen flex flex-col">
      <header class="bg-[#1e293b] border-b border-slate-700 px-6 py-3 flex justify-between items-center">
        <div class="flex items-center gap-3">
          <span class="material-symbols-outlined text-red-500">biotech</span>
          <span class="font-bold text-white tracking-wider">NOAI FORENSICS LAB <span class="text-xs text-slate-500 font-normal">v4.2.1</span></span>
        </div>
        <div class="flex gap-4 text-xs">
           <div class="flex items-center gap-2"><div class="size-2 bg-green-500 rounded-full animate-pulse"></div> ENGINE ONLINE</div>
           <div class="text-slate-500">CPU: 12%</div>
           <div class="text-slate-500">MEM: 4.2GB</div>
        </div>
      </header>

      <main class="flex-grow p-6 grid grid-cols-12 gap-6">
        <!-- Sidebar -->
        <div class="col-span-3 bg-[#1e293b] rounded border border-slate-700 flex flex-col">
          <div class="p-4 border-b border-slate-700 font-bold text-white">Active Case Files</div>
          <div class="flex-1 overflow-y-auto p-2 space-y-1">
            <div class="p-3 bg-slate-800 border-l-2 border-red-500 text-white text-sm cursor-pointer hover:bg-slate-700">
               <div class="flex justify-between mb-1"><span>CASE-921</span> <span class="text-red-400">HIGH</span></div>
               <div class="text-xs text-slate-400">Deepfake Audio Analysis</div>
            </div>
            <div class="p-3 border-l-2 border-transparent text-slate-400 text-sm cursor-pointer hover:bg-slate-700">
               <div class="flex justify-between mb-1"><span>CASE-882</span> <span class="text-slate-500">LOW</span></div>
               <div class="text-xs text-slate-500">Image Metadata Scrub</div>
            </div>
            <div class="p-3 border-l-2 border-transparent text-slate-400 text-sm cursor-pointer hover:bg-slate-700">
               <div class="flex justify-between mb-1"><span>CASE-104</span> <span class="text-slate-500">MED</span></div>
               <div class="text-xs text-slate-500">Text Pattern Match</div>
            </div>
          </div>
          <div class="p-4 border-t border-slate-700">
            <button class="w-full bg-slate-700 hover:bg-slate-600 text-white py-2 px-4 rounded text-sm font-bold flex items-center justify-center gap-2">
              <span class="material-symbols-outlined text-sm">upload_file</span> Load Evidence
            </button>
          </div>
        </div>

        <!-- Main Analysis -->
        <div class="col-span-6 flex flex-col gap-6">
           <div class="bg-black rounded border border-slate-700 flex-1 relative overflow-hidden flex items-center justify-center">
             <!-- Placeholder for Waveform/Image -->
             <div class="absolute inset-0 opacity-20" style="background-image: linear-gradient(0deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent); background-size: 50px 50px;"></div>
             
             <div class="w-full h-32 flex items-end gap-1 px-10">
               <div class="w-1 bg-red-500 h-10"></div>
               <div class="w-1 bg-red-500 h-14"></div>
               <div class="w-1 bg-red-500 h-8"></div>
               <div class="w-1 bg-red-500 h-20"></div>
               <div class="w-1 bg-red-500 h-32"></div>
               <div class="w-1 bg-red-500 h-12"></div>
               <div class="w-1 bg-red-500 h-5"></div>
               <div class="w-1 bg-red-500 h-24"></div>
               <div class="w-1 bg-red-500 h-10"></div>
               <div class="w-1 bg-red-500 h-14"></div>
               <div class="w-1 bg-red-500 h-8"></div>
               <div class="w-1 bg-red-500 h-20"></div>
               <div class="w-1 bg-red-500 h-32 animate-pulse"></div>
               <div class="w-1 bg-red-500 h-12"></div>
               <div class="w-1 bg-red-500 h-5"></div>
               <div class="w-1 bg-red-500 h-24"></div>
             </div>
             <div class="absolute top-4 left-4 bg-slate-900/80 px-2 py-1 rounded text-xs text-red-400 border border-red-900/50">ARTIFACT DETECTED @ 00:14:02</div>
           </div>

           <div class="h-48 bg-[#1e293b] rounded border border-slate-700 p-4 font-mono text-xs overflow-y-auto">
             <div class="text-green-500">> Initializing spectral decomposition...</div>
             <div class="text-slate-400">> Loading model: SENTINEL_AUDIO_V4</div>
             <div class="text-slate-400">> Processing frame blocks [0-1024]... OK</div>
             <div class="text-slate-400">> Analyzing noise floor consistency...</div>
             <div class="text-red-400">> WARNING: Inconsistent background noise detected in range 400Hz-800Hz.</div>
             <div class="text-red-400">> MATCH FOUND: ElevenLabs synthetic signature (98.2% confidence).</div>
             <div class="text-white animate-pulse">> WAITING FOR USER INPUT_</div>
           </div>
        </div>

        <!-- Details -->
        <div class="col-span-3 flex flex-col gap-6">
           <div class="bg-[#1e293b] rounded border border-slate-700 p-5">
             <h3 class="text-white font-bold mb-4 border-b border-slate-700 pb-2">Analysis Results</h3>
             <div class="space-y-4">
               <div>
                 <div class="flex justify-between text-xs mb-1"><span>Probability AI</span> <span class="text-white">99.1%</span></div>
                 <div class="w-full bg-slate-700 h-2 rounded-full overflow-hidden"><div class="bg-red-500 w-[99%] h-full"></div></div>
               </div>
               <div>
                 <div class="flex justify-between text-xs mb-1"><span>Compression Integrity</span> <span class="text-white">Low</span></div>
                 <div class="w-full bg-slate-700 h-2 rounded-full overflow-hidden"><div class="bg-yellow-500 w-[30%] h-full"></div></div>
               </div>
             </div>
             <button class="mt-6 w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded">CONFIRM FAKE</button>
           </div>
           
           <div class="bg-[#1e293b] rounded border border-slate-700 p-5 flex-1">
             <h3 class="text-white font-bold mb-2">Notes</h3>
             <textarea class="w-full h-full bg-slate-800 border border-slate-700 rounded p-2 text-xs text-slate-300 resize-none focus:outline-none focus:border-slate-500" placeholder="Enter examiner notes..."></textarea>
           </div>
        </div>
      </main>
    </div>
  `
})
export class ForensicsLabComponent {}
