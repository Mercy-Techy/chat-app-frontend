import { createBrowserRouter } from "react-router";
import Home from "./screens/home";
import SignUp from "./screens/signup";
import Login from "./screens/login";
import Dashboard from "./pages/dashboard";
import Chats from "./pages/chats";

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/signup", element: <SignUp /> },
  { path: "/login", element: <Login /> },
  {
    path: "/dashboard",
    element: <Dashboard />,
    children: [
      {
        index: true,
        element: <Chats />,
      },
    ],
  },
]);

export default router;
