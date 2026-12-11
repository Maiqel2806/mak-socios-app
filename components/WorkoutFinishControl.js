'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  CheckCircle2,
  Flag,
  RefreshCw,
  Trophy,
} from 'lucide-react'

import { modoRegistro } from '@/lib/registroSeries'

function esActividad(ejercicio) {
  return modoRegistro(ejercicio) === 'tiempo'
}

function seriesHechas(ejercicio) {
  return (Array.isArray(ejercicio?.series) ? ejercicio.series : [])
    .filter((serie) => serie?.completada === true).length
}

// Mensaje para quien termina sin completar toda la rutina, según cuánto hizo
function mensajeParcial(resultado) {
  const porcentaje = Number(resultado?.porcentaje_series)
  const p = Number.isFinite(porcentaje) ? porcentaje : 0
  const series = Number(resultado?.series_completadas) || 0
  let titulo
  let texto

  if (p >= 75) {
    titulo = '¡Casi la completas!'
    texto = `Hiciste el ${p}% de tu rutina. Estás muy cerca: la próxima vez termina los ejercicios que faltaron y cierra la sesión completa.`
  } else if (p >= 50) {
    titulo = '¡Buen avance!'
    texto = `Completaste más de la mitad de tu rutina (${p}%). La próxima vez intenta sumar un ejercicio más: así se progresa.`
  } else if (p >= 25) {
    titulo = 'Cada serie cuenta'
    texto = `Hoy llegaste al ${p}% de tu rutina. Si el tiempo no te alcanza, elige menos minutos en tu perfil y la app te armará una rutina que sí puedas terminar.`
  } else {
    titulo = 'Lo importante es que viniste'
    texto = `Hoy fue una sesión corta (${series} ${series === 1 ? 'serie' : 'series'}). La constancia es lo que da resultados: vuelve pronto y ve por la rutina completa.`
  }

  if (resultado?.nivel === 'excelente') {
    texto += ' En lo que hiciste, cumpliste tus repeticiones: ¡muy bien!'
  } else if (resultado?.nivel === 'bajo') {
    texto += ' Si no llegas a las repeticiones, baja un poco el peso y cuida la técnica.'
  }

  return { titulo, texto }
}

function ejercicioValido(ejercicio) {
  const total = Number(ejercicio?.series_objetivo)

  if (
    !Number.isSafeInteger(total) ||
    total < 1 ||
    total > 30
  ) return false

  const series = Array.isArray(ejercicio?.series)
    ? ejercicio.series
    : []

  const actividad = esActividad(ejercicio)

  for (let numero = 1; numero <= total; numero++) {
    const serie = series.find(
      (item) => Number(item.numero_serie) === numero
    )

    if (!serie?.completada) return false

    if (!actividad) {
      if (
        serie.peso_kg === null ||
        serie.peso_kg === undefined ||
        serie.repeticiones === null ||
        serie.repeticiones === undefined
      ) return false

      const peso = Number(serie.peso_kg)
      const reps = Number(serie.repeticiones)

      if (
        !Number.isFinite(peso) ||
        peso < 0 ||
        !Number.isSafeInteger(reps) ||
        reps < 1
      ) return false

    }
  }

  return true
}

