import { WEAPON_DATA } from "@/features/weapons/data/weapons"

export default function Home() {

  const top10Weapons = WEAPON_DATA.flatMap(category => category.variants).sort((a, b) => b.penetration - a.penetration).slice(0, 10);

  return (
    <main className="flex min-h-svh flex-col bg-zinc-950 p-2.5">
      <div className="flex flex-1 flex-col gap-10 rounded-lg bg-gradient-to-b from-zinc-800 to-zinc-950 p-5">
        <h1 className="text-center text-xl font-bold text-white">
          Albion Projeto Arvore de Penetração de Resiliência de Armas Melee!
        </h1>

        <div className="flex w-[300px] flex-col rounded-lg border border-white/20 bg-cyan-900/10 p-4">
          <h2 className="mb-4 text-center font-bold text-yellow-500">
            Top Resilience Penetration
          </h2>
          <ul className="flex flex-col gap-2 text-sm text-zinc-300">
            {top10Weapons.map(weapon => (
              <li key={weapon.id} className="flex justify-between rounded bg-zinc-800 p-2 hover:bg-blue-500/30">
                <span>{weapon.name}</span>
                <span className="font-bold text-red-400">{weapon.penetration}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  )
}
