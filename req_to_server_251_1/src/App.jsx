import { useEffect, useState } from "react";
//import { v4 as uuidv4 } from "uuid";
import { Todo } from "./components";
import styles from  "./app.module.css";

function App() {
	const [todos, setTodos] = useState([]);
	useEffect(() => {
		fetch("https://jsonplaceholder.cypress.io/todos")
			.then((response) => response.json())
			.then((json) => setTodos(json));
	}, []);
	return (
		<div className={styles.app}>
			<div>
				{todos.map(({ id, title, completed }) => (
					<Todo key={id} title={title} completed={completed} />
				))}
			</div>
		</div>
	);
}

export default App;
