import { useState } from 'react';
import { useRouter } from '../app/router';
import { useStore } from '../state/store';
import { Dialog, Segmented, SwitchRow, TopBar } from '../ui/components';
import { IconChevron } from '../ui/icons';

export default function Settings() {
  const { navigate } = useRouter();
  const { progress, setName, updateSettings, replayOnboarding, resetProgress, notify } = useStore();
  const [name, setLocalName] = useState(progress.name);
  const [confirmReset, setConfirmReset] = useState(false);
  const s = progress.settings;

  return (
    <div className="screen screen--plain">
      <TopBar title="Ajustes" />
      <div className="wrap mt-8">
        <section className="settings-block">
          <label className="field-label" htmlFor="name">
            Tu nombre
          </label>
          <input
            id="name"
            className="input"
            value={name}
            maxLength={24}
            autoComplete="given-name"
            placeholder="Opcional"
            onChange={(e) => setLocalName(e.target.value)}
            onBlur={() => {
              if (name.trim() !== progress.name) {
                setName(name);
                notify({ kind: 'info', title: 'Nombre guardado' });
              }
            }}
          />
          <p className="field-help">Solo se usa para saludarte. No sale de este teléfono.</p>
        </section>

        <section className="settings-block">
          <span className="field-label" id="text-size">
            Tamaño del texto
          </span>
          <Segmented
            label="Tamaño del texto"
            value={s.textSize}
            options={[
              { value: 'normal', label: 'Normal' },
              { value: 'grande', label: 'Grande' },
            ]}
            onChange={(v) => updateSettings({ textSize: v })}
          />
        </section>

        <section className="settings-block">
          <div className="list">
            <SwitchRow
              label="Reducir animaciones"
              description="Quita los movimientos de pantalla."
              checked={s.reduceMotion}
              onChange={(v) => updateSettings({ reduceMotion: v })}
            />
            <SwitchRow
              label="Vibración"
              description="Una vibración breve al responder."
              checked={s.haptics}
              onChange={(v) => updateSettings({ haptics: v })}
            />
            <SwitchRow
              label="Temporizador en la Trivia"
              description="20 segundos por pregunta. Puedes cambiarlo en cada partida."
              checked={s.triviaTimer}
              onChange={(v) => updateSettings({ triviaTimer: v })}
            />
          </div>
        </section>

        <section className="settings-block">
          <div className="list">
            <button className="row row--plain" onClick={() => navigate({ name: 'about' })}>
              <span className="row__title">Acerca de Belén y fuentes</span>
              <span className="row__end">
                <IconChevron size={18} />
              </span>
            </button>
            <button
              className="row row--plain"
              onClick={() => {
                replayOnboarding();
                navigate({ name: 'home' });
              }}
            >
              <span className="row__title">Ver la introducción otra vez</span>
              <span className="row__end">
                <IconChevron size={18} />
              </span>
            </button>
          </div>
        </section>

        <section className="settings-block">
          <button className="btn btn--danger-text" onClick={() => setConfirmReset(true)}>
            Borrar todo mi progreso
          </button>
          <p className="field-help">Se borran puntos, logros, notas y retos. No se puede deshacer.</p>
        </section>

        <p className="meta center mt-32">Belén, versión 1.0.0</p>
      </div>

      {confirmReset && (
        <Dialog
          title="¿Borrar todo tu progreso?"
          body="Perderás tus puntos, logros, notas personales y retos. Esta acción no se puede deshacer."
          confirmLabel="Borrar progreso"
          danger
          onCancel={() => setConfirmReset(false)}
          onConfirm={async () => {
            setConfirmReset(false);
            await resetProgress();
            setLocalName('');
            notify({ kind: 'info', title: 'Progreso borrado', body: 'Empiezas de nuevo desde cero.' });
          }}
        />
      )}
    </div>
  );
}
