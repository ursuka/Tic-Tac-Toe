import { type FC } from 'react'
import style from './Button.module.scss'

interface ButtonProps {
  text: string,
  onClick: () => void;
}

const Button: FC<ButtonProps> = ({ text, onClick }) => {
  return (
    <div className={style.button} onClick={onClick}>{text}</div>
  )
}

export default Button