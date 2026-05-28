import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import { ThemeProvider } from "../components/ui/theme-provider.tsx";
import App from "./App.tsx";
import "./index.css";

import LayoutNav from "./layoutnav.tsx";
import Workspace from "./pages/Workspace.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <LayoutNav />,
    children: [
      {
        index: true,
        element: <App />,
      },
      {
        path: "workspace",
        element: <Workspace />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="dark">
      <RouterProvider router={router} />
    </ThemeProvider>
  </StrictMode>,
);
