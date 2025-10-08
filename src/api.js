const API_URL = "http://127.0.0.1:8000";

export async function getClients() {
  const res = await fetch(`${API_URL}/clients`);
  return res.json();
}

// Update child
export const updateChild = async (id, data) => {
  const res = await fetch(`http://127.0.0.1:8000/children/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update child");
  return res.json();
};
export async function addClient(client) {
  const res = await fetch(`${API_URL}/clients`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(client),
  });
  return res.json();
}

export async function getChildren() {
  const res = await fetch(`${API_URL}/children`);
  return res.json();
}

export const getChildById = async (id) => {
  const res = await fetch(`http://127.0.0.1:8000/children/${id}`);
  if (!res.ok) throw new Error("Failed to fetch child");
  return res.json();
};



export async function addChild(child) {
  const res = await fetch(`${API_URL}/children`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(child),
  });
  return res.json();
}

// same for stays, rooms...
