import { useState } from 'react'
import { thereIsGroups, thereIsGroupItems, type GroupId } from '../data/thereIs'
import { ThereIsCard } from './ThereIsCard'

export function ThereIsTrainer() {
  const [activeGroup, setActiveGroup] = useState<GroupId>('basics')
  const group = thereIsGroups.find((g) => g.id === activeGroup)!
  const items = thereIsGroupItems[activeGroup]

  return (
    <div className="pt-trainer">
      {/* Group tabs */}
      <div className="pt-tabs">
        {thereIsGroups.map((g) => (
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
          <ThereIsCard key={item.id} item={item} n={i + 1} />
        ))}
      </div>
    </div>
  )
}
