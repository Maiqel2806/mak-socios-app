import { NextResponse } from 'next/server'

import { createClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

function error(mensaje, status = 400) {
  return NextResponse.json({ ok: false, error: mensaje }, { status })
}

const MENSAJES = {
  SOCIO_NO_VALIDO: ['Tu sesión ya no es válida. Inicia sesión nuevamente.', 401],
  MEMBRESIA_ACTIVA_REQUERIDA: ['Necesitas una membresía activa.', 403],
  ENTRENAMIENTO_NO_DISPONIBLE: ['Este entrenamiento ya no está en curso.', 409],
  SERIES_REGISTRADAS: ['Ya registraste series en este ejercicio. Termínalo o continúa con el siguiente.', 409],
  EJERCICIO_NO_VALIDO: ['Esa alternativa no está disponible.', 409],
  VARIANTE_NO_PERMITIDA: ['Esa alternativa no trabaja el mismo grupo muscular.', 409],
  DATOS_INVALIDOS: ['Datos no válidos.', 400],
}

/**
 * Cambia un ejercicio del entrenamiento en curso por una alternativa
 * (máquina ocupada) sin cancelar la sesión.
 */
export async function POST(request) {
  const origen = request.headers.get('origin')
  if (origen && origen !== new URL(request.url).origin) {
    return error('Solicitud no autorizada.', 403)
  }

  const supabase = await createClient()
  const { data: claims } = await supabase.auth.getClaims()
  if (!claims?.claims) return error('Sesión no válida.', 401)

  const body = await request.json().catch(() => null)
  const filaId = String(body?.entrenamiento_ejercicio_id || '')
  const ejercicioId = String(body?.ejercicio_id || '')
  if (!UUID.test(filaId) || !UUID.test(ejercicioId)) return error('Datos no válidos.')

  const { data, error: e } = await supabase.rpc('cambiar_ejercicio_en_curso_app', {
    p_entrenamiento_ejercicio_id: filaId,
    p_ejercicio_id: ejercicioId,
  })

  if (e) {
    const mensaje = String(e.message || '')
    const conocido = Object.keys(MENSAJES).find((k) => mensaje.includes(k))
    if (conocido) return error(...MENSAJES[conocido])
    if (e.code === 'PGRST202' || /could not find the function/i.test(mensaje)) {
      console.error('FALTA cambiar_ejercicio_en_curso_app (20261211_cambiar_ejercicio_en_curso.sql)')
      return error('El cambio de ejercicio aún no está disponible. Avísale al equipo MAK.', 503)
    }
    console.error('CAMBIAR EJERCICIO:', e)
    return error('No se pudo cambiar el ejercicio.', 500)
  }

  return NextResponse.json({ ok: true, resultado: data })
}
