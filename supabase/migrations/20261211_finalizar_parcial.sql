-- =====================================================================
-- MAK Socios · Finalizar el entrenamiento sin completar toda la rutina
-- Fecha: 2026-12-11
--
-- Nueva función finalizar_mi_entrenamiento_parcial_app(): cierra la
-- sesión en curso aunque falten ejercicios o series. Exige al menos una
-- serie registrada. Valida las series igual que la función normal
-- (cualquier peso de 0 a 500 kg; los ejercicios por tiempo solo se marcan)
-- y devuelve cuánto se completó para que la app motive al socio.
--
-- No cambia finalizar_mi_entrenamiento_app(): el cierre normal sigue igual.
-- Se puede ejecutar más de una vez.
-- =====================================================================

create or replace function public.finalizar_mi_entrenamiento_parcial_app()
returns jsonb
language plpgsql
security definer
set search_path to 'pg_catalog', 'public'
as $function$
declare
  v_miembro_id uuid;
  v_sesion public.socio_entrenamientos%rowtype;
  v_ejercicio public.socio_entrenamiento_ejercicios%rowtype;
  v_por_tiempo boolean;
  v_validas integer;
  v_objetivo integer;
  v_total integer := 0;
  v_completos integer := 0;
  v_con_avance integer := 0;
  v_series_hechas integer := 0;
  v_series_objetivo integer := 0;
  v_cumplimiento numeric;
  v_nivel text;
  v_fin timestamptz := now();
  v_duracion integer;
begin

  v_miembro_id := public.socio_miembro_id_actual();

  if v_miembro_id is null then
    raise exception 'SOCIO_NO_VALIDO';
  end if;

  if not public.socio_puede_usar_beneficios_app() then
    raise exception 'MEMBRESIA_ACTIVA_REQUERIDA';
  end if;

  select *
  into v_sesion
  from public.socio_entrenamientos
  where miembro_id = v_miembro_id
    and estado = 'en_curso'
  order by fecha_inicio desc
  limit 1
  for update;

  if v_sesion.id is null then
    raise exception 'ENTRENAMIENTO_NO_DISPONIBLE';
  end if;

  for v_ejercicio in
    select *
    from public.socio_entrenamiento_ejercicios
    where entrenamiento_id = v_sesion.id
    order by orden
  loop
    v_total := v_total + 1;
    v_objetivo := least(greatest(coalesce(v_ejercicio.series_objetivo, 0), 0), 30);
    v_series_objetivo := v_series_objetivo + v_objetivo;

    v_por_tiempo :=
      lower(coalesce(v_ejercicio.snapshot_programado->>'patron_movimiento', '')) = 'cardio'
      or coalesce(v_ejercicio.repeticiones_objetivo, '')
         ~* '(^|[^a-z])(seg|segundos|min|minutos)($|[^a-z])';

    select count(*)::integer
    into v_validas
    from public.socio_entrenamiento_series s
    where s.entrenamiento_ejercicio_id = v_ejercicio.id
      and s.numero_serie between 1 and greatest(v_objetivo, 1)
      and s.completada = true
      and (
        v_por_tiempo
        or (
          s.peso_kg is not null
          and s.peso_kg >= 0
          and s.peso_kg <= 500
          and coalesce(s.repeticiones, 0) > 0
        )
      );

    v_series_hechas := v_series_hechas + v_validas;

    if v_validas > 0 then
      v_con_avance := v_con_avance + 1;
    end if;

    if v_objetivo > 0 and v_validas >= v_objetivo then
      v_completos := v_completos + 1;
    end if;
  end loop;

  if v_series_hechas = 0 then
    raise exception 'ENTRENAMIENTO_SIN_SERIES';
  end if;

  -- Repeticiones logradas vs. mínimo programado (solo series hechas)
  select avg(
    least(
      1.0,
      s.repeticiones::numeric /
      nullif(
        split_part(
          regexp_replace(ee.repeticiones_objetivo, '[[:space:]]', '', 'g'),
          '-', 1
        )::integer,
        0
      )
    )
  )
  into v_cumplimiento
  from public.socio_entrenamiento_ejercicios ee
  join public.socio_entrenamiento_series s
    on s.entrenamiento_ejercicio_id = ee.id
  where ee.entrenamiento_id = v_sesion.id
    and regexp_replace(coalesce(ee.repeticiones_objetivo, ''), '[[:space:]]', '', 'g')
        ~ '^[0-9]+(-[0-9]+)?$'
    and s.completada = true
    and s.repeticiones > 0;

  v_nivel := case
    when v_cumplimiento is null then 'completado'
    when v_cumplimiento >= 0.95 then 'excelente'
    when v_cumplimiento >= 0.75 then 'medio'
    else 'bajo'
  end;

  v_duracion := greatest(
    0,
    floor(extract(epoch from (v_fin - v_sesion.fecha_inicio)))::integer
  );

  update public.socio_entrenamientos
  set estado = 'completado',
      fecha_fin = v_fin,
      duracion_seg = v_duracion,
      updated_at = now()
  where id = v_sesion.id
    and miembro_id = v_miembro_id
    and estado = 'en_curso';

  return jsonb_build_object(
    'ok', true,
    'parcial', v_completos < v_total,
    'entrenamiento_id', v_sesion.id,
    'ejercicios_total', v_total,
    'ejercicios_completados', v_completos,
    'ejercicios_con_avance', v_con_avance,
    'series_completadas', v_series_hechas,
    'series_objetivo', v_series_objetivo,
    'porcentaje_series',
      case when v_series_objetivo > 0
        then round(v_series_hechas * 100.0 / v_series_objetivo)::integer
        else null end,
    'duracion_seg', v_duracion,
    'nivel', v_nivel,
    'cumplimiento_porcentaje',
      case when v_cumplimiento is null then null
        else round(v_cumplimiento * 100)::integer end,
    'message', 'Entrenamiento finalizado.'
  );
end;
$function$;

revoke all on function public.finalizar_mi_entrenamiento_parcial_app() from public, anon;
grant execute on function public.finalizar_mi_entrenamiento_parcial_app() to authenticated;

-- Comprobación: debe mostrar la función
select 'finalizar_mi_entrenamiento_parcial_app' as funcion,
       to_regprocedure('public.finalizar_mi_entrenamiento_parcial_app()') is not null as lista;
