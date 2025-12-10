import { Link } from 'react-router-dom';
import { Button, ControlPanel } from '../../../components';
import styles from './not-found.module.css';

export const NotFound = () => {
	return (<>
			<ControlPanel>

			<Button><Link to={`/task`}>✚</Link></Button>
			</ControlPanel>
		<div className={styles.notFound}><h1>Страница не найдена 404</h1></div>
	</>);
};
