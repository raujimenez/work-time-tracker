import fetch from "node-fetch";
import { API_URL, authHeaders } from "./api";

const sendDevTask = async (
  title,
  description,
  prsubmitted,
  prreviewed,
  startTime,
  userid
) => {
  const taskResponse = await fetch(`${API_URL}/tasks/`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({
      title: title,
      description: description,
      prsubmitted: prsubmitted,
      prreviewed: prreviewed,
    }),
  });

  if (!taskResponse) {
    console.log(taskResponse);
    return;
  }

  const taskJson = await taskResponse.json();
  if (taskJson.status !== 'ok') {
    return;
  } 
  const userTaskResponse = await fetch(`${API_URL}/userTask`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({
      taskid: taskJson.taskid
    })
  });

  if (!userTaskResponse) {
    return;
  }
  const userTaskJson = await userTaskResponse.json();
  if (!userTaskJson) {
    return;
  }
};

export default sendDevTask;
