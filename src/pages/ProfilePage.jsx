import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";

function ProfilePage() {
  const { email, token } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await fetch("/api/tasks?page=0&limit=99", {
          headers: {
            "X-CSRF-TOKEN": token,
          },
          credentials: "include",
        });
        if (!response.ok) {
          throw new Error("Could not load tasks.");
        }
        const data = await response.json();
        setTasks(data.tasks || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchTasks();
    } else {
      setLoading(false);
    }
  }, [token]);
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.isCompleted).length;
  const activeTasks = totalTasks - completedTasks;
  const completionPercentage =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  if (loading) {
    return <p>Loading profile...</p>;
  }
  if (error) {
    return <p>{error}</p>;
  }

  return (
    <main>
      <h1>Profile</h1>
      <p>Email: {email}</p>
      <h2>Task Statistics</h2>
      <p>Total Tasks: {totalTasks}</p>
      <p>Completed Tasks: {completedTasks}</p>
      <p>Active Tasks: {activeTasks}</p>
      <p>Completion: {completionPercentage}%</p>
    </main>
  );
}

export default ProfilePage;
