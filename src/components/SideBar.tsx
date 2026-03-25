import {
  LayoutDashboard,
  Sigma,
  Cpu,
  Code2,
  Network,
  Microchip,
  Layers,
  Timer,
  Calendar,
  Rocket,
  ImageIcon
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/" },
  { label: "Fundamentos", icon: Sigma, path: "/fundamentos" },
  { label: "Eletrônica", icon: Cpu, path: "/eletronica" },
  { label: "Software", icon: Code2, path: "/software" },
  { label: "Redes", icon: Network, path: "/redes" },
  { label: "Micros", icon: Microchip, path: "/micros" },
  { label: "Flashcards", icon: Layers, path: "/flashcards" },
  { label: "Pomodoro", icon: Timer, path: "/pomodoro" },
  { label: "Agenda", icon: Calendar, path: "/agenda" },
  { label: "Recursos", icon: ImageIcon, path: "/resources" },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 flex flex-col bg-[#131b2e] border-r border-gray-800 shadow-2xl z-50">

      {/* LOGO */}
      <div className="p-6">
        <h1 className="text-xl font-bold text-cyan-300">
          Engineering Editorial
        </h1>
      </div>

      {/* MENU */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item, i) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={i}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm
                ${isActive 
                  ? "bg-[#171f33] text-cyan-400 border-l-2 border-cyan-400 font-bold" 
                  : "text-gray-400 hover:text-white hover:bg-[#171f33]"}
              `}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* BOTÃO */}
      <div className="p-4 border-t border-gray-800">
        <button className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-all">
          <Rocket className="w-4 h-4" />
          Start Focus Session
        </button>

        {/* USER */}
        <div className="mt-6 flex items-center gap-3">
          <img
            src="https://i.pravatar.cc/100"
            className="w-10 h-10 rounded-full border border-cyan-400"
          />
          <div>
            <p className="text-sm font-bold text-white">Eng. Victor</p>
            <p className="text-xs text-gray-400">Level 42</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
