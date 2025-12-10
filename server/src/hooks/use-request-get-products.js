import { useState, useEffect } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "../firebase";

export const useRequestGetProducts = () => {
	const [products, setProducts] = useState({});
	const [isLoading, setIsLoading] = useState(true);  // Теперь по умолчанию true

	useEffect(() => {
		const productsRef = ref(db, "products");
		setIsLoading(true);  // Устанавливаем состояние загрузки перед запросом

		const unsubscribe = onValue(productsRef, (snapshot) => {
			const data = snapshot.val() || {};
			setProducts(data);
			console.log("products", data);
			setIsLoading(false);  // Устанавливаем состояние загрузки в false после получения данных
		});

		return () => unsubscribe();  // Возвращаем функцию для отписки
	}, []);

	return {
		isLoading,
		products,
		setProducts
	};
};
