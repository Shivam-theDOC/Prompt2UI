interface ActionButtonsProps {
    actions: any[]
    onAction: (action: any) => void
}

export const ActionButtons = ({ actions, onAction }: ActionButtonsProps) => {
  if (!actions) return null

  return (
    <div>
      {actions.map((action, i) => (
        <button
          key={i}
          onClick={() => onAction(action)}
        >
          {action.label}
        </button>
      ))}
    </div>
  )
}