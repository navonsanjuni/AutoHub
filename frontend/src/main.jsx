import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import App from "./App";
import { Provider } from 'react-redux';
import store from './store';
import { Auth0Provider } from '@auth0/auth0-react';

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#f57224" }, 
    secondary: { main: "#212121" },
  },
  typography: {
    fontFamily: "Roboto, Arial, sans-serif",
  },
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Auth0Provider
      domain="dev-cqspxi77o88ut6a8.us.auth0.com"
      clientId="HvUue1LkyMEAMwX7rU1Z6Bx7ywqMe2Of"
      authorizationParams={{
        redirect_uri: window.location.origin,
        audience: "https://dev-cqspxi77o88ut6a8.us.auth0.com/api/v2/",
        scope: "openid profile email"
      }}
    >
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </ThemeProvider>
      </Provider>
    </Auth0Provider>
  </React.StrictMode>
);