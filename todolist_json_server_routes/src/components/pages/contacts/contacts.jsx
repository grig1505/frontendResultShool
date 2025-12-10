import { Link } from 'react-router-dom';
import { Button, ControlPanel } from '../../../components';
import styles from './contacts.module.css';

export const Contacts = () => {
	return (<>
		<ControlPanel>
			<Button><Link to={`/task`}>✚</Link></Button>
		</ControlPanel>
		<div className={styles.contacts}><h1>Страница контактов</h1></div>
	</>);
};
