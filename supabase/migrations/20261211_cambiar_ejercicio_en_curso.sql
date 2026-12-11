-- =====================================================================
-- MAK Socios · Cambiar un ejercicio durante el entrenamiento
-- Fecha: 2026-12-11
--
-- cambiar_ejercicio_en_curso_app(p_entrenamiento_ejercicio_id, p_ejercicio_id)
-- Si una máquina está ocupada, el socio cambia ESE ejercicio por una
-- alternativa (o vuelve al original) sin cancelar el entrenamiento.
--
-- Reglas:
--  * Solo en el entrenamiento en curso del propio socio.
--  * Solo si aún no registró series completadas en ese ejercicio.
--  * La alternativa debe ser el ejercicio original, una variante aprobada
--    o un ejercicio activo del mismo grupo muscular.
--  * Conserva series, repeticiones y descanso programados.
-- Se puede ejecutar más de una vez.
-- =====================================================================

create or replace function public.cambiar_ejercicio_en_curso_app(
  p_entrenamiento_ejercicio_id uuid,
  p_ejercicio_id uuid
)
returns jsonb
language plpgsql
security definer
set search_path to 'pg_catalog', 'public'
as $function$
declare
  v_miembro_id uuid;
  v_fila public.socio_entrenamiento_ejercicios%rowtype;
  v_nuevo public.app_ejercicios%rowtype;
  v_grupo_original text;
  v_original_id uuid;
begin
  v_miembro_id := public.socio_miembro_id_actual();
  if v_miembro_id is null then
    raise exception 'SOCIO_NO_VALIDO';
  end if;

  if not public.socio_puede_usar_beneficios_app() then
    raise exception 'MEMBRESIA_ACTIVA_REQUERIDA';
  end if;

  if p_entrenamiento_ejercicio_id is null or p_ejercicio_id is null then
    raise exception 'DATOS_INVALIDOS';
  end if;

  select ee.*
  into v_fila
  from public.socio_entrenamiento_ejercicios ee
  join public.socio_entrenamientos e on e.id = ee.entrenamiento_id
  where ee.id = p_entrenamiento_ejercicio_id
    and e.miembro_id = v_miembro_id
    and e.estado = 'en_curso'
  for update of ee;

  if v_fila.id is null then
    raise exception 'ENTRENAMIENTO_NO_DISPONIBLE';
  end if;

  if exists (
    select 1 from public.socio_entrenamiento_series s
    where s.entrenamiento_ejercicio_id = v_fila.id
      and s.completada = true
  ) then
    raise exception 'SERIES_REGISTRADAS';
  end if;

  select * into v_nuevo
  from public.app_ejercicios
  where id = p_ejercicio_id
    and coalesce(activo, true);

  if v_nuevo.id is null then
    raise exception 'EJERCICIO_NO_VALIDO';
  end if;

  v_original_id := coalesce(v_fila.ejercicio_programado_id, v_fila.ejercicio_realizado_id);

  select lower(grupo_muscular) into v_grupo_original
  from public.app_ejercicios
  where id = v_original_id;

  if not (
    p_ejercicio_id = v_original_id
    or exists (
      select 1 from public.app_variantes_aprobadas va
      where va.ejercicio_origen_id = v_original_id
        and va.ejercicio_variante_id = p_ejercicio_id
        and va.activo
    )
    or (v_grupo_original is not null and lower(v_nuevo.grupo_muscular) = v_grupo_original)
    or lower(v_nuevo.grupo_muscular) = lower(coalesce(v_fila.grupo_muscular, ''))
  ) then
    raise exception 'VARIANTE_NO_PERMITIDA';
  end if;

  -- Borradores de series sin completar del ejercicio anterior
  delete from public.socio_entrenamiento_series
  where entrenamiento_ejercicio_id = v_fila.id
    and coalesce(completada, false) = false;

  update public.socio_entrenamiento_ejercicios
  set ejercicio_realizado_id = v_nuevo.id,
      nombre_realizado = v_nuevo.nombre,
      grupo_muscular = coalesce(v_nuevo.grupo_muscular, grupo_muscular),
      equipamiento = v_nuevo.equipamiento,
      es_variante = (v_nuevo.id <> v_original_id),
      completado = false,
      updated_at = now()
  where id = v_fila.id;

  return jsonb_build_object(
    'ok', true,
    'entrenamiento_ejercicio_id', v_fila.id,
    'nombre_realizado', v_nuevo.nombre,
    'es_variante', v_nuevo.id <> v_original_id
  );
end;
$function$;

revoke all on function public.cambiar_ejercicio_en_curso_app(uuid, uuid) from public, anon;
grant execute on function public.cambiar_ejercicio_en_curso_app(uuid, uuid) to authenticated;

select to_regprocedure('public.cambiar_ejercicio_en_curso_app(uuid, uuid)') is not null as lista;
