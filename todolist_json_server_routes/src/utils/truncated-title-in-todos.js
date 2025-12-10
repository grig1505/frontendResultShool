export const truncatedTitleInTodos = (str) => {
	if (str.length > 150) {
		return str.slice(0, 100) + "...";
	}
	return str;
};
