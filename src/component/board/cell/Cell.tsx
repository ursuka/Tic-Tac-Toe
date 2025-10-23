import { type FC } from 'react'
import style from './Cell.module.scss'
import { RxCross1 } from "react-icons/rx";
import { RxCircle } from "react-icons/rx";

interface CellProps {
  onClick: () => void
  cell: number
}

const Cell: FC<CellProps> = ({ onClick, cell }) => {


  return (
    <div className={style.cell} onClick={onClick}>
      {cell > 0 ?
        <RxCross1 className={`${style.icon} ${style.cross}`} /> 
        : cell < 0 ?
        <RxCircle className={`${style.icon} ${style.circle}`} />
        : null
      }
    </div>
  )
}

export default Cell