import { useState } from 'react'
import { pastTenseGroups, type SoundGroup } from '../data/pastTense'
import { PastTenseCard } from './PastTenseCard'

export function PastTenseTrainer() {
  const [activeGroup, setActiveGroup] = useState<SoundGroup>('t')
  const group = pastTenseGroups.find((g) => g.id === activeGroup)!

  return (
    <div className="pt-trainer">
      {/* Group tabs */}
      <div className="pt-tabs">
        {pastTenseGroups.map((g) => (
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
        {group.items.map((item, i) => (
          <PastTenseCard key={item.id} item={item} n={i + 1} />
        ))}
      </div>
    </div>
  )
}
