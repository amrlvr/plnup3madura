import { useState, useRef, useEffect } from "react";

export default function MenuDropdown() {
  const [isOpen, setIsOpen] = useState(false); 
  const dropdownRef = useRef(null);

  const [activeAccordion, setActiveAccordion] = useState("");
  const [screenshotOption, setScreenshotOption] = useState("unduh-4k");
  const [intervalOption, setIntervalOption] = useState("1mnt");

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleAccordion = (menu) => {
    setActiveAccordion(activeAccordion === menu ? "" : menu);
  };

  return (
    <div className="relative inline-block font-sans w-full md:w-auto" ref={dropdownRef}>
      
      {/* --- TRIGGER BUTTON --- */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between md:justify-start gap-2 px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg font-semibold text-sm transition-colors hover:cursor-pointer w-full md:w-auto"
      >
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <span>MENU</span>
          
          {/* ================= TITIK BERKEDIP ================= */}
          <span className="relative flex h-2 w-2 ml-1">
            {/* Efek Radar / Ping */}
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            {/* Titik Solid Utama */}
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          {/* =================================================== */}
          
        </div>
        
        <svg
          className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* --- DROPDOWN PANEL --- */}
      <div 
        className={`absolute left-0 md:left-auto md:right-0 mt-2 w-[calc(100vw-32px)] max-w-[380px] md:w-[380px] bg-white rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] border border-gray-100 z-50 origin-top-left md:origin-top-right
                    transition-all duration-200 ease-out overflow-hidden
                    ${isOpen ? "opacity-100 scale-100 translate-y-0 pointer-events-auto" : "opacity-0 scale-95 -translate-y-2 pointer-events-none"}`}
      >
        
        {/* Header: Spreadsheet Live */}
        <div className="px-5 py-4 flex items-center justify-between border-b border-gray-50">
          <div>
            <div className="flex items-center gap-2 text-gray-800 font-bold text-sm">
              <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
              </svg>
              Spreadsheet Live
            </div>
            <p className="text-xs text-gray-500 mt-0.5">Update: 17.22.42</p>
          </div>
          
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition-colors">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Sync
          </button>
        </div>

        {/* Menu Items List */}
        <div className="p-2 space-y-0.5">
          
          {/* Item 1: Mode Presentasi (Statis) */}
          <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500 shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">Mode Presentasi</p>
                <p className="text-xs text-gray-500">Fullscreen 1 layar penuh</p>
              </div>
            </div>
            <div className="w-6 h-6 border border-gray-200 rounded-md flex items-center justify-center bg-gray-50 text-[10px] font-bold text-gray-500 shrink-0">F</div>
          </button>

          {/* ================= ITEM 2: ACCORDION SCREENSHOT ================= */}
          <div className="flex flex-col">
            <button 
              onClick={() => toggleAccordion("screenshot")}
              className={`w-full flex items-center justify-between p-3 rounded-xl transition-colors text-left ${activeAccordion === 'screenshot' ? 'bg-gray-50' : 'hover:bg-gray-50'}`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500 shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="max-w-[200px] md:max-w-[220px]">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-gray-800">Screenshot Halaman</p>
                    <span className="px-1.5 py-0.5 bg-blue-500 text-white text-[10px] font-bold rounded-md">4K</span>
                  </div>
                  <p className="text-xs text-gray-500 truncate">Standar HD atau 4K Ultra HD (Anti-Pec...</p>
                </div>
              </div>
              <svg className={`w-4 h-4 text-gray-400 shrink-0 transition-transform duration-200 ${activeAccordion === 'screenshot' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Expandable Sub-menu Screenshot */}
            <div className={`grid transition-all duration-300 ease-in-out ${activeAccordion === 'screenshot' ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
              <div className="overflow-hidden">
                <div className="ml-4 md:ml-6 pl-4 border-l-2 border-gray-100 py-2 space-y-3">
                  
                  {/* Sub-group 4K */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[11px] font-bold text-blue-600 tracking-wide px-2">
                      <span>RESOLUSI 4K ULTRA HD</span>
                      <span className="text-gray-400 font-normal">~4096px</span>
                    </div>
                    
                    <button onClick={() => setScreenshotOption("unduh-4k")} className={`w-full flex items-center justify-between p-2 rounded-lg text-left transition-colors ${screenshotOption === "unduh-4k" ? "bg-blue-50" : "hover:bg-gray-50"}`}>
                      <div className="flex items-start gap-2 md:gap-3">
                        <svg className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <p className={`text-sm font-semibold ${screenshotOption === "unduh-4k" ? "text-gray-900" : "text-gray-700"}`}>Unduh PNG 4K</p>
                            <span className="px-1.5 bg-blue-600 text-white text-[9px] font-bold rounded">4K</span>
                          </div>
                          <p className="text-xs text-gray-500 mt-0.5">Tajam maksimal (Kirim via HD)</p>
                        </div>
                      </div>
                    </button>

                    <button onClick={() => setScreenshotOption("copy-4k")} className={`w-full flex items-center justify-between p-2 rounded-lg text-left transition-colors ${screenshotOption === "copy-4k" ? "bg-blue-50" : "hover:bg-gray-50"}`}>
                      <div className="flex items-start gap-2 md:gap-3">
                        <svg className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <p className={`text-sm font-semibold ${screenshotOption === "copy-4k" ? "text-gray-900" : "text-gray-700"}`}>Salin ke Clipboard</p>
                            <span className="px-1.5 bg-emerald-500 text-white text-[9px] font-bold rounded">4K</span>
                          </div>
                          <p className="text-xs text-gray-500 mt-0.5">Tempel langsung (Ctrl+V)</p>
                        </div>
                      </div>
                    </button>
                  </div>

                  {/* Sub-group HD */}
                  <div className="space-y-1 pt-1 border-t border-gray-100">
                    <div className="flex justify-between items-center text-[11px] font-bold text-gray-400 tracking-wide px-2">
                      <span>RESOLUSI STANDAR HD</span>
                      <span className="font-normal">2x</span>
                    </div>

                    <button onClick={() => setScreenshotOption("unduh-hd")} className={`w-full flex items-center justify-between p-2 rounded-lg text-left transition-colors ${screenshotOption === "unduh-hd" ? "bg-blue-50" : "hover:bg-gray-50"}`}>
                      <div className="flex items-start gap-2 md:gap-3">
                        <svg className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                        <div>
                          <p className={`text-sm font-semibold ${screenshotOption === "unduh-hd" ? "text-gray-900" : "text-gray-700"}`}>Unduh PNG (Standar HD)</p>
                          <p className="text-xs text-gray-500 mt-0.5">Ukuran file ringan</p>
                        </div>
                      </div>
                    </button>

                    <button onClick={() => setScreenshotOption("copy-hd")} className={`w-full flex items-center justify-between p-2 rounded-lg text-left transition-colors ${screenshotOption === "copy-hd" ? "bg-blue-50" : "hover:bg-gray-50"}`}>
                      <div className="flex items-start gap-2 md:gap-3">
                        <svg className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                        <div>
                          <p className={`text-sm font-semibold ${screenshotOption === "copy-hd" ? "text-gray-900" : "text-gray-700"}`}>Salin ke Clipboard (Standar HD)</p>
                          <p className="text-xs text-gray-500 mt-0.5">Tempel ke WA, PPT, atau Email</p>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ================= ITEM 3: ACCORDION INTERVAL ================= */}
          <div className="flex flex-col">
            <button 
              onClick={() => toggleAccordion("interval")}
              className={`w-full flex items-center justify-between p-3 rounded-xl transition-colors text-left ${activeAccordion === 'interval' ? 'bg-gray-50' : 'hover:bg-gray-50'}`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500 shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Interval Auto-Refresh</p>
                  <p className="text-xs text-gray-500">Pembaruan otomatis data</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="px-2 py-1 bg-blue-50 text-blue-600 border border-blue-100 rounded-lg text-xs font-medium">
                  {intervalOption === "off" ? "Mati" : intervalOption.replace("mnt", " mnt").replace("dtk", " dtk")}
                </span>
                <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${activeAccordion === 'interval' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>

            {/* Expandable Sub-menu Interval */}
            <div className={`grid transition-all duration-300 ease-in-out ${activeAccordion === 'interval' ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
              <div className="overflow-hidden">
                <div className="ml-4 md:ml-6 pl-4 border-l-2 border-gray-100 py-2">
                  <div className="grid grid-cols-2 gap-2 pr-2">
                    {[
                      { id: "off", label: "Mati" },
                      { id: "30dtk", label: "30 dtk" },
                      { id: "1mnt", label: "1 mnt" },
                      { id: "5mnt", label: "5 mnt" }
                    ].map((opt) => {
                      const isActive = intervalOption === opt.id;
                      return (
                        <button
                          key={opt.id}
                          onClick={() => setIntervalOption(opt.id)}
                          className={`flex items-center justify-between px-3 md:px-4 py-2.5 rounded-xl text-sm font-medium transition-colors border
                            ${isActive 
                              ? "bg-blue-600 text-white border-blue-600 shadow-sm" 
                              : "bg-gray-50 hover:bg-gray-100 text-gray-700 border-transparent"}`}
                        >
                          {opt.label}
                          {isActive && (
                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="h-px bg-gray-100 mx-4 my-1"></div>

        {/* Footer: Tema Tampilan */}
        <div className="p-3">
          <div className="flex items-center justify-between p-2 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500 shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">Tema Tampilan</p>
                <p className="text-xs text-gray-500">Mode Terang aktif</p>
              </div>
            </div>
            <button className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold rounded-lg transition-colors shrink-0">
              Ubah ke Gelap
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}