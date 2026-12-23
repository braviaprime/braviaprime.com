// Lagos observes UTC+1 year-round. Shift before truncating to avoid server timezone drift.
export function dashboardRange(span: number | 'week', now = Date.now()) {
  const date = new Date(now + 1 * 3_600_000)
  const end = date.toISOString().slice(0, 10)
  const offset = span === 'week' ? (date.getUTCDay() + 6) % 7 : span - 1

  date.setUTCDate(date.getUTCDate() - offset)

  return { start: date.toISOString().slice(0, 10), end }
}
