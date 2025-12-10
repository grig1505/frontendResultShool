import { Button } from '../button/button';
import styles from './todo.module.css';
import { Link } from "react-router-dom";
import { truncatedTitleInTodos } from '../../utils';

export const Todo = ({
	id,
	title,
	completed,
	isEditing,
	onEdit,
	onTitleChange,
	onCompletedChange,
	onSave,
	onRemove,
}) => {
	return (
		<div className={styles.todo}>
			<input
				className={styles.checkbox}
				type="checkbox"
				checked={completed}
				onChange={({ target }) => onCompletedChange(target.checked)}
			/>
			<div className={styles.title}>
				<Link to={`task/${id}`}> {truncatedTitleInTodos(title)}</Link>
			</div>
			<div>

			</div>
		</div>
	);
};
