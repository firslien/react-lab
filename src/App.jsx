import { RouterProvider } from "react-router-dom";
import router from "./router/index.jsx";
import "./i18n/index.js"; // 使用后端加载模式

function App() {
  return <RouterProvider router={router} />;
}

export default App;
