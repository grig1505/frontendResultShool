import { useState } from "react";
import { ref, set } from "firebase/database";
import { db } from "../firebase";

export const useRequestUpdateSmartphone = () => {
	const [isUpdating, setIsUpdating] = useState(false);

	const requestUpdateSmartphone = () => {
		setIsUpdating(true);

		const refdb = ref(db, "products/2");

		set(refdb, {
			casNumber: "no cASS22",
			formula: '111-222-333-444',
		})

/* 		fetch("http://localhost:3005/products/002", {
			method: "PUT",
			headers: { "Content-Type": "application/json;charset=utf-8" },
			body: JSON.stringify({
				name: "Смартфон",
				price: 17900,
			}),
		}) */
		//	.then((rawResponse) => rawResponse.json())
			.then((response) => {
				console.log("response", response);
			})
			.finally(() => setIsUpdating(false));
	};

	return { requestUpdateSmartphone, isUpdating };
};
