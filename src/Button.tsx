type Props = {
  title: string
  onClick: () => void
  disabled?: boolean
  className?: string
}

export const Button = ({ title, onClick, disabled, className }: Props) => {
  return <button 
                disabled = {disabled}
                onClick={onClick} 
                className={className}>
                {title}
                </button>
}