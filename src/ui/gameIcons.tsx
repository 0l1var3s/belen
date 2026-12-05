import type { GameId } from '../domain/progress';
import { IconCompass, IconPodium, IconQuestion, IconQuiz, IconQuote, IconTimeline } from './icons';

export function GameIcon({ id, size = 24 }: { id: GameId; size?: number }) {
  switch (id) {
    case 'quien-soy':
      return <IconQuestion size={size} />;
    case 'trivia':
      return <IconQuiz size={size} />;
    case 'ordena':
      return <IconTimeline size={size} />;
    case 'cita':
      return <IconQuote size={size} />;
    case 'mision-belen':
      return <IconCompass size={size} />;
    case 'quien-conoce':
      return <IconPodium size={size} />;
  }
}
