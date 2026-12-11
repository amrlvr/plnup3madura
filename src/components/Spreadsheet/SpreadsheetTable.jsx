import React, { useState, useEffect } from "react";

const renderPercentage = (value) => {
  if (value === undefined || value === null || value === "") return "-";
  const num = parseFloat(value);
  if (isNaN(num)) return value;
  const colorClass = num >= 100 ? "text-emerald-600 font-bold" : "text-orange-500 font-bold";
  return <span className={colorClass}>{num}%</span>;
};

export default function SpreadsheetTable() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    // Simulasi fetch data
    setTimeout(() => {
      setData([
        { id: 1, unit: "UP3 PASURUAN", rutin: "2.967.000", extra: "1.333.000", open: "10.269", subTarget: "4.310.269", subReal: "1.084.755", subPct: "25", pengTarget: "482.000", pengReal: "851.433", pengPct: "110", kompTarget: "154.000", kompReal: "140.613", kompPct: "91" },
        { id: 2, unit: "UP3 KEDIRI", rutin: "3.758.200", extra: "946.000", open: "21.957", subTarget: "4.726.157", subReal: "1.752.821", subPct: "37", pengTarget: "600.000", pengReal: "136.472", pengPct: "23", kompTarget: "144.000", kompReal: "83.421", kompPct: "58" },
        { id: 3, unit: "UP3 MOJOKERTO", rutin: "3.090.625", extra: "1.096.500", open: "18.566", subTarget: "4.205.691", subReal: "1.537.036", subPct: "37", pengTarget: "396.000", pengReal: "77.904", pengPct: "20", kompTarget: "172.000", kompReal: "120.473", kompPct: "70" },
        { id: 4, unit: "UP3 MADIUN", rutin: "2.027.450", extra: "322.500", open: "59.683", subTarget: "2.409.633", subReal: "820.844", subPct: "34", pengTarget: "294.000", pengReal: "82.770", pengPct: "28", kompTarget: "136.000", kompReal: "44.882", kompPct: "33" },
        { id: 5, unit: "UP3 JEMBER", rutin: "1.755.475", extra: "580.500", open: "11.292", subTarget: "2.347.267", subReal: "1.287.426", subPct: "55", pengTarget: "216.000", pengReal: "23.232", pengPct: "11", kompTarget: "144.000", kompReal: "164.463", kompPct: "110" },
      ]);
      setIsLoading(false);
    }, 500);
  }, []);

  const filteredData = data.filter((item) =>
    item.unit.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalRow = {
    unit: "UID JATIM (TOTAL)",
    rutin: "39.881.425", extra: "10.287.098", open: "536.054", subTarget: "50.704.577", subReal: "18.364.518", subPct: "36,2",
    pengTarget: "6.206.000", pengReal: "2.533.688", pengPct: "40,8",
    kompTarget: "2.062.000", kompReal: "1.397.666", kompPct: "67,8",
  };

  return (
    // Border disamakan menjadi border-gray-100 seperti card di atasnya
    <div className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden font-sans text-sm">
      
      {/* HEADER AREA (Padding dikecilkan) */}
      <div className="p-3 md:p-4 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 border-b border-gray-100">
        <div>
          <h2 className="text-sm md:text-base font-bold text-gray-800 flex items-center gap-2">
            <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
            Tabel Spreadsheet Sumber — Rekap Action UP3
          </h2>
          <p className="text-[11px] text-gray-500 mt-0.5">Format persis sumber Google Sheets (16 UP3 + UID Jatim)</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Search Bar dikecilkan */}
          <div className="relative">
            <svg className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <input 
              type="text" 
              placeholder="Cari UP3..." 
              className="pl-8 pr-3 py-1 border border-gray-300 rounded-md text-[11px] focus:ring-1 focus:ring-blue-500 focus:outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <button className="flex items-center gap-1 px-2.5 py-1 border border-gray-300 rounded-md text-[11px] font-semibold text-gray-700 hover:bg-gray-50">
            Renggang
          </button>
          <button className="flex items-center gap-1 px-2.5 py-1 border border-gray-300 rounded-md text-[11px] font-semibold text-gray-700 hover:bg-gray-50">
            Kolom Ringkas
          </button>
          <button className="flex items-center gap-1 px-2.5 py-1 bg-emerald-500 text-white rounded-md text-[11px] font-semibold hover:bg-emerald-600">
            Ekspor CSV
          </button>
          <button className="flex items-center gap-1 px-2.5 py-1 bg-blue-600 text-white rounded-md text-[11px] font-semibold hover:bg-blue-700">
            Maximize Tabel
          </button>
        </div>
      </div>

      {/* TABLE AREA */}
      <div className="w-full overflow-x-auto relative">
        {isLoading ? (
          <div className="p-10 text-center text-gray-500 text-sm">Memuat data...</div>
        ) : (
          <table className="w-full text-left border-collapse whitespace-nowrap min-w-max">
            <thead className="bg-gray-50 text-gray-600 text-[10px] md:text-[11px] uppercase tracking-wider">
              {/* Baris 1 */}
              <tr>
                <th rowSpan={2} className="sticky left-0 z-20 bg-[#0f172a] text-white px-3 py-2 border-r border-b border-gray-700 font-bold min-w-[180px]">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                    UNIT UP3
                  </div>
                </th>
                <th colSpan={6} className="px-3 py-1.5 text-center border-r border-b border-gray-200 bg-blue-600/10 text-blue-800 font-bold text-[10px]">
                  Peningkatan Perolehan P2TL
                </th>
                <th colSpan={3} className="px-3 py-1.5 text-center border-r border-b border-gray-200 bg-emerald-600/10 text-emerald-800 font-bold text-[10px]">
                  Pengawasan Multiguna
                </th>
                <th colSpan={3} className="px-3 py-1.5 text-center border-r border-b border-gray-200 bg-purple-600/10 text-purple-800 font-bold text-[10px]">
                  Kompensasi UJL LPB
                </th>
                <th colSpan={6} className="px-3 py-1.5 text-center border-r border-b border-gray-200 bg-indigo-600/10 text-indigo-800 font-bold text-[10px]">
                  AMR-isasi
                </th>
              </tr>
              {/* Baris 2 */}
              <tr className="bg-gray-100 text-gray-700 text-[10px]">
                <th className="px-2 py-1.5 border-r border-b border-gray-200 text-right">RUTIN TARGET</th>
                <th className="px-2 py-1.5 border-r border-b border-gray-200 text-right">EXTRA TARGET</th>
                <th className="px-2 py-1.5 border-r border-b border-gray-200 text-right">OPEN TARGET</th>
                <th className="px-2 py-1.5 border-r border-b border-gray-200 text-right">SUB TARGET</th>
                <th className="px-2 py-1.5 border-r border-b border-gray-200 text-right text-blue-600">SUB REAL</th>
                <th className="px-2 py-1.5 border-r border-b border-gray-200 text-center">SUB %</th>
                
                <th className="px-2 py-1.5 border-r border-b border-gray-200 text-right">TARGET</th>
                <th className="px-2 py-1.5 border-r border-b border-gray-200 text-right">REAL</th>
                <th className="px-2 py-1.5 border-r border-b border-gray-200 text-center">%</th>

                <th className="px-2 py-1.5 border-r border-b border-gray-200 text-right">TARGET</th>
                <th className="px-2 py-1.5 border-r border-b border-gray-200 text-right">REAL</th>
                <th className="px-2 py-1.5 border-r border-b border-gray-200 text-center">%</th>

                <th className="px-2 py-1.5 border-r border-b border-gray-200 text-right">TGT VOL</th>
                <th className="px-2 py-1.5 border-r border-b border-gray-200 text-right">TGT KWH</th>
                <th className="px-2 py-1.5 border-r border-b border-gray-200 text-right">REAL VOL</th>
                <th className="px-2 py-1.5 border-r border-b border-gray-200 text-right">REAL KWH</th>
                <th className="px-2 py-1.5 border-r border-b border-gray-200 text-center">% VOL</th>
                <th className="px-2 py-1.5 border-r border-b border-gray-200 text-center">% KWH</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100 text-[11px]">
              {filteredData.map((row) => (
                <tr key={row.id} className="hover:bg-blue-50/40 transition-colors">
                  <td className="sticky left-0 z-10 bg-white px-3 py-2 border-r border-gray-200 font-bold text-gray-800 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)] flex items-center justify-between">
                    {row.unit}
                    <svg className="w-3.5 h-3.5 text-gray-400 hover:text-blue-500 cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  </td>
                  
                  <td className="px-2 py-2 border-r border-gray-200 text-right text-gray-600">{row.rutin}</td>
                  <td className="px-2 py-2 border-r border-gray-200 text-right text-gray-600">{row.extra}</td>
                  <td className="px-2 py-2 border-r border-gray-200 text-right text-gray-600">{row.open}</td>
                  <td className="px-2 py-2 border-r border-gray-200 text-right text-gray-800 font-semibold">{row.subTarget}</td>
                  <td className="px-2 py-2 border-r border-gray-200 text-right text-blue-600 font-semibold">{row.subReal}</td>
                  <td className="px-2 py-2 border-r border-gray-200 text-center bg-gray-50/50">{renderPercentage(row.subPct)}</td>
                  
                  <td className="px-2 py-2 border-r border-gray-200 text-right text-gray-600">{row.pengTarget}</td>
                  <td className="px-2 py-2 border-r border-gray-200 text-right text-gray-800 font-semibold">{row.pengReal}</td>
                  <td className="px-2 py-2 border-r border-gray-200 text-center bg-gray-50/50">{renderPercentage(row.pengPct)}</td>

                  <td className="px-2 py-2 border-r border-gray-200 text-right text-gray-600">{row.kompTarget}</td>
                  <td className="px-2 py-2 border-r border-gray-200 text-right text-gray-800 font-semibold">{row.kompReal}</td>
                  <td className="px-2 py-2 border-r border-gray-200 text-center bg-gray-50/50">{renderPercentage(row.kompPct)}</td>
                  
                  <td className="px-2 py-2 border-r border-gray-200 text-right text-gray-400">-</td>
                  <td className="px-2 py-2 border-r border-gray-200 text-right text-gray-400">-</td>
                  <td className="px-2 py-2 border-r border-gray-200 text-right text-gray-400">-</td>
                  <td className="px-2 py-2 border-r border-gray-200 text-right text-gray-400">-</td>
                  <td className="px-2 py-2 border-r border-gray-200 text-center text-gray-400">-</td>
                  <td className="px-2 py-2 border-r border-gray-200 text-center text-gray-400">-</td>
                </tr>
              ))}
            </tbody>

            <tfoot className="bg-yellow-50 font-bold text-gray-900 border-t-2 border-gray-300 text-[11px]">
              <tr>
                <td className="sticky left-0 z-10 bg-yellow-100 px-3 py-2 border-r border-gray-200 flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <svg className="w-3.5 h-3.5 text-yellow-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    {totalRow.unit}
                  </span>
                </td>
                <td className="px-2 py-2 border-r border-gray-200 text-right">{totalRow.rutin}</td>
                <td className="px-2 py-2 border-r border-gray-200 text-right">{totalRow.extra}</td>
                <td className="px-2 py-2 border-r border-gray-200 text-right">{totalRow.open}</td>
                <td className="px-2 py-2 border-r border-gray-200 text-right text-blue-700">{totalRow.subTarget}</td>
                <td className="px-2 py-2 border-r border-gray-200 text-right text-blue-700">{totalRow.subReal}</td>
                <td className="px-2 py-2 border-r border-gray-200 text-center text-orange-600">{totalRow.subPct}%</td>
                
                <td className="px-2 py-2 border-r border-gray-200 text-right">{totalRow.pengTarget}</td>
                <td className="px-2 py-2 border-r border-gray-200 text-right">{totalRow.pengReal}</td>
                <td className="px-2 py-2 border-r border-gray-200 text-center text-orange-600">{totalRow.pengPct}%</td>
                
                <td className="px-2 py-2 border-r border-gray-200 text-right">{totalRow.kompTarget}</td>
                <td className="px-2 py-2 border-r border-gray-200 text-right">{totalRow.kompReal}</td>
                <td className="px-2 py-2 border-r border-gray-200 text-center text-blue-600">{totalRow.kompPct}%</td>

                <td className="px-2 py-2 border-r border-gray-200 text-right">-</td>
                <td className="px-2 py-2 border-r border-gray-200 text-right">-</td>
                <td className="px-2 py-2 border-r border-gray-200 text-right">-</td>
                <td className="px-2 py-2 border-r border-gray-200 text-right">-</td>
                <td className="px-2 py-2 border-r border-gray-200 text-center">-</td>
                <td className="px-2 py-2 border-r border-gray-200 text-center">-</td>
              </tr>
            </tfoot>
          </table>
        )}
      </div>
    </div>
  );
}