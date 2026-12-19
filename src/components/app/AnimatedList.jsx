import { useState } from 'react'
import { cn } from '@/lib/utils'

const has = (list, id) => list.some((entry) => entry.id === id)

// Puts items that are animating out back where they were.
function withLeaving(items, leaving) {
  const entries = items.map((item) => ({ item, isLeaving: false }))
  leaving.forEach(({ item, index }) => entries.splice(index, 0, { item, isLeaving: true }))
  return entries
}

// Animates items in and out as `items` changes. The data changes at once; a removed item is only
// kept on screen, inert, until its animation ends. Items present on first render don't animate.
export default function AnimatedList({
  as: List = 'div',
  itemAs: Item = 'div',
  items,
  empty,
  className,
  enterClassName,
  leaveClassName,
  renderItem,
}) {
  const [state, setState] = useState({ items, leaving: [], entering: [] })

  if (state.items !== items) {
    const shown = withLeaving(state.items, state.leaving)
    const added = items.filter((item) => !has(state.items, item.id)).map((item) => item.id)
    setState({
      items,
      leaving: shown.flatMap(({ item }, index) =>
        has(items, item.id) ? [] : [{ id: item.id, item, index }]
      ),
      entering: [...state.entering.filter((id) => has(items, id)), ...added],
    })
  }

  const settle = (id) =>
    setState((current) => ({
      ...current,
      leaving: current.leaving.filter((entry) => entry.id !== id),
      entering: current.entering.filter((entry) => entry !== id),
    }))

  const entries = withLeaving(state.items, state.leaving)
  if (entries.length === 0) return empty

  return (
    <List className={className}>
      {entries.map(({ item, isLeaving }) => {
        const isEntering = !isLeaving && state.entering.includes(item.id)
        return (
          <Item
            key={item.id}
            inert={isLeaving}
            aria-hidden={isLeaving || undefined}
            onAnimationEnd={({ target, currentTarget }) => {
              // An enter animation on the content, like a highlight, outlasts the expanding row.
              const last = isEntering && enterClassName ? currentTarget.firstChild : currentTarget
              if (target === last) settle(item.id)
            }}
            className={cn(
              'grid',
              isEntering && 'animate-expand *:min-h-0 *:overflow-hidden',
              isLeaving && 'animate-collapse *:min-h-0 *:overflow-hidden'
            )}
          >
            <div className={cn(isEntering && enterClassName, isLeaving && leaveClassName?.(item))}>
              {renderItem(item)}
            </div>
          </Item>
        )
      })}
    </List>
  )
}
