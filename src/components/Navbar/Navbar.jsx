import React, { useState } from 'react';
import Logo from '../../assets/logo.png';
import Danantara from '../../assets/logodanantara.png';
import Dropdown from "./Other/Dropdown1.jsx";
import DropdownWilayah from "./Other/DropdownWilayah.jsx";
import MenuDropdown from "./Other/MenuDropdown";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="w-full bg-white px-4 py-2.5 md:px-5 font-inter border-b-2 border-gray-200 relative z-50">
      
      {/* Baris Utama: Menampung Kiri dan Kanan dalam satu baris */}
      <div className="flex justify-between items-center w-full">
        
        {/* === KIRI: Logo PLN & Teks === */}
        <div className="flex items-center gap-2 md:gap-3">
          <img src={Logo} alt="PLN" className="w-16 md:w-28 object-contain" />
          <div className="flex flex-col justify-center">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-0 md:gap-2">
              <p className="font-semibold text-sky-500 text-[10px] md:text-[12px]">PLN UP3 MADURA</p>
              <p className="font-semibold text-[8px] md:text-[10px] text-gray-400 hidden sm:block">Losses Management</p>
            </div>
            <h2 className="font-bold text-[13px] md:text-[16px] leading-tight">Dashboard Performa LM</h2>
          </div>
        </div>

        {/* === KANAN: Dropdown (Desktop), Logo Danantara, & Hamburger === */}
        <div className="flex items-center gap-2 md:gap-4">
          
          {/* Dropdowns - Hanya muncul di Desktop */}
          <div className="hidden md:flex items-center gap-3">
            <Dropdown />
            <DropdownWilayah />
            <MenuDropdown />
          </div>

          {/* Logo Danantara (Selalu muncul, ukuran menyesuaikan layar) */}
          <img src={Danantara} alt="Danantara" className="w-16 md:w-32 object-contain" />
          
          {/* Tombol Hamburger - Hanya muncul di Mobile */}
          <button
            className="md:hidden p-1.5 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} 
              />
            </svg>
          </button>
        </div>
      </div>

      {/* === MENU MOBILE (Muncul saat Hamburger diklik) === */}
      {isMobileMenuOpen && (
        <div className="md:hidden flex flex-col gap-4 mt-4 pt-4 border-t border-gray-100 pb-4 w-full">
          <div className="flex flex-col gap-3 items-start w-full">
            <Dropdown />
            <DropdownWilayah />
            <MenuDropdown />
          </div>
        </div>
      )}

    </div>
  );
};

export default Navbar;