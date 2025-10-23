import { useMemo, useState, type ChangeEvent, type FC } from 'react'
import Button from './button/Button'
import { useGameStoreContext } from '../../context/store';
import style from './GroupBtn.module.scss'
import Select from './selector/Select';

type Size = 3 | 4 | 5 | 6;

const GroupBtn: FC = () => {
    const { reset, changeSize, changeWinLength, size } = useGameStoreContext();
    const [defaultValue, setDefaultValue] = useState<Size>(3);

    const handleClickReset = () => {
        reset()
    }

    const handleClickSize = (num: Size) => {
        reset();
        changeSize(num)
        changeWinLength(num)
        setDefaultValue(num);
    }

    const sizes: Size[] = [3, 4, 5, 6];

    const options = useMemo(() => {
        return Array.from({ length: size - 2 }, (_, i) => {
            const winLength = i + 3;
            return { label: `${winLength} in a row`, winLength };
        });
    }, [size]);

    const handleSelect = (event: ChangeEvent<HTMLSelectElement>) => {
        const number = Number(event.target.value) as Size;
        reset()
        changeWinLength(number)
        setDefaultValue(number)
    }

    return (
        <div className={style.groupBtn}>
            <Button text='Reset' onClick={handleClickReset} />
            {sizes.map((size) => (
                <Button key={size} text={`${size} x ${size}`} onClick={() => handleClickSize(size as Size)} />
            ))}
            <Select options={options} onChange={handleSelect} defaultValue={defaultValue} />
        </div>
    )
}

export default GroupBtn