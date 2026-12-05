import { useEffect, useRef } from 'react';

/**
 * Ejecuta `record` una sola vez por partida (identificada por `session`) cuando `finished` se vuelve verdadero.
 * Evita guardar dos veces el mismo resultado al volver a renderizar.
 */
export function useRecordOnce(finished: boolean, session: number, record: () => void) {
  const recorded = useRef<number | null>(null);
  const fn = useRef(record);
  fn.current = record;
  useEffect(() => {
    if (finished && recorded.current !== session) {
      recorded.current = session;
      fn.current();
    }
  }, [finished, session]);
}
