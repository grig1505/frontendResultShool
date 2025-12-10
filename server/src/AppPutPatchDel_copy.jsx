import { useEffect, useState } from "react";
import "./App.css";


function AppPutPatchDel() {
	//GET запрос
	const [products, setProducts] = useState([]);
	const [isLoading, setIsLoading] = useState(false);
	const [refreshProducts, setRefreshProducts] = useState(false); // обновление товаров в корзине

	const [isUpdating, setIsUpdating] = useState(false); //товар обновился, кнопка блокируется
	const [isDeleting, setIsDeleting] = useState(false); //товар обновился, кнопка блокируется

	const refreshProductsHandler = () => {
		setRefreshProducts(!refreshProducts);
	};

	//считывание данных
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
	const reqUpdateSmatphone = () => {
		setIsUpdating(true);
		fetch('http://localhost:3005/products/002', {
			method: 'PUT', //patch менее предстказуемая операция чем PUT
			headers: {
				'Content-Type': 'application/json;charset=utf-8'
			},
			body: JSON.stringify({
				name: 'Смартфон',
				price: 17900
			})
		}).then((data) => data.json())
			.then((data) => {
				//	setProducts(data);
				console.log('Смартфон обновлен в data', data);
				refreshProductsHandler();
			}).finally(() => {
				setIsUpdating(false);// разблокировка кнопки
				setIsLoading(false);
			});
	    };

	const reqDelFen = () => {
		setIsDeleting(true);
		fetch('http://localhost:3005/products/003', {
			method: 'DELETE',
		}).then((data) => data.json())
			.then((data) => {
				//	setProducts(data);
				console.log('Фен удален в data', data);
				refreshProductsHandler();
			}).finally(() => {
				setIsDeleting(false);// разблокировка кнопки
				setIsLoading(false);
			});
	};

	return (
		<>
			<div>
				{isLoading ? <div className="loader"></div> : products.map(({id, name, price}) => (
					<div key={id}>
						<p>{name} - {price} руб.</p>
					</div>
				))}
				<div>
					<button disabled={isCreating} onClick={reqAddCleaner}>Добавить пылесос</button>
					<button disabled={isUpdating} onClick={reqUpdateSmatphone}>Обновить смартфон</button>
					<button disabled={isDeleting} onClick={reqDelFen}>Удалить фен</button>
				</div>
			</div>3
		</>
	);
}

export default AppPutPatchDel;
