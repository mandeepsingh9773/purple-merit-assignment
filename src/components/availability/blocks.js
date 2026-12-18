import { DAY_END, SLOT } from '@/lib/schedule'

export const FIRST_SLOT = 6 * 60
const DEFAULT_LENGTH = 2 * 60

export const sameBlocks = (a, b) =>
  a.length === b.length &&
  a.every((block, index) => block.start === b[index].start && block.end === b[index].end)

export const addBlock = (blocks, block) => [...blocks, block].sort((a, b) => a.start - b.start)

export const isTaken = (blocks, time) =>
  blocks.some(({ start, end }) => time >= start && time < end)

export const startOptions = () =>
  Array.from({ length: (DAY_END - FIRST_SLOT) / SLOT }, (_, index) => FIRST_SLOT + index * SLOT)

// A block may run up to the next existing one, so blocks can never overlap.
export function endOptions(blocks, start) {
  const limit = Math.min(
    DAY_END,
    ...blocks.filter((block) => block.start > start).map((block) => block.start)
  )
  return Array.from({ length: (limit - start) / SLOT }, (_, index) => start + (index + 1) * SLOT)
}

export function withValidEnd(blocks, { start, end }) {
  const options = endOptions(blocks, start)
  if (options.includes(end)) return { start, end }
  return { start, end: options[Math.min(options.length, DEFAULT_LENGTH / SLOT) - 1] }
}

// Suggests an hour after the last block, or the first free time. Null when the day is full.
export function suggestBlock(blocks) {
  const free = startOptions().filter((time) => !isTaken(blocks, time))
  if (free.length === 0) return null
  const afterLast = blocks.length ? blocks[blocks.length - 1].end + 60 : 10 * 60
  const start = free.includes(afterLast) ? afterLast : free[0]
  return withValidEnd(blocks, { start, end: start + DEFAULT_LENGTH })
}
