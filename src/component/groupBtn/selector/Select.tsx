import { type ChangeEvent, type FC } from 'react'
import style from './Select.module.scss'

interface SelectProps {
    options: { label: string, winLength: number }[],
    onChange: (event: ChangeEvent<HTMLSelectElement>) => void,
    defaultValue: number,
}

const Select: FC<SelectProps> = ({ options, onChange, defaultValue }) => {
    return (
        <select onChange={onChange} className={style.select} value={defaultValue}>
            {options.map(item => {
                return <option key={item.winLength} value={item.winLength} className={style.option}>{item.label}</option>
            })}
        </select>
    )
}

export default Select