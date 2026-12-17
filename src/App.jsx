import { HashRouter, Routes, Route, NavLink } from "react-router-dom";
import VanguardHudOverview from "./components/VanguardHudOverview";
import VanguardAgents from "./components/VanguardAgents";
import VanguardAgentUtility from "./components/VanguardAgentUtility";
import VanguardWeapons from "./components/VanguardWeapons";
import VanguardMaps from "./components/VanguardMaps";
import VanguardCounter from "./components/VanguardCounter";
import VanguardTodo from "./components/VanguardTodo";
import VanguardIntelFeed from "./components/VanguardIntelFeed";

export default function App() {
  const navItems = [
    { to: "/", label: "Overview", code: "01" },
    { to: "/agents", label: "Agents", code: "02" },
    { to: "/utility", label: "Utility", code: "03" },
    { to: "/weapons", label: "Weapons", code: "04" },
    { to: "/maps", label: "Maps", code: "05" },
    { to: "/counter", label: "Counter", code: "06" },
    { to: "/todo", label: "Todo", code: "07" },
    { to: "/intel", label: "Intel Feed", code: "08" },
  ];

  return (
    <HashRouter>
      <div className="min-h-screen bg-slate-950 bg-tactical-grid text-slate-100 relative overflow-x-hidden flex flex-col selection:bg-red-500/30 selection:text-red-200">
        {/* Ambient Glow Latar Belakang */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -top-40 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-[120px]" />
          <div className="absolute top-1/2 -right-32 w-80 h-80 bg-cyan-500/10 rounded-full blur-[120px]" />
        </div>

        {/* Top Tactical Telemetry Bar */}
        <div className="bg-slate-950/90 border-b border-slate-800/80 text-[10px] tracking-[0.25em] uppercase text-slate-400 py-1.5 px-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>SYS.ONLINE // SERVER: AP-SOUTHEAST-1</span>
            </div>
            <span className="hidden sm:inline text-slate-500">
              PROTOCOL v2.4 // CLASSIFIED ACCESS
            </span>
          </div>
        </div>

        {/* Navbar Glassmorphism Mewah */}
        <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-900/75 border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]">
          <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
            {/* Brand Logo dengan Aksen Sudut */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-gradient-to-br from-red-500 to-rose-700 flex items-center justify-center shadow-[0_0_15px_rgba(239,68,68,0.5)]">
                <span className="font-black text-white text-sm tracking-tighter">
                  VP
                </span>
              </div>
              <div>
                <h1 className="font-extrabold tracking-[0.18em] text-sm sm:text-base text-white uppercase leading-none">
                  VANGUARD <span className="text-red-500">PROTOCOL</span>
                </h1>
                <p className="text-[10px] tracking-widest text-slate-400 uppercase mt-0.5">
                  Tactical Command HUD
                </p>
              </div>
            </div>

            {/* Menu Navigasi 8 Halaman */}
            <nav className="flex flex-wrap gap-1.5 text-xs">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `group relative px-3 py-2 rounded-md uppercase tracking-wider font-medium transition-all duration-200 flex items-center gap-1.5 ${
                      isActive
                        ? "bg-gradient-to-r from-red-600/90 to-rose-600/90 text-white shadow-[0_0_18px_rgba(239,68,68,0.4)] border border-red-400/40"
                        : "text-slate-300 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10"
                    }`
                  }
                >
                  <span className="text-[9px] opacity-60 font-mono">
                    {item.code}
                  </span>
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>
          </div>
        </header>

        {/* Area Konten Utama */}
        <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 py-8">
          <div className="rounded-xl border border-white/10 bg-slate-900/40 backdrop-blur-sm p-4 sm:p-6 shadow-2xl">
            <Routes>
              <Route path="/" element={<VanguardHudOverview />} />
              <Route path="/agents" element={<VanguardAgents />} />
              <Route path="/utility" element={<VanguardAgentUtility />} />
              <Route path="/weapons" element={<VanguardWeapons />} />
              <Route path="/maps" element={<VanguardMaps />} />
              <Route path="/counter" element={<VanguardCounter />} />
              <Route path="/todo" element={<VanguardTodo />} />
              <Route path="/intel" element={<VanguardIntelFeed />} />
              <Route
                path="*"
                element={
                  <div className="py-16 text-center">
                    <p className="text-red-500 font-mono text-xs tracking-widest uppercase mb-2">
                      ERROR // SECTOR NOT FOUND
                    </p>
                    <h2 className="text-2xl font-bold text-white">
                      404 - Halaman tidak ditemukan
                    </h2>
                  </div>
                }
              />
            </Routes>
          </div>
        </main>

        {/* Footer Tactical */}
        <footer className="relative z-10 border-t border-white/5 bg-slate-950/80 py-4 px-4 text-center text-[11px] text-slate-500 tracking-wider uppercase">
          Vanguard Protocol Tactical Interface • Built with React & Tailwind CSS
        </footer>
      </div>
    </HashRouter>
  );
}