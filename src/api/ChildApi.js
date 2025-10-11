import api from './ApiBase'; // Axios instance

// ----------------------
// 1️⃣ Get all children
// ----------------------
export const getChildren = async () => {
  try {
    const { data } = await api.get('/children');
    console.log(data)
    return data;
  } catch (error) {
    console.error("Failed to get children:", error);
    throw error;
  }
};

// ----------------------
// 2️⃣ Get child by ID
// ----------------------
export const getChildById = async (id) => {
  try {
    const { data } = await api.get(`/children/${id}`);
    return data;
  } catch (error) {
    console.error(`Failed to get child ${id}:`, error);
    throw error;
  }
};

// ----------------------
// 3️⃣ Create child
// ----------------------
export const createChild = async (childData) => {
  try {
    const { data } = await api.post('/children', childData);
    return data;
  } catch (error) {
    console.error("Failed to create child:", error);
    throw error;
  }
};

// ----------------------
// 4️⃣ Update child
// ----------------------
export const updateChild = async (id, childData) => {
  try {
    const { data } = await api.put(`/children/${id}`, childData);
    return data;
  } catch (error) {
    console.error(`Failed to update child ${id}:`, error);
    throw error;
  }
};

// ----------------------
// 5️⃣ Delete child
// ----------------------
export const deleteChild = async (id) => {
  try {
    const { data } = await api.delete(`/children/${id}`);
    return data;
  } catch (error) {
    console.error(`Failed to delete child ${id}:`, error);
    throw error;
  }
};

// ----------------------
// 6️⃣ Get in-house children
// ----------------------
export const getInHouseChildren = async () => {
  try {
    const { data } = await api.get('/children/inhouse');
    return data;
  } catch (error) {
    console.error("Failed to get in-house children:", error);
    throw error;
  }
};

// ----------------------
// 7️⃣ Get checked-in children
// ----------------------
export const getCheckedInChildren = async () => {
  try {
    const { data } = await api.get('/children/checkedin');
    return data;
  } catch (error) {
    console.error("Failed to get checked-in children:", error);
    throw error;
  }
};

// ----------------------
// 8️⃣ Check in a child (requires stay_id)
// ----------------------
export const checkInChild = async (childId) => {
  try {
    const { data } = await api.post(`/children/${childId}/checkin`);
    return data;
  } catch (error) {
    console.error(`Failed to check in child ${childId}:`, error);
    throw error;
  }
};


// ----------------------
// 9️⃣ Check out a child (requires stay_id)
// ----------------------
export const checkOutChild = async (childId, stayId) => {
  try {
    const { data } = await api.post(`/children/${childId}/checkout`, { stay_id: stayId });
    return data;
  } catch (error) {
    console.error(`Failed to check out child ${childId}:`, error);
    throw error;
  }
};

// ----------------------
// 🔟 Search children
// ----------------------
export const searchChildren = async (query) => {
  try {
    const { data } = await api.get(`/children?search=${encodeURIComponent(query)}`);
    return data;
  } catch (error) {
    console.error(`Failed to search children with query "${query}":`, error);
    throw error;
  }
};
