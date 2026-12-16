import { apiFetch } from './api';

// Returns the logged-in user's tasks (empty array on error).
const handleGetTasks = async () => {
  const events = await apiFetch('/userTask');
  if (events.status !== 'ok' || events.events.length === 0) {
    return [];
  }
  const ids = [...new Set(events.events.map((e) => e.TASK_ID))];
  const tasks = await apiFetch('/tasks/users/many', {
    method: 'POST',
    body: { tasks: ids },
  });
  return tasks.status === 'ok' ? tasks.tasks : [];
}

export default handleGetTasks;
