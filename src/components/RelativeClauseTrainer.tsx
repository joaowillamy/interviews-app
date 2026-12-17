import { useState } from 'react'
import { rcGroups, rcGroupItems, type RCGroupId } from '../data/relativeClauses'
import { RelativeClauseCard } from './RelativeClauseCard'

export function RelativeClauseTrainer() {
  const [activeGroup, setActiveGroup] = useState<RCGroupId>('who')
  const group = rcGroups.find((g) => g.id === activeGroup)!
  const items = rcGroupItems[activeGroup]

  return (
    <div className="pt-trainer">
      {/* Group tabs */}
      <div className="pt-tabs">
        {rcGroups.map((g) => (
          <button
            key={g.id}
            className={`pt-tab ${g.id === activeGroup ? 'pt-tab-active' : ''}`}
            style={g.id === activeGroup ? { borderBottomColor: g.color, color: g.color } : {}}
            onClick={() => setActiveGroup(g.id)}
          >
            {g.label}
          </button>
        ))}
      </div>

      {/* Rule panel */}
      <div className="pt-rule" style={{ borderLeftColor: group.color }}>
        <strong>{group.description}</strong>
        <p>{group.rule}</p>
      </div>

      {/* Cards */}
      <div className="pt-list">
        {items.map((item, i) => (
          <RelativeClauseCard key={item.id} item={item} n={i + 1} />
        ))}
      </div>
    </div>
  )
}
