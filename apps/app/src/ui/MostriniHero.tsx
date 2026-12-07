import { Image } from 'react-native';
import { PIXEL } from './GameArt';

/**
 * L'illustrazione della copertina (7/12/2026, disegnata da Luca in pixel art): il minotauro, la volpe, il polpo e
 * l'incappucciato che giocano a carte sotto la lampada. Il fondo è portato al colore esatto della copertina.
 */
export const HERO_RATIO = 803 / 469;

export function MostriniHero({ width, height }: { width: number; height: number }) {
  return (
    <Image
      source={require('../../assets/copertina.png')}
      accessibilityLabel="Quattro mostri giocano a carte attorno al tavolo verde"
      style={[{ width, height }, PIXEL]}
      resizeMode="contain"
    />
  );
}
