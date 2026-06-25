export default async function PortalPetugasPage() {
  // ⚠️ SINKRONKAN DENGAN URL CSV YANG SAMA DENGAN DI ATAS
  const CSV_CONFIG_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vR7dvmdSMKDgQuWFrprYy7G6z417v4nmECLO09KjlNbsAdp6TaEOdHsN2KuQyoEC7yIwdXW26MKFdBB/pub?gid=893420576&single=true&output=csv";

  let gasBaseUrl = "";

  try {
    const response = await fetch(CSV_CONFIG_URL, { cache: "no-store" });
    if (response.ok) {
      const csvText = await response.text();
      const lines = csvText.split('\n');
      for (let i = 1; i < lines.length; i++) {
        const row = lines[i];
        if (row && row.includes('http')) {
          gasBaseUrl = row.split(',')[1].replace(/['"\r]/g, '').trim();
          break;
        }
      }
    }
  } catch (error) {
    console.error("Gagal sinkronisasi URL Web App BPS:", error);
  }

  const finalIframeUrl = gasBaseUrl ? `${gasBaseUrl}` : "";

  if (!finalIframeUrl) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-slate-950 text-white">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <h1 className="text-lg font-bold tracking-wide">Membuka Portal Petugas...</h1>
        <p className="text-xs text-slate-400 mt-1">Ground Check Percepatan SE2026</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen w-full bg-slate-900 font-sans overflow-hidden">
      
      {/* HEADER TIPIS (PENGGANTI SIDEBAR) */}
      <header className="bg-slate-900 text-white px-6 py-3 flex justify-between items-center border-b border-slate-800 shadow-md z-10">
        <div className="flex items-center gap-4">
          <h1 className="font-black text-lg tracking-tight uppercase">
            GC <span className="text-blue-500">Percepatan</span>
          </h1>
          <span className="bg-blue-500/20 text-blue-400 text-[10px] font-bold px-2 py-1 rounded border border-blue-500/30">
            PORTAL PETUGAS
          </span>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="/" className="text-sm font-medium text-slate-400 hover:text-white transition">
            ⬅ Kembali ke Dashboard
          </a>
          <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" title="System Online"></div>
        </div>
      </header>

      {/* AREA FULL SCREEN UNTUK APPS SCRIPT */}
      <main className="flex-1 w-full relative overflow-hidden bg-slate-100">
        <iframe 
          src={finalIframeUrl}
          title="Portal Update Petugas"
          className="absolute inset-0 w-full h-full border-0"
          allowFullScreen
        />
      </main>

    </div>
  );
}