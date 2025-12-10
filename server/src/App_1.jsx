import { useEffect, useState } from "react";
import "./App.css";


function App() {
	const [count, setCount] = useState(0);
	const [products, setProducts] = useState([]);

	useEffect(() => {// выполняется только один раз при первом рендере
		fetch("https://mocki.io/v1/d91101f1-61ae-4755-a10a-36569874076d ")
			.then((response) => response.json())
			.then((data) => setProducts(data));
	}, []);

	if (products.length === 0) {
		return <p>Loading...</p>;
	}
	return (
		<>
	{products.map(({id, name, price}) => (
		<div key={id}>
			<p>{name} - {price} руб.</p>
		</div>
	))}
			<div className="card">
				<button onClick={() => setCount((count) => count + 1)}>
					count is {count}
				</button>
			</div>

		</>
	);
}

export default App;
