import  {useState, useEffect} from "react";
import { Routes, Route, Link, NavLink, Outlet, useParams, useMatch, useNavigate, useRoutes } from "react-router-dom";
import styles from "./app.module.css";
//Роутинг без jsx
const database = {
	productsList: [
		{ id: 1, name: "Product 1" },
		{ id: 2, name: "Product 2" },
		{ id: 3, name: "Product 3" },
	],
	products: {
		1: { id: 1, name: "Product 1", price: 1000, amount: 10 },
		2: { id: 2, name: "Product 2", price: 2000, amount: 20 },
		3: { id: 3, name: "Product 3", price: 3000, amount: 30 },
	},
};

const LOADING_TIMEOUT = 3000;

const fetchProductList = () => database.productsList;
const fetchProduct = (id) => new Promise((resolve) => setTimeout(() => resolve(database.products[id]), 2500));

const MainPage = () => {
	return (<div>
		<h1>Главная</h1>
	</div>);
};
const Catalog = () => {
	return (<div>
		<h1>Каталог</h1>
		<ul>
			{fetchProductList().map(({ id, name }) => (
				<li key={id}>
					<Link to={`product/${id}`}>{name}</Link>
				</li>
			))}
		</ul>
		<Outlet />
	</div>);
};
const ProductNotFound = () => {
	return (<div>
		<h1>Продукт не найден 404</h1>
	</div>);
};
const ProductLoadError = () => {
	return (<div><h1>Ошибка загрузки продукта</h1></div>);
};
const Product = () => {
	const [product, setProduct] = useState(null);
	const params = useParams();
	const navigate = useNavigate();
	//const urlMatch = useMatch('/catalog/:type/:id');
	//console.log(urlMatch.params.type);
/* 	if (urlMatch.params.type === 'service') {
		return (
			<div>
				<h1>Услуга</h1>
			</div>
		);
	}; */
	//const product = fetchProduct(params.id);
	//navigate(-1);
	useEffect(() => {
		let isLoadingTimeout = false;
		let isProductLoaded = false;
		setTimeout(() => {
			isLoadingTimeout = true;

			if (!isProductLoaded) {
				navigate('/product-load-error', { replace: true });
			}

		}, LOADING_TIMEOUT);

		fetchProduct(params.id).then((product) => {
			isProductLoaded = true;

			if (!isLoadingTimeout) {
				if (!product) {
					navigate('/product-not-exist');
					return;
				}
				setProduct(product);
			}

		});

	}, [ params.id, navigate]);

	if (!product) {
		return null;
	}
   const { name, price, amount } = product;

	return (
		<div>
			<h1>Товар - {name}</h1>
			<p>Цена - {price}</p><p>Количество - {amount}</p>
		</div>
	);
};
const Contacts = () => {
	return (<div>
		<h1>Контакты</h1>
	</div>);
};
const NotFound = () => {
	return (<div>
		<h1>Страница не найдена 404</h1>
	</div>);
};
const ExtendedLink = ({ to, children }) => {
	return (

			<NavLink to={to}>
						{({ isActive }) => isActive ? (<b>{children}</b>) : (children )}
			</NavLink>

	);
};
const App2 = () => {
	const routes = useRoutes(
		[
			{
				path: "/",
				element: <MainPage />,
			},
			{
				path: "/catalog",
				element: <Catalog />,
				children: [
					{
						path: "product/:id",
						element: <Product />,
					},
					{
						path: "service/:id",
						element: <Product />,
					},
				],
			},
			{
				path: "/contacts",
				element: <Contacts />,
				errorElement: <NotFound />,
			},
			{
				path: "/product-load-error",
				element: <ProductLoadError />,
			},
			{
				path: "/product-not-exist",
				element: <ProductNotFound />,
			},
			{
				path: "/404",
				element: <NotFound />,
			},
			{
				path: "*",
				element: <NotFound />,
			}
		]
	);
	return (
		<>
			<div className={styles.app}>
				<aside>
				<h1>Меню</h1>
				<ul>
					<li><ExtendedLink to="/">Главная</ExtendedLink></li>
					<li><ExtendedLink to="/catalog">Каталог</ExtendedLink></li>
					<li><ExtendedLink to="/contacts">Контакты</ExtendedLink></li>
				</ul>
				</aside>
			</div>
{/* 			<Routes>
				<Route path="/" element={<MainPage />} />
				<Route path="/catalog" element={<Catalog />}>
					<Route path="product/:id" element={<Product />} />
					<Route path="service/:id" element={<Product />} />
				</Route>
				<Route path="/contacts" element={<Contacts />} />
				<Route path="/product-load-error" element={<ProductLoadError />} />
				<Route path="/product-not-exist" element={<ProductNotFound />} />
				<Route path="/404" element={<NotFound />} />
				<Route path="*" element={<NotFound />} />

			</Routes> */}
			{routes}
		</>
	);
};
export default App2;
