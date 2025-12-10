import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ControlPanel, Button } from "./../../../components";
import { Search, Sorting } from "./components";
import { readTodos, updateTodo} from "./../../../api";
import { setTodoInTodos, truncatedTitleInTodos } from "./../../../utils";
import styles from "./main-page.module.css";

export const MainPage = () => {
		const [todos, setTodos] = useState([]);
	const [searchPhrase, setSearchPhrase] = useState("");
	const [isAlphabetSorting, setIsAlphabetSorting] = useState(false);

	const onTodoCompletedChange = (id, newCompleted) => {
		updateTodo({ id, completed: newCompleted }).then(() => {
			setTodos(setTodoInTodos(todos, { id, completed: newCompleted }));
		});
	};

	useEffect(() => {
		readTodos(searchPhrase, isAlphabetSorting).then((loadedTodos) =>
			setTodos(loadedTodos),
		);
	}, [searchPhrase, isAlphabetSorting]);
	return (<>
		   <ControlPanel>
			<Search onSearch={setSearchPhrase} />
			<Sorting onSorting={setIsAlphabetSorting} />
			<Button><Link to={`/task`}>✚</Link></Button>
			</ControlPanel>

			<div>
			{todos.map(({ id, title, completed}) => (
					<div className={styles.todo} key={id}>
						<input
									className={styles.checkbox}
									type="checkbox"
									checked={completed}
									onChange={({ target }) => onTodoCompletedChange(id, target.checked)}
								/>
		        			<div className={styles.title}>
								<Link to={`/task/${id}`}> {truncatedTitleInTodos(title)}</Link>
							</div>
					</div>

				))}
			</div>
	</>);
};
