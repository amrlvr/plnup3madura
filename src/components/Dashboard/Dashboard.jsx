import React, { useState } from "react";

// --- KOMPONEN KARTU KPI ATAS ---
const MetricCard = ({ title, value, unit, target, badge, badgeColor, icon, iconBg, progress, progressColor }) => (
  <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col justify-between w-full h-full">
    <div className="flex justify-between items-start mb-4">
      <div className="flex-1 pr-2 min-w-0">
        <h3 className="text-[11px] font-bold text-gray-500 tracking-wide uppercase leading-tight truncate">{title}</h3>
        <div className="flex items-baseline gap-1 mt-1.5">
          <span className="text-2xl font-extrabold text-gray-800 leading-none">{value}</span>
          <span className="text-sm font-semibold text-gray-600">{unit}</span>
        </div>
      </div>
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}>
        {icon}
      </div>
    </div>
    
    <div>
      <div className="flex justify-between items-center text-xs text-gray-500 mb-2 h-4">
        <span className="truncate pr-2">Target: <span className="font-semibold text-gray-700">{target}</span></span>
        {badge && (
          <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold whitespace-nowrap ${badgeColor}`}>
            {badge}
          </span>
        )}
      </div>
      <div className="w-full h-1.5">
        {progress !== undefined && (
          <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
            <div className={`h-1.5 rounded-full ${progressColor}`} style={{ width: `${progress}%` }}></div>
          </div>
        )}
      </div>
    </div>
  </div>
);

// --- KOMPONEN KARTU RINCIAN KEGIATAN ---
const ActivityCard = ({ code, title, percentage, progressColor, valR, valT, unit, status, statusColor }) => (
  <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 flex flex-col justify-between w-full h-full">
    <div className="flex justify-between items-center mb-1 gap-2">
      <h4 className="text-xs font-semibold text-gray-700 truncate pr-1">
        <span className="font-bold text-gray-900">{code}</span> {title}
      </h4>
      <span className={`text-xs font-bold shrink-0 ${progressColor ? progressColor.replace('bg-', 'text-') : 'text-gray-500'}`}>
        {percentage}% <span className="text-gray-400 font-normal">›</span>
      </span>
    </div>
    
    <div className="w-full bg-gray-100 rounded-full h-1.5 mb-2 overflow-hidden">
      <div className={`h-1.5 rounded-full ${progressColor || 'bg-gray-300'}`} style={{ width: `${percentage || 0}%` }}></div>
    </div>
    
    <div className="flex justify-between items-center text-[10px] gap-2">
      <div className="text-gray-500 truncate">
        R <span className="font-semibold text-gray-800">{valR}</span> 
        <span className="mx-1 text-gray-300">/</span> 
        T <span className="font-semibold text-gray-800">{valT}</span> {unit}
      </div>
      <span className={`font-bold shrink-0 ${statusColor}`}>{status}</span>
    </div>
  </div>
);

export default function Dashboard() {
  const [activeRekap, setActiveRekap] = useState("Tabel");
  const [showAllAkselerasi, setShowAllAkselerasi] = useState(false);

  const nonTeknis = [
    { code: "LM 5", title: "Sub Total kWh P2TL", percentage: 36.2, progressColor: "bg-orange-500", valR: "18.364.518", valT: "50.704.577", status: "Waspada", statusColor: "text-orange-500" },
    { code: "LM 6", title: "Pengawasan Multi Guna", percentage: 40.8, progressColor: "bg-orange-500", valR: "2.533.688", valT: "6.206.000", status: "Waspada", statusColor: "text-orange-500" },
    { code: "LM 7", title: "Kompensasi UJL LPB", percentage: 67.8, progressColor: "bg-blue-500", valR: "1.397.666", valT: "2.062.000", status: "Progres", statusColor: "text-blue-500" },
    { code: "LM 8", title: "AMR-isasi", percentage: 27.6, progressColor: "bg-orange-500", valR: "2.019.427", valT: "7.325.956", status: "Waspada", statusColor: "text-orange-500" },
    { code: "LM 9", title: "Ganti Meter Rusak", percentage: 104.2, progressColor: "bg-emerald-500", valR: "8.052.272", valT: "7.731.654", status: "Optimal", statusColor: "text-emerald-500" },
    { code: "LM 10", title: "Penyelesaian 720 JN", percentage: 82.6, progressColor: "bg-blue-500", valR: "863.627", valT: "1.045.146", status: "Progres", statusColor: "text-blue-500" },
    { code: "LM 11", title: "Peningkatan Token PB", percentage: 62.5, progressColor: "bg-blue-500", valR: "1.716.998", valT: "2.746.748", status: "Progres", statusColor: "text-blue-500" },
    { code: "LM 12", title: "Optimalisasi Billing", percentage: 35.0, progressColor: "bg-orange-500", valR: "4.880.800", valT: "13.995.247", status: "Waspada", statusColor: "text-orange-500" },
    { code: "LM 13", title: "Pengembalian Saldo LPB", percentage: 0.0, progressColor: "bg-rose-500", valR: "0", valT: "46.370.053", status: "Akselerasi", statusColor: "text-rose-500" },
  ];

  const teknis = [
    { code: "KP", title: "Konfigurasi Penyulang", percentage: 91.6, progressColor: "bg-blue-500", valR: "22.017.406", valT: "24.037.662", status: "Progres", statusColor: "text-blue-500" },
    { code: "LM 1", title: "Reconnecting JTM", percentage: 45.4, progressColor: "bg-orange-500", valR: "589.421", valT: "1.298.288", status: "Waspada", statusColor: "text-orange-500" },
    { code: "LM 2", title: "Reconnecting PHBTR", percentage: 46.3, progressColor: "bg-orange-500", valR: "1.381.952", valT: "2.981.888", status: "Waspada", statusColor: "text-orange-500" },
    { code: "LM 3", title: "Reconnecting JTR", percentage: 55.4, progressColor: "bg-blue-500", valR: "1.209.403", valT: "2.181.797", status: "Progres", statusColor: "text-blue-500" },
    { code: "LM 4", title: "Reconnecting SR", percentage: 33.4, progressColor: "bg-orange-500", valR: "334.629", valT: "1.002.451", status: "Waspada", statusColor: "text-orange-500" },
  ];

  const akselerasiData = [
    { rank: 1, name: "SUMENEP", val: "27,35%" },
    { rank: 2, name: "PAMEKASAN", val: "27,69%" },
    { rank: 3, name: "SAMPANG", val: "31,57%" },
    { rank: 4, name: "BANGKALAN", val: "32,10%" },
    { rank: 5, name: "MADURA", val: "33,45%" },
    { rank: 6, name: "GRESIK", val: "35,80%" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6 font-sans text-gray-800 overflow-x-hidden">
      
      {/* --- TOP CARDS --- */}
      <div className="flex flex-col lg:flex-row gap-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full lg:w-2/3 border-r-0 lg:border-r-2 border-gray-200 lg:pr-4 items-stretch">
          <MetricCard title="Effort Non-Teknis" value="39,83" unit="Juta kWh" target="138,19 Juta kWh" icon={<svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>} iconBg="bg-blue-50" />
          <MetricCard title="Pencapaian Effort Non-Teknis" value="28,82" unit="%" target="dari target" badge="PERLU AKSELERASI" badgeColor="bg-orange-100 text-orange-600" icon={<svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>} iconBg="bg-orange-50" progress={28.82} progressColor="bg-orange-500" />
          <MetricCard title="Effort Teknis" value="25,53" unit="Juta kWh" target="31.502.086 kWh" icon={<svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>} iconBg="bg-emerald-50" />
          <MetricCard title="Pencapaian Effort Teknis" value="81" unit="%" target="dari target" badge="PERLU AKSELERASI" badgeColor="bg-blue-100 text-blue-600" icon={<svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" /></svg>} iconBg="bg-blue-50" progress={81} progressColor="bg-blue-500" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full lg:w-1/3 items-stretch">
          <MetricCard title="Total Effort" value="65,36" unit="Juta kWh" target="169,69 Juta kWh" icon={<svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>} iconBg="bg-blue-50" />
          <MetricCard title="Pencapaian Total Effort" value="38,52" unit="%" target="dari total target" badge="PERLU AKSELERASI" badgeColor="bg-orange-100 text-orange-600" icon={<svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>} iconBg="bg-orange-50" progress={38.52} progressColor="bg-orange-500" />
        </div>
      </div>

      {/* --- MIDDLE SECTION --- */}
      <div className="mb-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-4 border-b-2 border-gray-200 pb-2 gap-2">
          <div className="flex flex-col md:flex-row md:gap-4 md:place-items-center">
            <h2 className="text-base font-bold text-gray-800">Rincian Pencapaian Kegiatan</h2>
            <p className="text-xs text-gray-500 mt-1">UID JATIM <span className="mx-1">·</span> Klik panel untuk buka rincian 16 UP3</p>
          </div>
          <div className="flex bg-gray-200 rounded-lg p-1">
            <button className="px-4 py-1 text-xs font-semibold bg-white text-gray-800 rounded-md shadow-sm">Energi (kWh)</button>
            <button className="px-4 py-1 text-xs font-semibold text-gray-500 hover:text-gray-700">Volume (Fisik)</button>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-sm font-bold text-gray-700">Effort Non-Teknis</h3>
            <span className="text-xs text-gray-500">9 Kegiatan (LM 5 - LM 13)</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-stretch">
            {nonTeknis.map((item, idx) => (
              <ActivityCard key={idx} {...item} unit="kWh" />
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-sm font-bold text-gray-700">Effort Teknis</h3>
            <span className="text-xs text-gray-500">5 Kegiatan (KP, LM 1 - LM 4)</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-stretch">
            {teknis.map((item, idx) => (
              <ActivityCard key={idx} {...item} unit="kWh" />
            ))}
          </div>
        </div>
      </div>

      {/* --- BOTTOM SECTION --- */}
      <div className="flex flex-col lg:flex-row gap-4 w-full items-stretch">
        
        {/* Peringkat UP3 Terbaik */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex-1 max-w-xl min-w-0">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-sm font-bold text-gray-800 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-orange-100 text-orange-500 flex justify-center text-xs">★</span>
              Peringkat UP3 Terbaik
            </h3>
            <div className="flex gap-2 shrink-0">
              <button className="text-xs text-gray-400 flex items-center gap-1 hover:text-gray-600">Geser <span>→</span></button>
              <button className="text-[10px] font-semibold bg-gray-100 text-gray-600 px-2 py-1 rounded">↗ Perlebar</button>
            </div>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {[
              { rank: 1, name: "SUMENEP", val: "52,91%", color: "bg-yellow-100 text-yellow-700" },
              { rank: 2, name: "PAMEKASAN", val: "50,07%", color: "bg-gray-100 text-gray-600" },
              { rank: 3, name: "SAMPANG", val: "45,46%", color: "bg-orange-100 text-orange-700" },
              { rank: 4, name: "BANGKALAN", val: "42,65%", color: "bg-gray-50 text-gray-500" },
            ].map((u, i) => (
              <div key={i} className="flex flex-row items-center justify-center p-2 rounded-xl border border-gray-100 bg-gray-50/50 gap-2 shrink-0">
                <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${u.color}`}>#{u.rank}</span>
                <span className="text-xs font-bold text-gray-800">{u.name}</span>
                <span className="text-[10px] text-gray-500 mt-0.5">{u.val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* PERLU AKSELERASI */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex-1 min-w-0 flex flex-col justify-between">
          <div className="w-full">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-rose-100 text-rose-500 flex items-center justify-center text-xs">!</span>
                Perlu Akselerasi (6 Terendah)
              </h3>
            </div>
            
            {/* Container: Scroll horizontal di desktop, col di mobile */}
            <div className="flex flex-col md:flex-row gap-2 w-full md:overflow-x-auto md:pb-2">
              {akselerasiData.map((u, i) => {
                const isExtra = i >= 3;
                const hideOnMobile = isExtra && !showAllAkselerasi;

                return (
                  <div 
                    key={i} 
                    // Tambahkan shrink-0 dan min-w agar tidak terhimpit di desktop
                    className={`${hideOnMobile ? "hidden md:flex" : "flex"} items-center justify-between p-2.5 rounded-xl border border-rose-100 bg-rose-50/50 w-full md:w-auto md:min-w-[140px] shrink-0 gap-2`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="px-1.5 py-0.5 bg-rose-500 text-white rounded text-[10px] font-bold shrink-0">#{u.rank}</span>
                      {/* Nama kota tidak akan terpotong (truncate) karena min-w sudah cukup */}
                      <span className="text-xs font-bold text-gray-800">{u.name}</span>
                    </div>
                    <span className="text-xs font-bold text-rose-600 shrink-0">{u.val}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tombol Load More (Hanya Mobile) */}
          <button 
            onClick={() => setShowAllAkselerasi(!showAllAkselerasi)}
            className="mt-3 w-full py-1.5 text-xs font-semibold text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors border border-transparent hover:border-rose-100 md:hidden"
          >
            {showAllAkselerasi ? "Tampilkan Lebih Sedikit ▲" : "Muat Lainnya (3) ▼"}
          </button>
        </div>

        {/* Tampilan Rekap */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col justify-between w-full lg:w-64 shrink-0">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-[11px] font-bold text-gray-500 tracking-wide uppercase">Tampilan Rekap</h3>
            <button className="text-[10px] font-semibold text-blue-500 hover:text-blue-700">Maximize</button>
          </div>
          
          <div className="flex flex-col bg-gray-200 p-[4px] rounded-lg gap-1">
            <button 
              onClick={() => setActiveRekap("Tabel")}
              className={`w-full flex items-center justify-center gap-2 rounded-md text-xs font-semibold py-1.5 transition-all duration-200 border
                ${activeRekap === "Tabel" ? "bg-blue-50 text-blue-600 border-blue-100 shadow-sm" : "bg-transparent text-gray-500 border-transparent hover:bg-gray-300/50"}`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
              Tabel
            </button>
            <button 
              onClick={() => setActiveRekap("Grafik")}
              className={`w-full flex items-center justify-center gap-2 rounded-md text-xs font-semibold py-1.5 transition-all duration-200 border
                ${activeRekap === "Grafik" ? "bg-blue-50 text-blue-600 border-blue-100 shadow-sm" : "bg-transparent text-gray-500 border-transparent hover:bg-gray-300/50"}`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
              Grafik
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}