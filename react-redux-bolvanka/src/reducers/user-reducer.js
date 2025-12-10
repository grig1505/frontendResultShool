export const initialUserState = {
        name: 'Vasiliy',
        age: 25
};

export const userReducer = (state = initialUserState, action) => {
    //const userData = request();
    
    switch (action.type) {
      case 'INCREASE_AGE': {
        return {
          ...state,
          age: state.age + action.payload,
        };
      }
      case 'RESET_AGE': {
        return {
          ...state,
          age: initialUserState.age,
        };
      }
      case 'CHANGE_USER': {
        return {
          ...state,
          ...action.payload,
        };
      }

      default:
        return state;
    };
 };