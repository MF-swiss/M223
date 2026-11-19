import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { API_URL } from "../api";
import QuestionForm from "../components/QuestionForm";

function EditQuestionPage() {
  const { id } = useParams();
  const [question, setQuestion] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadQuestion() {
      try {
        const response = await fetch(`${API_URL}/questions/${id}`);
        if (!response.ok) {
          throw new Error(`Status ${response.status}`);
        }
        const data = await response.json();
        setQuestion(data);
      } catch (err) {
        setError(err.message);
      }
      setIsLoading(false);
    }

    loadQuestion();
  }, [id]);

  async function handleSave(updatedQuestion) {
    try {
      const response = await fetch(`${API_URL}/questions/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedQuestion),
      });
      if (!response.ok) {
        throw new Error(`Status ${response.status}`);
      }
      navigate("/questions");
    } catch (err) {
      window.alert(`Die Frage konnte nicht gespeichert werden: ${err.message}`);
    }
  }

  if (isLoading) {
    return <p className="loading">Frage wird geladen</p>;
  }

  if (error) {
    return (
      <p className="alert alert-error">
        Die Frage konnte nicht geladen werden: {error}
      </p>
    );
  }

  return (
    <section>
      <h2>Frage bearbeiten</h2>
      <QuestionForm initialQuestion={question} onSave={handleSave} />
    </section>
  );
}

export default EditQuestionPage;
