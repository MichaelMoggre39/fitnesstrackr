import { deleteActivity } from "../api/activities";
import { useAuth } from "../auth/AuthContext";

export default function ActivityList({ activities, syncActivities }) {
  const { token } = useAuth();

  const handleDelete = async (activityId) => {
    try {
      await deleteActivity(token, activityId);
      syncActivities(); // Refresh the list after deletion
    } catch (error) {
      console.error("Error deleting activity:", error.message);
      alert("Error deleting activity: " + error.message);
    }
  };

  return (
    <ul>
      {activities.map((activity) => (
        <li key={activity.id}>
          {activity.name}
          {token && (
            <button 
              onClick={() => handleDelete(activity.id)}
              style={{ marginLeft: '10px' }}
            >
              Delete
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
