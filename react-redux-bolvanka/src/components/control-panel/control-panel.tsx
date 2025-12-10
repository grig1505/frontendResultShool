import { useDispatch } from 'react-redux';
import { RESET_AGE, increaseAge , changeUser } from '../../actions';

export const ControlPanel = () => {
    const dispatch = useDispatch();


    const onAgeIncrease = () => {
        dispatch(increaseAge(3));
    };
    const onAgeReset = () => {
        dispatch(RESET_AGE);
  };
  
  const onUserChange = () => {
    dispatch(changeUser);
  };
    return (
      <div>
        <button onClick={onAgeIncrease}>Увеличить возвраст</button>
        <button onClick={onAgeReset}>Сбросить возвраст</button>
        <button onClick={onUserChange}>Сменить пользователя</button>
      </div>
    );
};