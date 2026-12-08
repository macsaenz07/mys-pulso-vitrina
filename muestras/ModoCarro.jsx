/**
 * Propósito: Pantalla del modo carro de Pulso: reloj, próximo compromiso con Maps y Waze,
 *            micrófono enorme para dictar con una mano y «Escuchar mi día» en voz alta.
 *            Pensada para tocarse sin mirar: objetivos grandes y alto que se adapta a la pantalla.
 * Autor: Mac Eduardo Sáenz Martínez - MyS SinergiaaS
 * Fecha: 2026-12-08
 * Dependencias: react, lucide-react
 * Nota: muestra de interfaz. La lógica de comprensión del lenguaje y el servidor no se publican.
 */
import { Mic, Square, Loader2, Volume2, VolumeX, Camera, Mail, Navigation, Clock, MapPin } from 'lucide-react';
import { proximoEvento } from '../lib/resolver.js';
import { DIAS, MESES, horaBonita, etiquetaDia, enCuanto, inicioDe, hoyISO } from '../lib/fechas.js';
import { urlComoLlegar, urlWaze } from '../lib/calendario.js';
import { saludo } from '../lib/resumen.js';

function Reloj({ ahora }) {
  const h = ahora.getHours() % 12 || 12;
  const m = String(ahora.getMinutes()).padStart(2, '0');
  return (
    <div className="min-w-0">
      <p className="text-sm font-semibold text-suave">
        {saludo(ahora)} · {DIAS[ahora.getDay()]} {ahora.getDate()} de {MESES[ahora.getMonth()]}
      </p>
      <p className="text-[2.6rem] font-black leading-none tracking-tight tabular-nums">
        {h}:{m}
        {" "}<span className="text-xl font-bold text-suave">{ahora.getHours() < 12 ? 'a. m.' : 'p. m.'}</span>
      </p>
    </div>
  );
}

