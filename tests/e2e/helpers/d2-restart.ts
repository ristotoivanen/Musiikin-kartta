import { expect, test, type Locator, type Page } from '@playwright/test';

type Start = { kind: 'soitto'; ms: number; offset: number; when: number; contextTime: number };

export async function restartAndMeasure(page: Page, play: Locator, saved: number, maxLatencyMs: number) {
  // Selaimen oma kello mittaa painalluksesta ajastettuun alkuun. Playwrightin lukemisviive
  // ei siirrä aloituskohtaa eikä kasvata käynnistymisviivettä.
  await play.evaluate(button => {
    const w = window as Window & { d2RestartClick?: number };
    delete w.d2RestartClick;
    button.addEventListener('click', () => { w.d2RestartClick = performance.now(); }, { once: true, capture: true });
  });
  await play.click();
  await expect(play).toHaveText(/Tauko/, { timeout: 30000 });

  const measurement = () => page.evaluate(() => {
    const w = window as Window & { d2RestartClick?: number; __kappaleD1?: {
      context: AudioContext; player: { events: (Start | { kind: string; ms: number })[]; position(): number };
    } };
    if (w.d2RestartClick === undefined || !w.__kappaleD1) return null;
    const clickedAt = w.d2RestartClick;
    const { context, player } = w.__kappaleD1;
    const start = player.events.find((event): event is Start => event.kind === 'soitto' && event.ms >= Math.floor(clickedAt));
    if (!start || context.currentTime < start.when) return null;
    return {
      offset: start.offset,
      position: player.position(),
      elapsedAudioSeconds: context.currentTime - start.when,
      latencyMs: start.ms - clickedAt + (start.when - start.contextTime) * 1000,
    };
  });
  await expect.poll(measurement, { message: 'D2 restart must schedule playback and reach the scheduled time' }).not.toBeNull();
  const result = (await measurement())!;
  await test.info().attach('D2 restart', { body: JSON.stringify({ saved, ...result }), contentType: 'application/json' });
  expect(Math.abs(result.offset - saved), 'D2 restart must start at the saved offset').toBeLessThan(0.001);
  expect(result.latencyMs, 'D2 restart must schedule timely playback after the click').toBeLessThan(maxLatencyMs);
}
