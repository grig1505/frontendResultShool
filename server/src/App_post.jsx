import { useEffect, useState } from "react";
import "./App.css";


function App_post() {
	//GET запрос
	const [products, setProducts] = useState([]);
	const [isLoading, setIsLoading] = useState(false);
	const [refreshProducts, setRefreshProducts] = useState(false); // обновление товаров в корзине
	const [isCreating, setIsCreating] = useState(false); //товар добавился, кнопка блокируется

	const refreshProductsHandler = () => {

		setRefreshProducts(!refreshProducts);
	};


	useEffect(() => {
		setIsLoading(true);
		 fetch('http://localhost:3005/products')
		.then((data) => data.json())
			.then((data) => {
				setProducts(data);
			}).finally(() => {
				setIsLoading(false);
			});

	}, [refreshProducts]);

	const reqAddCleaner = () => {
		setIsCreating(true);
		fetch('http://localhost:3005/products', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json;charset=utf-8'
			},
			body: JSON.stringify({
				name: 'Пылесос',
				price: 10000
			})
		})//.then(() => {
			//fetch('http://localhost:3005/products')
				.then((data) => data.json())
				.then((data) => {
					//	setProducts(data);
					console.log('Продукт добавлен в data', data);
					refreshProductsHandler();
				}).finally(() => {
				    setIsCreating(false);// разблокировка кнопки
					setIsLoading(false);
				});
		//});
	 };
	return (
		<>
			<div>
				{isLoading ? <div className="loader"></div> : products.map(({id, name, price}) => (
						<div key={id}>
						<p>{name} - {price} руб.</p>

					</div>
				))}
					<div><button disabled={isCreating} onClick={reqAddCleaner}>Добавить пылесос</button></div>
			</div>

		</>
	);
}

export default App_post;
