export const initialState = {};

export function appReducer = (state = initialState, action) => {
	const { type, payload } = action;
	switch (type) {
		case "SET_USER_DATA":
			return payload;
		case "SET_USER_AGE":
			return {
				...state,
				age: payload,
			};
		default:
			return state;
	}
	return state;
};
