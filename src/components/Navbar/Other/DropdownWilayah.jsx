import { useState, useRef, useEffect } from "react";

// Data disesuaikan dengan gambar
const wilayahData = {
  all: { id: "all", label: "MADURA", isAll: true },
  groupTitle: "16 UP3 Jawa Timur",
  up3List: [
    "SUMENEP", "PAMEKASAN", "SAMPANG", "BANGKALAN"
  ]
};

export default function DropdownWilayah() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("Area Jangkauan");
  const dropdownRef = useRef(null);

  // Menutup dropdown jika klik di luar area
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
    // Menambahkan w-full md:w-auto agar container bisa penuh di HP
    <div className="relative inline-block w-full md:w-auto font-sans" ref={dropdownRef}>
      
      {/* --- TRIGGER BUTTON (Sudah disamakan dengan MENU) --- */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between gap-2 w-full md:w-auto px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg font-semibold text-sm transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2">
          {/* Ikon Globe */}
          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-sm font-medium truncate">
            {selected === "all" ? "Seluruh MADURA" : selected}
          </span>
        </div>
        
        {/* Ikon Chevron */}
        <svg
          className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* --- DROPDOWN PANEL --- */}
      <div
        className={`absolute left-0 mt-1 w-full md:w-[240px] max-h-[400px] overflow-y-auto
                    bg-white border border-gray-300 shadow-lg rounded-md z-50 origin-top-left
                    transition-all duration-200 ease-out
                    ${
                      isOpen
                        ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                        : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
                    }`}
      >
        
        {/* Header: Seluruh JATIM */}
        <button
          onClick={() => { setSelected("all"); setIsOpen(false); }}
          className={`w-full flex items-center gap-2 px-4 py-2.5 text-sm text-left border-b border-gray-100
                      ${selected === "all" ? "bg-blue-600 text-white" : "hover:bg-gray-50 text-gray-700"}`}
        >
          <svg className={`w-4 h-4 ${selected === "all" ? "text-white" : "text-blue-500"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Seluruh MADURA
        </button>

        {/* Grup Label */}
        <div className="px-4 py-2 text-xs font-semibold text-gray-700 bg-gray-50 border-b border-gray-100">
          {wilayahData.groupTitle}
        </div>

        {/* List UP3 */}
        <div className="flex flex-col">
          {wilayahData.up3List.map((up3, index) => {
            const isActive = selected === up3;
            
            return (
              <button
                key={index}
                onClick={() => { setSelected(up3); setIsOpen(false); }}
                className={`w-full flex items-center gap-2 px-4 py-2 text-sm text-left border-b border-gray-50 last:border-0
                            transition-colors duration-100
                            ${isActive 
                              ? "bg-blue-600 text-white font-medium" 
                              : "hover:bg-gray-100 text-gray-700"}`}
              >
                {/* Ikon Pin Map */}
                <svg 
                  className={`w-4 h-4 shrink-0 ${isActive ? "text-white" : "text-rose-500"}`} 
                  fill="currentColor" viewBox="0 0 20 20"
                >
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <span className="truncate">UP3 {up3}</span>
              </button>
            );
          })}
        </div>
      </div>
      
    </div>
  );
}