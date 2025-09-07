import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "bootstrap/dist/css/bootstrap.min.css";
import { Provider } from "react-redux";
import { store } from "./store/store";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { setAuthToken } from "./api";

const queryClient = new QueryClient();

// Keep token across reloads
const token = localStorage.getItem("token");
if (token) setAuthToken(token);
const user = JSON.parse(localStorage.getItem("user") || "null");
if (user) store.dispatch({ type: "auth/setAuth", payload: { token, user } });

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </Provider>
);
