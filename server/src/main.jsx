import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App1 from "./App_1.jsx";
import App2 from "./App_2.jsx";
import Get from "./App_get.jsx";
import Post from "./App_post.jsx";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<App />
	</StrictMode>,
);
