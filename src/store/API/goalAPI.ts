const BASE_URL = "http://localhost:3000/goals";

const headers = {
  "Content-Type": "application/json",
  "Authorization": "123456"
};

export const getGoals = async () => {
  const res = await fetch(`${BASE_URL}/getGoals`, {
    method: "GET",
    headers
  });

  return res.json();
};

export const addGoal = async (goal: any) => {
  const res = await fetch(`${BASE_URL}/addGoal`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      name: goal.name,
      description: goal.description,
      duedate: goal.dueDate
    })
  });

  return res.json();
};

export const deleteGoal = async (id: string) => {
  const res = await fetch(`${BASE_URL}/removeGoal/${id}`, {
    method: "DELETE",
    headers
  });

  return res.json();
};