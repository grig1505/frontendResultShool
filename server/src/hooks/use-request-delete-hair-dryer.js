import { useState } from "react";
import { ref, remove } from "firebase/database";
import { db } from "../firebase";

export const useRequestDeleteHairDryer = () => {
	const [isDeleting, setIsDeleting] = useState(false);

	const requestDeleteHairDryer = () => {
		setIsDeleting(true);

		const refdb = ref(db, "products/2");
		remove(refdb)
			.then(() => {
				console.log("Фен удален");
			})
			.finally(() => setIsDeleting(false));
	};

	return { requestDeleteHairDryer, isDeleting };
};
