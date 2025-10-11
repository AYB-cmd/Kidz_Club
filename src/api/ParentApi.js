const API_URL = "http://127.0.0.1:8000";



export async function addParent(client) {
  const res = await fetch(`${API_URL}/clients`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(client),
  });
  return res.json();
}


export async function getParent() {
  const res = await fetch(`${API_URL}/clients`);
  return res.json();
}


export const getParentById = async (id) => {
  const res = await fetch(`${API_URL}/client/${id}`);
  if (!res.ok) throw new Error("Failed to fetch parent");
  return res.json();
};


export const updateParent = async (id, data) => {
  const res = await fetch(`${API_URL}/client/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update Parent");
  return res.json();
};


// same for stays, rooms...
