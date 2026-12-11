'use client'

import { useState } from 'react'

import DiagramaColocacion from './DiagramaColocacion'

/**
 * Indicaciones de colocación (pies, manos, altura del asiento…).
 * Muestra las primeras siempre y el resto al tocar "Ver más".
 */
export default function ComoColocarte({ puntos = [], graficos = [], visibles = 2, oscuro = false, className = '' }) {
  const [abierto, setAbierto] = useState(false)
  if (!puntos.length && !graficos.length) return null

  const lista = abierto ? puntos : puntos.slice(0, visibles)
  const resto = puntos.length - visibles

  return (
    <div
      className={`${className} rounded-xl border px-3 py-2.5 ${
        oscuro
          ? 'border-cyan-400/30 bg-cyan-400/10 text-white'
          : 'border-cyan-200 bg-cyan-50/70 text-zinc-800 dark:border-cyan-500/25 dark:bg-cyan-500/10 dark:text-zinc-100'
      }`}
    >
      <p className={`text-sm font-black ${oscuro ? 'text-cyan-300' : 'text-[#027c87] dark:text-cyan-300'}`}>
        Cómo colocarte
      </p>
      <DiagramaColocacion className="mt-2" graficos={graficos} />
      <ul className="mt-1 space-y-1">
        {lista.map((punto) => (
          <li key={punto} className="flex gap-2 text-sm leading-6">
            <span aria-hidden="true" className={`mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full ${oscuro ? 'bg-cyan-300' : 'bg-[#02AFBB]'}`} />
            <span>{punto}</span>
          </li>
        ))}
      </ul>
      {resto > 0 && (
        <button
          type="button"
          onClick={() => setAbierto((v) => !v)}
          aria-expanded={abierto}
          className={`mt-1 min-h-9 text-sm font-bold underline-offset-2 hover:underline ${oscuro ? 'text-cyan-300' : 'text-[#027c87] dark:text-cyan-300'}`}
        >
          {abierto ? 'Ver menos' : `Ver ${resto} ${resto === 1 ? 'indicación más' : 'indicaciones más'}`}
        </button>
      )}
    </div>
  )
}
