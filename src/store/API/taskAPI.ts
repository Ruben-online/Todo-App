const BASE_URL = "http://localhost:3000/tasks";

const headers = {
  "Content-Type": "application/json",
  "Authorization": "123456"
};

export const getTasks = async () => {
  const res = await fetch(`${BASE_URL}/getTasks`, {
    method: "GET",
    headers
  });

  return res.json();
};

export const addTask = async (task: any) => {
  const res = await fetch(`${BASE_URL}/addTask`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      name: task.name,
      description: task.description,
      duedate: task.dueDate
    })
  });

  return res.json();
};

export const deleteTask = async (id: string) => {
  const res = await fetch(`${BASE_URL}/removeTask/${id}`, {
    method: "DELETE",
    headers
  });

  return res.json();
};