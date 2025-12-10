import { appReducer} from './reducer';
const createStore = (reducer) => {
	let state;
	return {
		dispatch: (action) => {
			try {
				state = reducer(state, action);
			} catch (e) {
				console.log(e);
			}
		},
		getState: () => state,
	     }
};

const store = createStore(appReducer);
export default store;
