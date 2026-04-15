type RollsAccentProps = {
  label?: string
}

export default function RollsAccent({ label }: RollsAccentProps) {
  return (
    <div className="rolls-accent-wrap" aria-hidden="true">
      <div className="rolls-accent">
        <div className="rolls-accent-butter">
          <span />
        </div>
        <div className="rolls-accent-roll roll-one" />
        <div className="rolls-accent-roll roll-two" />
        <div className="rolls-accent-roll roll-three" />
        <div className="rolls-accent-shadow" />
      </div>
      {label ? <span className="rolls-accent-label">{label}</span> : null}
    </div>
  )
}
