export function Dashboard() {
  return (
    <div className="bg-[#0b1326] text-white min-h-screen">

      {/* SIDEBAR */}
      <aside className="fixed left-0 top-0 h-screen w-64 flex flex-col bg-[#131b2e] shadow-2xl z-50">
        <div className="p-6">
          <h1 className="text-xl font-bold text-cyan-300">
            Engineering Editorial
          </h1>
          <p className="text-xs text-gray-400 mt-1 uppercase">
            Precision Blueprint
          </p>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          <div className="px-4 py-3 text-cyan-400 bg-[#171f33] border-l-2 border-cyan-400">
            Dashboard
          </div>
          <div className="px-4 py-3 text-gray-400 hover:text-white">Fundamentos Comunicação</div>
          <div className="px-4 py-3 text-gray-400 hover:text-white">Eletrônica I</div>
          <div className="px-4 py-3 text-gray-400 hover:text-white">Engenharia de Software</div>
        </nav>
      </aside>

      {/* TOPBAR */}
      <header className="fixed top-0 left-64 right-0 h-16 bg-[#0b1326] flex items-center justify-between px-8">
        <input
          placeholder="Search..."
          className="bg-gray-800 px-4 py-2 rounded-full text-sm w-64 outline-none"
        />
        <div className="text-sm">Eng. Vander</div>
      </header>

      {/* MAIN */}
      <main className="ml-64 pt-24 px-8 pb-10">

        {/* GREETING */}
        <section className="mb-10">
          <h2 className="text-4xl font-bold text-cyan-200">
            Olá, Vander!
          </h2>
          <p className="text-gray-400">
            Pronto para sua sessão de estudos de <span className="text-cyan-400">4 horas</span> hoje?
          </p>
        </section>

        {/* GRID */}
        <div className="grid grid-cols-12 gap-6">

          {/* PROGRESSO */}
          <div className="col-span-8 bg-[#171f33] p-6 rounded-xl">
            <h3 className="text-xl mb-6">Progresso Geral</h3>

            <div className="grid grid-cols-5 gap-4 text-center">
              {[
                { name: "Fundamentos", value: 75 },
                { name: "Eletrônica", value: 50 },
                { name: "Software", value: 90 },
                { name: "Redes", value: 32 },
                { name: "Micros", value: 60 },
              ].map((item, i) => (
                <div key={i}>
                  <div className="w-20 h-20 mx-auto rounded-full border-4 border-cyan-400 flex items-center justify-center">
                    {item.value}%
                  </div>
                  <p className="text-xs mt-2 text-gray-400">{item.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* XP CARD */}
          <div className="col-span-4 bg-[#171f33] p-6 rounded-xl">
            <h3 className="text-sm text-gray-400 mb-2">Level 42</h3>
            <p className="text-3xl font-bold text-yellow-300">12.450 XP</p>
            <p className="text-sm text-gray-400 mt-2">
              Próxima conquista: Master Architect
            </p>
          </div>

          {/* AGENDA */}
          <div className="col-span-7 bg-[#171f33] p-6 rounded-xl">
            <h3 className="text-lg mb-4">Próximas Atividades</h3>

            <div className="space-y-3">
              <div className="p-3 bg-[#222a3d] rounded">
                <strong>Hoje - 14:00</strong>
                <p className="text-sm text-gray-400">Laboratório de Micros</p>
              </div>

              <div className="p-3 bg-[#222a3d] rounded">
                <strong>Amanhã - 23:59</strong>
                <p className="text-sm text-gray-400">Projeto de Redes</p>
              </div>
            </div>
          </div>

          {/* POMODORO */}
          <div className="col-span-5 bg-[#171f33] p-6 rounded-xl text-center">
            <p className="text-xs text-gray-400 mb-2">Focus Timer</p>
            <div className="text-5xl mb-6">25:00</div>

            <div className="flex justify-center gap-4">
              <button className="bg-cyan-400 text-black px-6 py-2 rounded-full">
                Start
              </button>
              <button className="border border-gray-500 px-6 py-2 rounded-full">
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <section className="mt-10 bg-[#131b2e] p-4 rounded-xl flex gap-6 text-xs text-gray-400">
          <div>Uptime: <span className="text-cyan-400">142h</span></div>
          <div>Focus: <span className="text-cyan-400">84%</span></div>
          <div>System: <span className="text-green-400">Online</span></div>
        </section>

      </main>
    </div>
  );
}
