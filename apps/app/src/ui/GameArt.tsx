import { Image, Platform, View, type ImageSourcePropType, type ImageStyle } from 'react-native';

/**
 * Le icone dei giochi in pixel art (3/12/2026, disegnate da Luca): ritagliate dal suo foglio 7×4 senza il nome, angoli
 * riempiti col colore del fondo e ingrandite a 576×576 senza sfumare, così i pixel restano netti. Il solitario non è nel
 * foglio e tiene la vecchia icona in stile Inchiostro.
 */
const ART: Record<string, ImageSourcePropType> = {
  scopa: require('../../assets/games/scopa.png'),
  mrwhite: require('../../assets/games/mrwhite.png'),
  coriandoli: require('../../assets/games/coriandoli.png'),
  battaglia: require('../../assets/games/battaglia.png'),
  uno: require('../../assets/games/uno.png'),
  frutta: require('../../assets/games/frutta.png'),
  freccette: require('../../assets/games/freccette.png'),
  scacchi: require('../../assets/games/scacchi.png'),
  memory: require('../../assets/games/memory.png'),
  briscola: require('../../assets/games/briscola.png'),
  yahtzee: require('../../assets/games/yahtzee.png'),
  serpentina: require('../../assets/games/serpentina.png'),
  mosaico: require('../../assets/games/mosaico.png'),
  lupus: require('../../assets/games/lupus.png'),
  sudoku: require('../../assets/games/sudoku.png'),
  burraco: require('../../assets/games/burraco.png'),
  colorwars: require('../../assets/games/colorwars.png'),
  razzo: require('../../assets/games/razzo.png'),
  dama: require('../../assets/games/dama.png'),
  ballo: require('../../assets/games/ballo.png'),
  raddoppia: require('../../assets/games/raddoppia.png'),
  setteemezzo: require('../../assets/games/setteemezzo.png'),
  biliardo: require('../../assets/games/biliardo.png'),
  puntielinee: require('../../assets/games/puntielinee.png'),
  scala40: require('../../assets/games/scala40.png'),
  tris: require('../../assets/games/tris.png'),
  tresette: require('../../assets/games/tresette.png'),
  machiavelli: require('../../assets/games/machiavelli.png'),
  solitario: require('../../assets/games/solitario.jpg'),
};

/** Sul web il browser sfuma le immagini ridimensionate: qui i pixel restano quadrati. */
export const PIXEL = (Platform.OS === 'web' ? { imageRendering: 'pixelated' } : {}) as ImageStyle;

/** L'icona di un gioco: quadrata, angoli arrotondati come un'app, senza contorno. */
export function GameArt({ id, size }: { id: string; size: number }) {
  const src = ART[id];
  const r = Math.round(size * 0.24);
  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{ width: size, height: size, borderRadius: r, overflow: 'hidden', backgroundColor: '#2B2E36' }}>
      {src ? <Image source={src} style={[{ width: size, height: size }, id === 'solitario' ? null : PIXEL]} resizeMode="cover" /> : null}
    </View>
  );
}
