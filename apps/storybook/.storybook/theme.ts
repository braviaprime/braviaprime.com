import { create } from 'storybook/theming'

export const detent = create({
  base: 'light',
  brandTitle: 'Bravíaprime UI',
  brandUrl: './',
  brandTarget: '_self',
  brandImage: './brand.svg',
  fontBase: '"Geist Variable", system-ui, sans-serif',
  fontCode: '"Geist Mono Variable", ui-monospace, monospace',
  appBg: '#f6f6f7',
  appContentBg: '#fcfcfc',
  appPreviewBg: '#fcfcfc',
  appBorderColor: '#e2e2e4',
  appBorderRadius: 9,
  barBg: '#fff',
  barTextColor: '#505053',
  barSelectedColor: '#0d5d4d',
  colorPrimary: '#0d5d4d',
  colorSecondary: '#262627',
  textColor: '#131313',
  textInverseColor: '#fcfcfc',
  textMutedColor: '#68686a',
  inputBg: '#fff',
  inputBorder: '#c9c9cc',
  inputTextColor: '#131313',
  inputBorderRadius: 7,
})

export const night = create({
  ...detent,
  base: 'dark',
  brandImage: './brand-dark.svg',
  appBg: '#151516',
  appContentBg: '#101011',
  appPreviewBg: '#101011',
  appBorderColor: '#343436',
  barBg: '#18181a',
  barTextColor: '#bebec0',
  barSelectedColor: '#33e3c0',
  colorPrimary: '#33e3c0',
  colorSecondary: '#f6f6f7',
  textColor: '#f6f6f7',
  textInverseColor: '#101011',
  textMutedColor: '#a3a3a7',
  inputBg: '#18181a',
  inputBorder: '#414145',
  inputTextColor: '#f6f6f7',
})

let colorScheme: MediaQueryList | undefined

export function systemTheme() {
  if (typeof globalThis.matchMedia !== 'function') return

  colorScheme ??= globalThis.matchMedia('(prefers-color-scheme: dark)')

  return colorScheme
}

export function resolveTheme(choice: unknown) {
  return choice === 'dark' || (choice !== 'light' && systemTheme()?.matches) ? 'dark' : 'light'
}
