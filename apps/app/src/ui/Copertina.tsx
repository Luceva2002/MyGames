import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { HERO_RATIO, MostriniHero } from './MostriniHero';
import { CharacterAvatar } from './avatars';
import { T } from './kit';
import { QrCode } from './QrCode';
import { SOFT, shellColors as colors, shellFont as font } from './theme';

/**
 * La copertina di PC e TV: i mostrini attorno al tavolo e, in basso a sinistra, il riquadro con cui si entra (QR e
 * codice) e il conto di chi è al tavolo. Sul telefono non c'è.
 */
export function Copertina({ width, height, top, action, code, url, count, avatars, notice }: {
  width: number;
  height: number;
  /** Quello che sta in alto a sinistra: nome dell'app, frase, bottoni. */
  top: ReactNode;
  /** Un bottone nell'angolo in alto a destra, sopra l'illustrazione. */
  action?: ReactNode;
  code?: string;
  url?: string | null;
  count?: number;
  avatars?: string[];
  /** Al posto del QR quando la stanza non è ancora pronta. */
  notice?: string;
}) {
  // La scena del poker è intera (mai ritagliata) e occupa tutta l'altezza del riquadro: la lampada pende dal bordo in
  // alto e le sedie finiscono sul bordo in basso, come nel disegno di Luca. Prende fino al 60% della larghezza; se lo
  // schermo è più stretto, è il riquadro ad abbassarsi per seguirla, così non resta mai sospesa a metà.
  const masksWidth = Math.round(Math.min(width * 0.6, (height - 2) * HERO_RATIO));
  const coverHeight = Math.min(height, Math.round(masksWidth / HERO_RATIO) + 2);
  const inside = coverHeight - 2;
  // Il QR lascia posto a quello che sta sopra e ai margini del riquadro.
  const qr = Math.round(Math.min(coverHeight * 0.5, coverHeight - 170));
  // Silkscreen è largo: il codice resta più piccolo, così le quattro lettere entrano sempre intere.
  const codeSize = Math.round(Math.max(30, Math.min(coverHeight * 0.11, 56)));
  return (
    <View style={[styles.cover, { height: coverHeight }]}>
      <View style={{ position: 'absolute', right: 0, top: 0, width: masksWidth, height: inside, overflow: 'hidden' }}>
        <MostriniHero width={masksWidth} height={inside} />
      </View>
      <View style={{ flex: 1, padding: 16, marginRight: masksWidth, justifyContent: 'space-between', gap: 8 }}>
        {top}
        {code ? (
          <View style={styles.pill}>
            {url ? <QrCode value={url} size={qr} /> : null}
            <View style={{ gap: 6, flex: 1, minWidth: 0 }}>
              <T size={16} weight="800" color="#D5DAD6">
                Inquadra o scrivi il codice
              </T>
              <Text accessibilityLabel={`Codice stanza ${code.split('').join(' ')}`} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.5} style={[styles.code, { fontSize: codeSize, lineHeight: Math.round(codeSize * 1.1) }]}>
                {code}
              </Text>
              <T size={20} weight="900" color="#FFFFFF" lines={1}>
                {count ?? 0} al tavolo
              </T>
              <View style={{ flexDirection: 'row' }}>
                {(avatars ?? []).slice(0, 6).map((id, i) => (
                  <View key={`${id}${i}`} style={{ marginLeft: i ? -10 : 0 }}>
                    <CharacterAvatar id={id} size={44} />
                  </View>
                ))}
              </View>
            </View>
          </View>
        ) : notice ? (
          <View style={styles.pill}>
            <T size={15} color="#D5DAD6">
              {notice}
            </T>
          </View>
        ) : null}
      </View>
      {action ? <View style={{ position: 'absolute', top: 16, right: 16 }}>{action}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  cover: { borderRadius: 30, borderWidth: 1, borderColor: colors.line, overflow: 'hidden', backgroundColor: colors.cover, boxShadow: SOFT, marginBottom: 7 },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 18, alignSelf: 'stretch', padding: 14, paddingRight: 18, borderRadius: 24, backgroundColor: colors.line },
  code: { color: colors.accent, fontFamily: font.display, letterSpacing: 2 },
});
