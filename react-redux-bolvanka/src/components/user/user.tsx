import { useSelector } from "react-redux";
import { selectAge, selectName } from '../../selectors';
export const User = () => {
    const name = useSelector(selectName);
    const age = useSelector(selectAge);

    return (
        <div>
            <div>Пользователь:</div>
            <div>Имя: {name}</div>
            <div>Возвраст: {age}</div>
        </div>
    );
};