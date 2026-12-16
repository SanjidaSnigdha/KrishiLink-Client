import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import RootLayout from "./LayOuts/RootLayout.jsx";
import Home from "./components/Home/Home.jsx";
import AllCrops from "./components/AllCrops/AllCrops.jsx";
import AuthProvider from "./contexts/AuthProvider.jsx";
import Register from "./components/Register/Register.jsx";
import MyCrops from "./components/MyCrops/MyCrops.jsx";
import MyBids from "./components/MyBids/MyBids.jsx";
import CropDetails from "./components/CropDetails/CropDetails.jsx";
import PrivateRoute from "./Routes/PrivateRoute.jsx";
import CreateACrop from "./components/CreateACrop/CreateACrop.jsx";
import NotFound from "./components/NotFound/NotFound.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/allCrops",
        Component: AllCrops,
      },
      {
        path: "/register",
        Component: Register,
      },
      {
        path: "myCrops",
        element: (
          <PrivateRoute role="farmer">
            <MyCrops></MyCrops>
          </PrivateRoute>
        ),
      },
      {
        path: "myBids",
        element: (
          <PrivateRoute role="bidder">
            <MyBids></MyBids>
          </PrivateRoute>
        ),
      },
      {
        path: "cropDetails/:id",
        element: (
          <PrivateRoute>
            <CropDetails></CropDetails>
          </PrivateRoute>
        ),
      },
      {
        path: "createACrop",
        element: (
          <PrivateRoute role="farmer">
            <CreateACrop></CreateACrop>
          </PrivateRoute>
        ),
      },
      {
        path: "*",
        Component: NotFound,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router}></RouterProvider>
    </AuthProvider>
  </StrictMode>,
);
