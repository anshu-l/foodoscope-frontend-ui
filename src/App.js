import { Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import LandingPage from "./pages/LandingPage";
import NotFound from "./pages/NotFound";
import { createBrowserHistory } from "history";
import PrivateRoute from "./functions/PrivateRoute";
import VerificationPage from "./pages/VerificationPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import ForgotPage from "./pages/ForgotPage";

export const history = createBrowserHistory({
  basename: process.env.PUBLIC_URL,
});

function App() {
  return (
    <div>
      <Routes>
        <Route element={<PrivateRoute />}>
          <Route path="user" element={<UserDashboard />} exact />
          <Route path="admin" element={<AdminDashboard />} exact />
        </Route>
        <Route path="/" element={<LandingPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="signup" element={<SignupPage />} />
        <Route path="verify" element={<VerificationPage />} />
        <Route path="resetpassword/*" element={<ResetPasswordPage />} />
        <Route path="forgot/" element={<ForgotPage />} />
        <Route path="notfound" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
