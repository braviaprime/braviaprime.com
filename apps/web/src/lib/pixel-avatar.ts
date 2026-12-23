import { avatarSeedCount, visitorColors, visitorSprites } from '@detent/api/schema/avatar'

export { visitorColors, visitorSprites } from '@detent/api/schema/avatar'

export const authorPath =
  'M3 2h6v1H3zM3 3h2v1H3zM8 3h2v1H8zM3 4h2v1H3zM8 4h2v1H8zM3 5h2v1H3zM8 5h2v1H8zM3 6h6v1H3zM3 7h2v1H3zM9 7h2v1H9zM3 8h2v1H3zM9 8h2v1H9zM3 9h2v1H3zM9 9h2v1H9zM3 10h2v1H3zM9 10h2v1H9zM3 11h7v1H3z'

export function defaultAvatarSeed(id: string) {
  let seed = 0

  for (const char of id) {
    seed = (seed * 31 + (char.codePointAt(0) ?? 0)) % avatarSeedCount
  }

  return seed
}

export function avatarColor(seed: number) {
  return (((seed % visitorSprites.length) % 8) + Math.floor(seed / visitorSprites.length)) % visitorColors.length
}

export function avatarSeed(sprite: number, color: number) {
  const band = (color - (sprite % 8) + visitorColors.length) % visitorColors.length

  return sprite + visitorSprites.length * band
}

export function visitorPath(index: number) {
  return visitorSprites[index]
    ?.map((bits, y) => Array.from({ length: 11 }, (_, x) => (bits & (1024 >> x) ? `M${x} ${y}h1v1h-1z` : '')).join(''))
    .join('')
}
