import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppContext, useAppContext } from "./context/appContext";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AccountPage from "./pages/AccountPage";

const Protected = ({ children }) => {
  const { userData } = useAppContext();
  return userData.isLoggedIn ? children : <Navigate to="/login" />;
};

const WildRedirect = () => {
  const { userData } = useAppContext();
  return <Navigate to={userData.isLoggedIn ? "/account" : "/login"} />;
};

function App() {
  return (
    <AppContext>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/account"
            element={
              <Protected>
                <AccountPage />
              </Protected>
            }
          />
          <Route path="*" element={<WildRedirect />} />
        </Routes>
      </BrowserRouter>
    </AppContext>
  );
}

export default App;
