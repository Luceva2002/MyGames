import { Image } from 'react-native';
import { PIXEL } from './GameArt';

/**
 * L'illustrazione della copertina (3/12/2026, disegnata da Luca in pixel art): i mostrini che giocano a carte sotto la
 * lampada, con Dado sotto il tavolo che passa un asso. Immagine 3:2, il fondo è portato al colore esatto della copertina.
 */
export const HERO_RATIO = 1536 / 1024;

export function MostriniHero({ width, height }: { width: number; height: number }) {
  return (
    <Image
      source={require('../../assets/copertina.png')}
      accessibilityLabel="I mostrini giocano a poker attorno al tavolo verde"
      style={[{ width, height }, PIXEL]}
      resizeMode="contain"
    />
  );
}
