import { useEffect, useState } from "react";
import "./App.css";


function App_get() {
	//GET запрос
	const [products, setProducts] = useState([]);
	const [isLoading, setIsLoading] = useState(false);
	useEffect(() => {
		setIsLoading(true);

		 fetch('http://localhost:3005/products')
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
				{isLoading ? <div className="loader"></div> : products.map(({id, name, price}) => (
						<div key={id}>
							<p>{name} - {price} руб.</p>
						</div>
					))}
			</div>

		</>
	);
}

export default App_get;
