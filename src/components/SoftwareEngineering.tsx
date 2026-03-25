export function SoftwareEngineering() {
  return (
    <div className="pt-24 px-8 pb-10 min-h-screen bg-[#0b1326] text-white w-full">

      {/* HEADER */}
      <section className="mb-10">
        <h1 className="text-4xl font-bold text-cyan-300">
          Engenharia de Software
        </h1>
        <p className="text-gray-400 mt-2">
          Gerencie seus estudos, projetos e progresso na área de software.
        </p>
      </section>

      {/* GRID PRINCIPAL */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">

        {/* PROJETOS */}
        <div className="bg-[#171f33] p-6 rounded-xl w-full">
          <h3 className="text-xl font-bold mb-4 text-cyan-200">
            Projetos Ativos
          </h3>

          <div className="space-y-3">
            <div className="p-4 bg-[#222a3d] rounded-lg">
              <p className="font-semibold">Sistema de Banco</p>
              <p className="text-sm text-gray-400">
                Backend em Java + Banco de Dados
              </p>
            </div>

            <div className="p-4 bg-[#222a3d] rounded-lg">
              <p className="font-semibold">API REST</p>
              <p className="text-sm text-gray-400">
                Node.js + Express
              </p>
            </div>
          </div>
        </div>

        {/* TECNOLOGIAS */}
        <div className="bg-[#171f33] p-6 rounded-xl w-full">
          <h3 className="text-xl font-bold mb-4 text-cyan-200">
            Tecnologias
          </h3>

          <div className="flex flex-wrap gap-3">
            {["Java", "Spring", "React", "Node", "SQL"].map((tech, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-cyan-400 text-black rounded-full text-sm font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* PROGRESSO */}
        <div className="bg-[#171f33] p-6 rounded-xl w-full">
          <h3 className="text-lg font-bold mb-4">
            Progresso de Estudos
          </h3>

          <div className="space-y-4">

            <div>
              <p className="text-sm mb-1">POO</p>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-cyan-400 h-2 rounded-full w-[80%]"></div>
              </div>
            </div>

            <div>
              <p className="text-sm mb-1">Estruturas de Dados</p>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-cyan-400 h-2 rounded-full w-[60%]"></div>
              </div>
            </div>

            <div>
              <p className="text-sm mb-1">Banco de Dados</p>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-cyan-400 h-2 rounded-full w-[70%]"></div>
              </div>
            </div>

          </div>
        </div>

        {/* TAREFAS */}
        <div className="bg-[#171f33] p-6 rounded-xl w-full">
          <h3 className="text-lg font-bold mb-4">
            Tarefas
          </h3>

          <div className="space-y-3">

            <div className="p-3 bg-[#222a3d] rounded">
              <p className="font-semibold">Implementar CRUD</p>
              <p className="text-xs text-gray-400">Hoje</p>
            </div>

            <div className="p-3 bg-[#222a3d] rounded">
              <p className="font-semibold">Estudar API REST</p>
              <p className="text-xs text-gray-400">Amanhã</p>
            </div>

          </div>
        </div>

      </div>

      {/* FOOTER */}
      <section className="mt-10 bg-[#131b2e] p-4 rounded-xl flex flex-wrap gap-6 text-xs text-gray-400">
        <div>
          Projetos: <span className="text-cyan-400">5 ativos</span>
        </div>
        <div>
          Progresso: <span className="text-cyan-400">72%</span>
        </div>
        <div>
          Status: <span className="text-green-400">Em andamento</span>
        </div>
      </section>

    </div>
  );
}
