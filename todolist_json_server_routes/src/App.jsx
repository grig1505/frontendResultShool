import { MainPage, NotFound, TodoPage, Contacts } from "./components/pages";
import { Routes, Route, NavLink, Outlet} from "react-router-dom";
import styles from "./app.module.css";

const ExtendedLink = ({ to, children }) => {
	return (

			<NavLink to={to}>
						{({ isActive }) => isActive ? (<b>{children}</b>) : (children )}
			</NavLink>

	);
};
function App()  {
	return (
			<>
				<div className={styles.app}>

					<ul className="navbar">
						<li><ExtendedLink to="/">Главная</ExtendedLink></li>
					    <li><ExtendedLink to="/task">Добавить задачу</ExtendedLink></li>
						<li><ExtendedLink to="/contacts">Контакты</ExtendedLink></li>
					</ul>
			</div>
			<Outlet />
				<Routes>
				<Route path="/" element={<MainPage />}></Route>
				<Route path="/task" element={<TodoPage  />} />
				<Route path="/task/:id" element={<TodoPage  />} />
					<Route path="/contacts" element={<Contacts />} />
					<Route path="*" element={<NotFound />} />
				</Routes>
			</>
	);
}

export default App;
