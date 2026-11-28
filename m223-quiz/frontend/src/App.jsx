import { Routes, Route } from "react-router";

import Layout from "./components/Layout";
import RequireLogin from "./components/RequireLogin";
import RequireRole from "./components/RequireRole";

import StartPage from "./pages/StartPage";
import QuizPage from "./pages/QuizPage";
import QuestionsPage from "./pages/QuestionsPage";
import NewQuestionPage from "./pages/NewQuestionPage";
import EditQuestionPage from "./pages/EditQuestionPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<StartPage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/questions" element={<QuestionsPage />} />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route element={<RequireLogin />}>
          <Route element={<RequireRole role="ADMIN" />}>
            <Route
              path="/questions/new"
              element={<NewQuestionPage />}
            />

            <Route
              path="/questions/:id/edit"
              element={<EditQuestionPage />}
            />
          </Route>
        </Route>

        <Route
          path="*"
          element={<NotFoundPage />}
        />
      </Route>
    </Routes>
  );
}

export default App;