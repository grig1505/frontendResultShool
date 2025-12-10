
import { useState, createElement } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
/**
Декларативный стиль наблюдается в использовании useState. Например, вызов useState(0) явно показывает,
что состояние компонента должно хранить значение 0.

Императивный стиль можно увидеть в функции для изменения состояния setCount.
Здесь мы явно указываем,
что нужно сделать с состоянием при нажатии на кнопку.
*/
function App() {
	const [count, setCount] = useState(0);
	const currentYear = new Date().getFullYear();
	return createElement(
		"div",
		null,
		createElement(
			"div",
			null,
			createElement(
				"a",
				{ href: "https://vite.dev", target: "_blank" },
				createElement("img", {
					src: viteLogo,
					className: "logo",
					alt: "Vite logo",
				}),
			),
			createElement(
				"a",
				{ href: "https://react.dev", target: "_blank" },
				createElement("img", {
					src: reactLogo,
					className: "logo react",
					alt: "React logo",
				}),
				" ss",
			),
		),
		createElement("h1", null, "Vite + React"),
		createElement(
			"div",
			{ className: "card" },
			createElement(
				"button",
				{ onClick: () => setCount((count) => count + 1) },
				`count is ${count}`,
			),
			createElement(
				"p",
				null,
				"Edit ",
				createElement("code", null, "src/App.jsx"),
				" and save to test HMR",
			),
		),
		createElement(
			"p",
			{ className: "read-the-docs" },
			"Click on the Vite and React logos to learn more",
		),
		createElement("p", null, currentYear),
	);
}

export default App;
