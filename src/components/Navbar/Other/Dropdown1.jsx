import { useState, useRef, useEffect } from "react";

// Data menu disesuaikan dengan gambar
const menuItems = [
  {
    id: "ringkasan",
    title: "Ringkasan Eksekutif",
    desc: "Ikhtisar 14 kegiatan, peringkat UP3 & tabel sum...",
    // Gunakan emoji atau ganti dengan tag <img src="..." /> jika punya file SVG/PNG asli
    icon: (
      <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-blue-400 shadow-sm border border-blue-400 fill-slate-200">
        {/* Ikon chart sederhana */}
        <svg className="w-6 h-6" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
      </div>
    ),
  },
  {
    id: "non-teknis",
    title: "Non-Teknis (P2TL & Billing)",
    desc: "9 kegiatan non-teknis (LM 5 - LM 13)",
    icon: (
      <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500 border border-orange-100">
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.381z" clipRule="evenodd" /></svg>
      </div>
    ),
  },
  {
    id: "teknis",
    title: "Teknis (Effort & LM 1-4)",
    desc: "5 kegiatan teknis distribusi (KP, LM1 - LM 4)",
    icon: (
      <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 border border-purple-100">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
      </div>
    ),
  },
  {
    id: "matriks",
    title: "Matriks & Rincian UP3",
    desc: "Tabel komparasi & filter performa 16 UP3",
    icon: (
      <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
      </div>
    ),
  },
];

export default function Dropdown() {
  const [isOpen, setIsOpen] = useState(false);
  // Default terpilih item pertama (Ringkasan Eksekutif)
  const [selected, setSelected] = useState(menuItems[0]); 
  const dropdownRef = useRef(null);

  // Close saat klik di luar
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block w-full md:w-auto" ref={dropdownRef}>
      
      {/* TRIGGER BUTTON */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between gap-2 w-full md:w-auto px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg font-semibold text-sm transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2">
          {/* Ikon kiri (menu) */}
          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
          <span className="tracking-wide">{selected.title}</span>
        </div>
        
        {/* Chevron Kanan */}
        <svg
          className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* DROPDOWN PANEL */}
      <div
        className={`absolute left-0 mt-2 w-[calc(100vw-32px)] max-w-[420px] md:w-[420px] origin-top
                    bg-teal-50 border border-teal-300 rounded-2xl shadow-2xl shadow-blue-900/10
                    transition-all duration-100 ease-out z-50
                    ${
                      isOpen
                        ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                        : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
                    }`}
      >
        {/* Header Panel */}
        <div className="px-5 pt-4 pb-2 flex items-center gap-2">
          <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
          <span className="text-xs font-bold text-gray-400 tracking-wider uppercase">
            Pilih Halaman Dashboard
          </span>
        </div>

        {/* List Item */}
        <div className="p-3 pt-1 space-y-1">
          {menuItems.map((item) => {
            const isActive = selected.id === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  setSelected(item);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-4 px-3 py-3 rounded-xl text-left
                            transition-all duration-150 relative
                            ${
                              isActive
                                ? "bg-blue-600 text-white shadow-md shadow-blue-600/20" // Background full biru
                                : "hover:bg-gray-50 text-gray-800"
                            }`}
              >
                {/* Ikon */}
                <div className="shrink-0">{item.icon}</div>

                {/* Text */}
                <div className="flex-1">
                  <p className={`text-sm font-bold ${isActive ? "text-white" : "text-gray-800"}`}>
                    {item.title}
                  </p>
                  <p className={`text-xs mt-0.5 ${isActive ? "text-blue-100" : "text-gray-500"}`}>
                    {item.desc}
                  </p>
                </div>

                {/* Checkmark (Hanya muncul di item aktif) */}
                {isActive && (
                  <div className="shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}