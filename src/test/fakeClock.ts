import type { Clock } from '../table/room'

/** A clock whose time only moves when told, running timers in order. */
export function fakeClock() {
  let now = 1_000
  let seq = 0
  const timers: { at: number; id: number; fn: () => void }[] = []
  const clock: Clock = {
    now: () => now,
    after(ms, fn) {
      const t = { at: now + ms, id: seq++, fn }
      timers.push(t)
      return () => {
        const i = timers.indexOf(t)
        if (i !== -1) timers.splice(i, 1)
      }
    },
  }
  const tick = (ms: number) => {
    const until = now + ms
    for (;;) {
      timers.sort((a, b) => a.at - b.at || a.id - b.id)
      const t = timers[0]
      if (!t || t.at > until) break
      timers.shift()
      now = t.at
      t.fn()
    }
    now = until
  }
  return { clock, tick, pending: () => timers.length }
}
