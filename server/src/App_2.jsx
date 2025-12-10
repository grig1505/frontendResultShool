import { useEffect, useState } from "react";
import "./App.css";


function App_2() {
	//замокали данные
	const [products, setProducts] = useState([]);
	const [isLoading, setIsLoading] = useState(false);
	const Products_Mock = [
	{
		"id": "001",
		"name": "Телевизор",
		"price": 39900
	},
	{
		"id": "002",
		"name": "Смартфон",
		"price": 18900
	},
	{
		"id": "003",
		"name": "Фен",
		"price": 1749
	}
];
	useEffect(() => {
		setIsLoading(true);

		new Promise((resolve) => {
			setTimeout(() => {
	        	resolve(() => Products_Mock);
			}, 5000);

		})
		.then((data) => data.json())
			.then((data) => {
				setProducts(data);
			}).finally(() => {
				setIsLoading(false);
			});

	}, []);

	return (
		<>
			<div>
				{isLoading ? <div className="loader"></div> : Products_Mock.map(({id, name, price}) => (
						<div key={id}>
							<p>{name} - {price} руб.</p>
						</div>
					))}
			</div>

		</>
	);
}

export default App_2;
