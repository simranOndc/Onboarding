import { GoogleOAuthProvider } from "@react-oauth/google";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import App from "./App";
import AccessState from "./context/roleAccessPermissions/accessState";
import { persistor, store } from "./redux/store";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Define your routes
const router = createBrowserRouter([
  {
    path: "/*",
    element: (
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <AccessState>
            <App />
          </AccessState>
        </PersistGate>
      </Provider>
    ),
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <GoogleOAuthProvider clientId={process.env.REACT_APP_GG_APP_ID}>
    <RouterProvider router={router} />
  </GoogleOAuthProvider>
);
