/**
 * Propósito: Alerta accionable del Estándar Everest: cada problema dice qué pasó, por qué
 *            y qué hacer, con un botón que lo resuelve. Nunca un «Error» a secas.
 * Autor: Mac Eduardo Sáenz Martínez - MyS SinergiaaS
 * Fecha: 2026-12-08
 * Dependencias: react, lucide-react
 * Ejemplo: { titulo: 'Sin señal, el dictado del navegador no funciona',
 *            porque: 'Chrome transcribe la voz en la nube.',
 *            paso: 'Usa el micrófono del teclado; Pulso entiende lo escrito sin conexión.',
 *            accion: { texto: 'Escribirlo', hacer: abrirTexto } }
 */
import { AlertTriangle } from 'lucide-react';
import { Boton } from './Boton';

export function AlertaAccionable({ alerta, onCerrar }) {
  if (!alerta) return null;
  return (
    <div role="alert" className="subir rounded-2xl border border-tareas/40 bg-tareas/10 p-4">
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 shrink-0 text-tareas" size={22} aria-hidden />
        <div className="min-w-0 flex-1">
          <p className="font-bold">{alerta.titulo}</p>
          {alerta.porque && <p className="mt-1 text-sm text-suave">Por qué: {alerta.porque}</p>}
          {alerta.paso && <p className="mt-1 text-sm">Qué hacer: {alerta.paso}</p>}
          <div className="mt-3 flex flex-wrap gap-2">
            {alerta.accion && (
              <Boton
                variante="suave"
                onClick={() => {
                  alerta.accion.hacer();
                  onCerrar();
                }}
              >
                {alerta.accion.texto}
              </Boton>
            )}
            <Boton variante="secundario" onClick={onCerrar}>
              Entendido
            </Boton>
          </div>
        </div>
      </div>
    </div>
  );
}
