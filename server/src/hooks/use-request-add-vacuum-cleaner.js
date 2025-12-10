import { useState } from "react";
import { ref, push } from "firebase/database";
import { db } from "../firebase";

export const useRequestAddVacuumCleaner = () => {
	const [isCreating, setIsCreating] = useState(false);

	const requestAddVacuumCleaner = () => {
		setIsCreating(true);

		const productsRef = ref(db, "products");
		push(productsRef, {
			casNumber:'no cASS',
			formula: '123-222-333-444',
		})
			.then((response) => {
				console.log("response", response);
			})
			.finally(() => setIsCreating(false));
	};

	return { requestAddVacuumCleaner, isCreating };
};
