/**
 * Reparte fotos (en orden) en filas parejas para una galería justificada.
 * Devuelve los índices después de los cuales hay que cortar la fila.
 *
 * Usa "partición lineal": elige la cantidad de filas según el ancho y la altura
 * de fila deseada, y después corta la secuencia para que todas las filas tengan
 * un ancho total parecido. Así no quedan huecos ni una foto sola gigante al final.
 */
export function rowBreaks(ratios: number[], containerWidth: number, rowHeight: number): Set<number> {
  const n = ratios.length;
  if (n === 0) return new Set();
  const total = ratios.reduce((a, b) => a + b, 0);
  const k = Math.min(n, Math.max(1, Math.round((total * rowHeight) / containerWidth)));
  if (k === 1) return new Set();

  const ideal = total / k;
  const prefix = [0];
  for (const r of ratios) prefix.push(prefix[prefix.length - 1] + r);
  const cost = (i: number, j: number) => (prefix[j] - prefix[i] - ideal) ** 2;

  // dp[j][m]: costo mínimo de repartir las primeras j fotos en m filas.
  const dp = Array.from({ length: n + 1 }, () => new Array<number>(k + 1).fill(Infinity));
  const cut = Array.from({ length: n + 1 }, () => new Array<number>(k + 1).fill(0));
  dp[0][0] = 0;
  for (let m = 1; m <= k; m++) {
    for (let j = m; j <= n; j++) {
      for (let i = m - 1; i < j; i++) {
        const c = dp[i][m - 1] + cost(i, j);
        if (c < dp[j][m]) {
          dp[j][m] = c;
          cut[j][m] = i;
        }
      }
    }
  }

  const breaks = new Set<number>();
  let j = n;
  for (let m = k; m > 1; m--) {
    j = cut[j][m];
    breaks.add(j - 1); // cortar después de la foto j-1
  }
  return breaks;
}