export default function ModoCarro({ items, ahora, mic, pensando, hablando, onMiDia, onFoto, onTexto, onAbrir }) {
  const prox = proximoEvento(items, ahora);
  const hoy = hoyISO(ahora);
  const restantesHoy = items.filter((i) => i.categoria === 'agenda' && !i.hecho && i.fecha === hoy && (!i.hora || inicioDe(i) > ahora)).length;
  const tareasHoy = items.filter((i) => i.categoria === 'tareas' && !i.hecho && i.fecha && i.fecha <= hoy).length;
  const compras = items.filter((i) => i.categoria === 'compras' && !i.hecho).length;

  const ocupado = pensando || mic.estado !== 'inactivo';
  const etiqueta = pensando
    ? 'Entendiendo…'
    : mic.estado === 'escuchando'
      ? 'Te escucho… habla con naturalidad'
      : mic.estado === 'grabando'
        ? 'Grabando… toca para terminar'
        : 'Toca y di qué tienes que hacer';

  return (
    <div className="mx-auto flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3 px-4 pb-3 pt-1">
      <div className="flex min-w-0 items-end justify-between gap-3">
        <Reloj ahora={ahora} />
        <p className="shrink-0 pb-1 text-right text-sm leading-tight text-suave">
          <b className="text-agenda">{restantesHoy}</b> hoy
          <br />
          <b className="text-tareas">{tareasHoy}</b> tareas · <b className="text-compras">{compras}</b> compras
        </p>
      </div>

      {prox ? (
        <div className="flex min-w-0 items-stretch gap-2 rounded-3xl border border-agenda/30 bg-capa p-3">
          <button type="button" onClick={() => onAbrir(prox)} className="block min-w-0 flex-1 text-left">
            <p className="flex items-center gap-1.5 text-sm font-bold uppercase tracking-wide text-agenda">
              <Clock size={15} aria-hidden /> Próximo · {prox.hora && inicioDe(prox) - ahora < 12 * 3600000 ? enCuanto(inicioDe(prox), ahora) : etiquetaDia(prox.fecha, ahora)}
            </p>
            <p className="mt-0.5 truncate text-[1.4rem] font-bold leading-tight">{prox.titulo}</p>
            <p className="mt-0.5 truncate text-[17px] text-suave">
              {etiquetaDia(prox.fecha, ahora)}
              {prox.hora && ` · ${horaBonita(prox.hora)}`}
              {prox.ubicacion && ` · ${prox.ubicacion}`}
            </p>
          </button>
          {prox.ubicacion && (
            <div className="flex shrink-0 flex-col gap-1.5">
              <a href={urlComoLlegar(prox.ubicacion)} target="_blank" rel="noopener noreferrer" aria-label="Cómo llegar con Google Maps" className="flex min-h-12 w-16 flex-1 flex-col items-center justify-center rounded-2xl bg-agenda/15 text-xs font-bold text-agenda">
                <Navigation size={18} aria-hidden /> Maps
              </a>
              <a href={urlWaze(prox.ubicacion)} target="_blank" rel="noopener noreferrer" aria-label="Cómo llegar con Waze" className="flex min-h-12 w-16 flex-1 flex-col items-center justify-center rounded-2xl bg-agenda/15 text-xs font-bold text-agenda">
                <MapPin size={18} aria-hidden /> Waze
              </a>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-3xl border border-borde bg-capa p-3 text-[17px] text-suave">Sin compromisos próximos. Dicta el primero.</div>
      )}

      <div className="flex flex-1 flex-col items-center justify-center">
        <button
          type="button"
          onClick={mic.alternar}
          disabled={pensando}
          aria-label={mic.estado === 'inactivo' ? 'Dictar' : 'Terminar de dictar'}
          className={`relative flex size-[clamp(8.5rem,21dvh,11rem)] items-center justify-center rounded-full shadow-[0_0_60px_-10px] transition active:scale-95 disabled:opacity-70 ${
            mic.estado !== 'inactivo' ? 'bg-peligro text-white shadow-peligro/60' : 'bg-gradient-to-br from-pulso to-pulso2 text-fondo shadow-pulso/50'
          }`}
        >
          {mic.estado !== 'inactivo' && (
            <>
              <span className="onda absolute inset-0 rounded-full bg-peligro/40" />
              <span className="onda onda-2 absolute inset-0 rounded-full bg-peligro/30" />
            </>
          )}
          {pensando ? <Loader2 className="size-[40%] animate-spin" /> : mic.estado !== 'inactivo' ? <Square className="size-[34%]" fill="currentColor" /> : <Mic className="size-[42%]" strokeWidth={2.2} />}
        </button>
        <p className="mt-3 text-center text-xl font-bold" aria-live="polite">
          {etiqueta}
        </p>
        <p className="mt-2 line-clamp-3 min-h-[1.75rem] max-w-full px-2 text-center text-lg text-pulso2">{mic.parcial && `“${mic.parcial}”`}</p>
      </div>

      <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] gap-2">
        <button type="button" onClick={onMiDia} disabled={ocupado && !hablando} className="flex min-h-16 min-w-0 items-center justify-center gap-2 rounded-2xl border border-pulso/40 bg-pulso/10 px-2 text-left font-bold leading-tight text-pulso disabled:opacity-40">
          {hablando ? <VolumeX size={22} className="shrink-0" aria-hidden /> : <Volume2 size={22} className="shrink-0" aria-hidden />}
          <span className="min-w-0 text-balance">{hablando ? 'Callar' : 'Escuchar mi día'}</span>
        </button>
        <button type="button" onClick={onFoto} disabled={ocupado} className="flex min-h-16 min-w-0 flex-col items-center justify-center rounded-2xl border border-borde bg-capa text-sm font-semibold disabled:opacity-40">
          <Camera size={22} aria-hidden /> Foto
        </button>
        <button type="button" onClick={onTexto} disabled={ocupado} className="flex min-h-16 min-w-0 flex-col items-center justify-center rounded-2xl border border-borde bg-capa text-sm font-semibold disabled:opacity-40">
          <Mail size={22} aria-hidden /> Correo
        </button>
      </div>
    </div>
  );
}
