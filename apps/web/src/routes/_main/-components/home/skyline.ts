// A pixel portrait of Ilorin: low-rise blocks, the domed mosque and its four minarets,
// Sobi Hill on the right and the Asa River below. The sun or moon follows Lagos time.
export function drawCity(c: CanvasRenderingContext2D) {
  let seed = 83

  function rand() {
    seed = (seed * 16_807) % 2_147_483_647
    return seed / 2_147_483_647
  }

  // Nigeria observes UTC+1 all year.
  const hour = (new Date().getUTCHours() + 1) % 24
  const night = hour < 6 || hour >= 18
  const style = getComputedStyle(document.documentElement)
  const ink = style.getPropertyValue('--ink').trim()
  const signal = style.getPropertyValue('--signal').trim() || '#18ad8f'

  // Draw the orb on its own layer, then cut every rooftop out of it so the
  // sun or moon always sits behind the skyline.
  const canvas = document.createElement('canvas')
  canvas.width = 920
  canvas.height = 410
  const sky = canvas.getContext('2d')
  if (!sky) return

  const pos = night ? ((hour + 6) % 24) / 12 : (hour - 6) / 12
  const orbX = 120 + 660 * pos
  const orbY = 124 - 73 * Math.sin(pos * Math.PI)
  sky.fillStyle = night ? ink : signal
  sky.beginPath()
  sky.arc(orbX, orbY, 31, 0, Math.PI * 2)
  sky.fill()

  if (night) {
    sky.globalCompositeOperation = 'destination-out'
    sky.beginPath()
    sky.arc(orbX + 13, orbY - 11, 27, 0, Math.PI * 2)
    sky.fill()
    sky.globalCompositeOperation = 'source-over'
  }

  c.save()
  c.clearRect(0, 0, 920, 410)

  // One 4 × 5 pixel on the 6 × 7 grid, also cleared from the sky layer.
  function pixel(x: number, y: number, alpha = 1, lit = false) {
    sky?.clearRect(x - 1, y - 1, 6, 7)
    c.globalAlpha = alpha
    c.fillStyle = lit ? signal : ink
    c.fillRect(x, y, 4, 5)
  }

  // Sobi Hill, a soft rise behind the city.
  for (let x = 600; x < 920; x += 6) {
    const height = 118 * Math.exp(-(((x - 780) / 105) ** 2))
    for (let k = 0; k < height; k += 7) pixel(x, 343 - k, 0.16 + (k / height) * 0.18)
  }

  // Two rows of low-rise blocks.
  for (let layer = 0; layer < 2; layer++) {
    let x = 0
    while (x < 920) {
      const w = 18 + Math.floor(rand() * 30)
      const h = 24 + (Math.sin(x / 71) + 1.6) * rand() * 34 + 30 * layer

      for (let j = 0; j < w - 3; j += 6) {
        for (let k = 0; k < h; k += 7) {
          pixel(x + j, 343 - k, rand() * 0.42 + layer * 0.24, night && rand() > 0.9)
        }
      }

      x += w
    }
  }

  // The mosque: a large dome on a drum, flanked by four minarets.
  const domeX = 330
  const drumTop = 270
  for (let x = domeX - 66; x <= domeX + 66; x += 6) {
    for (let y = drumTop; y < 343; y += 7) pixel(x, y, 0.92)
  }
  for (let x = domeX - 60; x <= domeX + 60; x += 6) {
    const rise = Math.sqrt(Math.max(0, 60 ** 2 - (x - domeX) ** 2)) * 1.05
    for (let y = drumTop - rise; y < drumTop; y += 7) pixel(x, Math.round(y), 1)
  }
  for (let y = drumTop - 92; y < drumTop - 62; y += 7) pixel(domeX - 2, y, 1, !night)

  for (const [x, top] of [
    [domeX - 118, 150],
    [domeX - 88, 178],
    [domeX + 88, 178],
    [domeX + 118, 150],
  ] as const) {
    for (let y = top; y < 343; y += 7) {
      pixel(x - 3, y, 1)
      pixel(x + 3, y, 1)
    }
    pixel(x, top - 14, 1)
    pixel(x, top - 7, 1)
    // A ring of lights where the balcony meets the shaft.
    pixel(x - 6, top + 21, 1, night)
    pixel(x + 6, top + 21, 1, night)
  }

  c.globalAlpha = 1
  c.globalCompositeOperation = 'destination-over'
  c.drawImage(canvas, 0, 0)
  c.globalCompositeOperation = 'source-over'

  // The Asa River catches the skyline in short strokes.
  for (let i = 0; i < 400; i++) {
    c.globalAlpha = rand() * 0.4
    c.fillStyle = i % 23 === 0 && night ? signal : ink
    c.fillRect(rand() * 920, 356 + rand() * 54, rand() * 29, 2)
  }

  c.restore()
}