export default function WorkoutFinishControl({
  entrenamiento,
  onFinalizado,
}) {
  const [lectura, setLectura] = useState(null)
  const [revisando, setRevisando] = useState(false)
  const [finalizando, setFinalizando] = useState(false)
  const [resultado, setResultado] = useState(null)
  const [error, setError] = useState('')
  const [confirmando, setConfirmando] = useState(false)

  useEffect(() => {
    setLectura(null)
  }, [entrenamiento])

  const sesion =
    lectura?.entrenamiento_id ===
    entrenamiento?.entrenamiento_id
      ? lectura
      : entrenamiento

  const ejercicios = Array.isArray(sesion?.ejercicios)
    ? sesion.ejercicios
    : []

  const pendientes = ejercicios.filter(
    (ejercicio) => !ejercicioValido(ejercicio)
  )

  const terminados =
    ejercicios.length - pendientes.length

  const listo =
    ejercicios.length > 0 &&
    pendientes.length === 0 &&
    sesion?.tiene_entrenamiento === true

  const totalSeriesHechas = ejercicios.reduce(
    (suma, ejercicio) => suma + seriesHechas(ejercicio),
    0
  )

  const totalSeriesObjetivo = ejercicios.reduce(
    (suma, ejercicio) => suma + (Number(ejercicio?.series_objetivo) || 0),
    0
  )

  // Se puede terminar antes si ya registró al menos una serie
  const puedeTerminarAntes =
    !listo &&
    sesion?.tiene_entrenamiento === true &&
    totalSeriesHechas > 0

  // Botón "Terminar" de la barra superior
  const pedirRef = useRef(null)
  pedirRef.current = pedirFinalizar
  useEffect(() => {
    const alPedir = () => pedirRef.current?.()
    window.addEventListener('mak:pedir-finalizar', alPedir)
    return () => window.removeEventListener('mak:pedir-finalizar', alPedir)
  }, [])

  useEffect(() => {
    if (!confirmando) return
    const alTeclado = (e) => {
      if (e.key === 'Escape') setConfirmando(false)
    }
    window.addEventListener('keydown', alTeclado)
    return () => window.removeEventListener('keydown', alTeclado)
  }, [confirmando])

  async function consultarSesion() {
    const respuesta = await fetch(
      '/api/entrenamiento',
      { cache: 'no-store' }
    )

    const datos = await respuesta.json().catch(() => null)

    if (!respuesta.ok) {
      throw new Error(
        datos?.error ||
        'No fue posible consultar el entrenamiento.'
      )
    }

    if (!datos?.entrenamiento?.tiene_entrenamiento) {
      throw new Error(
        'Esta sesión ya no está activa. Vuelve a Mi rutina.'
      )
    }

    setLectura(datos.entrenamiento)

    return datos.entrenamiento
  }

  async function actualizar() {
    if (revisando || finalizando) return

    setRevisando(true)
    setError('')

    try {
      await consultarSesion()
    } catch (err) {
      setError(
        err?.message ||
        'No fue posible actualizar el progreso.'
      )
    } finally {
      setRevisando(false)
    }
  }

  function pedirFinalizar() {
    if (revisando || finalizando) return
    if (listo) {
      finalizar(false)
    } else if (puedeTerminarAntes) {
      setError('')
      setConfirmando(true)
    }
  }

  async function finalizar(parcial = false) {
    if (
      (!listo && !parcial) ||
      revisando ||
      finalizando
    ) return

    setConfirmando(false)
    setFinalizando(true)
    setError('')

    try {
      // Recuperar primero el estado real.
      const actual = await consultarSesion()

      const lista = Array.isArray(actual.ejercicios)
        ? actual.ejercicios
        : []

      // Si en realidad ya completó todo, se cierra como sesión completa
      const completa =
        lista.length > 0 &&
        lista.every(ejercicioValido)

      if (!parcial && !completa) {
        throw new Error(
          'Hay series incompletas o datos que debes corregir. Revisa el listado.'
        )
      }

      // La RPC verifica nuevamente en la base de datos.
      const respuesta = await fetch(
        '/api/entrenamiento',
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ parcial: !completa }),
        }
      )

      const datos = await respuesta.json().catch(() => null)

      if (
        !respuesta.ok ||
        datos?.ok !== true ||
        datos?.resultado?.ok !== true
      ) {
        throw new Error(
          datos?.error ||
          'No se pudo confirmar la finalización.'
        )
      }

      setResultado(datos.resultado)

    } catch (err) {
      setError(
        err?.message ||
        'No fue posible finalizar el entrenamiento.'
      )
    } finally {
      setFinalizando(false)
    }
  }

  const nivel = resultado?.nivel
  const parcialInfo = resultado?.parcial ? mensajeParcial(resultado) : null

  const tituloCompleto =
    nivel === 'excelente'
      ? '¡Eso fue genial!'
      : nivel === 'medio'
        ? '¡Buen trabajo!'
        : nivel === 'bajo'
          ? '¡Seguimos mejorando!'
          : '¡Entrenamiento completado!'

  const mensajeCompleto =
    nivel === 'excelente'
      ? 'Cumpliste tus objetivos de repeticiones. ¡Excelente esfuerzo y constancia!'
      : nivel === 'medio'
        ? 'Fue un buen entrenamiento. Todavía tienes margen para mejorar y seguir creciendo.'
        : nivel === 'bajo'
          ? 'Hoy algunas series costaron más. Sigue entrenando con constancia y mejora poco a poco, sin descuidar tu técnica.'
          : 'Has completado tus actividades programadas. ¡Cada sesión suma!'

  const titulo = parcialInfo?.titulo || tituloCompleto
  const mensaje = parcialInfo?.texto || mensajeCompleto

  return (
    <section className="mb-4 rounded-3xl border border-cyan-200 bg-white p-4 shadow-sm dark:border-cyan-500/20 dark:bg-zinc-900 sm:p-5">

      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.14em] text-cyan-600 dark:text-cyan-400">
            Progreso del entrenamiento
          </p>

          <h3 className="mt-1 text-lg font-black text-zinc-950 dark:text-white">
            {terminados} de {ejercicios.length} ejercicios
          </h3>
        </div>

        <button
          type="button"
          onClick={actualizar}
          disabled={revisando || finalizando}
          aria-label="Actualizar progreso"
          className="mak-interactive flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-600 disabled:opacity-50 dark:bg-white/10 dark:text-zinc-300"
        >
          <RefreshCw
            size={18}
            className={revisando ? 'animate-spin' : ''}
          />
        </button>
      </div>

      <div
        role="progressbar"
        aria-label="Ejercicios completados"
        aria-valuemin={0}
        aria-valuemax={ejercicios.length}
        aria-valuenow={terminados}
        className="mt-4 h-2.5 overflow-hidden rounded-full bg-zinc-100 dark:bg-white/10"
      >
        <div
          className="h-full rounded-full bg-[#02AFBB] transition-all duration-300"
          style={{
            width: `${
              ejercicios.length
                ? (terminados / ejercicios.length) * 100
                : 0
            }%`,
          }}
        />
      </div>

      {!listo && (
        <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
          {pendientes.length
            ? `Por revisar: ${pendientes
                .slice(0, 3)
                .map((item) => item.nombre_realizado)
                .join(', ')}${pendientes.length > 3 ? '…' : ''}.`
            : 'Consulta el estado de la sesión.'}
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="mt-3 rounded-xl bg-red-50 p-3 text-xs font-semibold text-red-700 dark:bg-red-500/10 dark:text-red-300"
        >
          {error}
        </p>
      )}

      {puedeTerminarAntes && (
        <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
          ¿Se te acabó el tiempo? Puedes finalizar ahora: guardamos lo que hiciste.
        </p>
      )}

      <button
        type="button"
        onClick={pedirFinalizar}
        disabled={(!listo && !puedeTerminarAntes) || revisando || finalizando}
        className="mak-interactive mt-4 flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[#02AFBB] px-4 py-4 text-sm font-black text-white transition disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-zinc-500 dark:disabled:bg-white/10 dark:disabled:text-zinc-400"
      >
        <CheckCircle2 size={20} />

        {finalizando
          ? 'Finalizando entrenamiento...'
          : 'Finalizar entrenamiento'}
      </button>

      {confirmando &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[210] flex items-end justify-center bg-black/65 p-4 backdrop-blur-[4px] sm:items-center"
            onClick={(e) => { if (e.target === e.currentTarget) setConfirmando(false) }}
          >
            <div
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="confirmar-fin-mak"
              aria-describedby="confirmar-fin-mak-texto"
              className="mak-view-enter w-full max-w-md rounded-[28px] bg-white p-6 shadow-2xl dark:bg-zinc-950 sm:p-7"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                <Flag size={28} />
              </div>

              <h2 id="confirmar-fin-mak" className="mt-4 text-2xl font-black text-zinc-950 dark:text-white">
                ¿Finalizar el entrenamiento?
              </h2>

              <div id="confirmar-fin-mak-texto" className="mt-2 space-y-2 text-base leading-7 text-zinc-600 dark:text-zinc-300">
                <p>
                  Llevas <strong className="text-zinc-950 dark:text-white">{totalSeriesHechas} de {totalSeriesObjetivo} series</strong> y
                  te {pendientes.length === 1 ? 'falta 1 ejercicio' : `faltan ${pendientes.length} ejercicios`}
                  {pendientes.length > 0 && (
                    <>: {pendientes.slice(0, 3).map((item) => item.nombre_realizado).join(', ')}{pendientes.length > 3 ? '…' : ''}</>
                  )}.
                </p>
                <p>Guardaremos lo que hiciste. Lo que falte quedará sin registrar.</p>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  autoFocus
                  onClick={() => setConfirmando(false)}
                  className="mak-interactive min-h-12 rounded-2xl border border-zinc-300 px-4 py-3 text-base font-black text-zinc-800 dark:border-white/15 dark:text-white"
                >
                  Seguir entrenando
                </button>
                <button
                  type="button"
                  onClick={() => finalizar(true)}
                  className="mak-interactive min-h-12 rounded-2xl bg-[#02AFBB] px-4 py-3 text-base font-black text-white"
                >
                  Sí, finalizar
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {resultado &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/65 p-4 backdrop-blur-[4px]">

            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="resultado-entrenamiento-mak"
              className="mak-view-enter w-full max-w-md rounded-[28px] bg-white p-6 text-center shadow-2xl dark:bg-zinc-950 sm:p-8"
            >
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-cyan-50 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400">
                <Trophy size={40} />
              </div>

              <p className="mt-5 text-xs font-black uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-400">
                MAK FITNESS
              </p>

              <h2
                id="resultado-entrenamiento-mak"
                className="mt-2 text-2xl font-black text-zinc-950 dark:text-white"
              >
                {titulo}
              </h2>

              <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                {mensaje}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-white/[0.05]">
                  <p className="text-xl font-black text-zinc-950 dark:text-white">
                    {resultado.parcial
                      ? `${resultado.ejercicios_completados} de ${resultado.ejercicios_total}`
                      : resultado.ejercicios_completados}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    {resultado.parcial ? 'Ejercicios completos' : 'Ejercicios'}
                  </p>
                </div>

                <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-white/[0.05]">
                  <p className="text-xl font-black text-zinc-950 dark:text-white">
                    {resultado.parcial
                      ? `${resultado.porcentaje_series ?? 0}%`
                      : resultado.cumplimiento_porcentaje == null
                        ? '—'
                        : `${resultado.cumplimiento_porcentaje}%`}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    {resultado.parcial ? 'De tu rutina' : 'Objetivo de reps'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onFinalizado}
                className="mak-interactive mt-6 min-h-12 w-full rounded-2xl bg-[#02AFBB] px-5 py-3.5 text-sm font-black text-white"
              >
                Volver a mi rutina
              </button>

            </div>
          </div>,
          document.body
        )}
    </section>
  )
}
