import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import EditChild from "@/components/EditChild";
import { getChildById } from "@/api"; // your custom API function

const ChildCard = ({ child, onClose }) => {
  const [childData, setChildData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  // Fetch child details by ID using custom API
  const fetchChildData = async () => {
    setLoading(true);
    try {
      const data = await getChildById(child.id);
      setChildData(data);
    } catch {
      setError("Failed to fetch child data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (child?.id) fetchChildData();
  }, [child]);

  if (!child?.id) return null;
  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  if (!childData) return null;

  const { stay = {}, parent = {} } = childData;

  return (
    <>
      <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="bg-gradient-to-br rounded-lg to-pink-600 rounded-2xl p-6 w-full max-w-md shadow-2xl relative max-h-[90vh] overflow-y-auto"
        >
          <button
            className="absolute top-3 right-3 text-gray-200 hover:text-white text-lg"
            onClick={onClose}
          >
            ✖
          </button>

          <h2 className="text-2xl font-bold mb-4 text-white">{childData.full_name}</h2>

          <section className="mb-4 text-white">
            <h3 className="font-semibold text-lg">Child Details</h3>
            <p><strong>Age:</strong> {childData.age}</p>
            <p><strong>Sex:</strong> {childData.Sex ? "Girl" : "Boy"}</p>
            <p><strong>Club:</strong> {childData.club}</p>
            <p><strong>Allergies:</strong> {childData.allergy || "None"}</p>
            <p><strong>Diet:</strong> {childData.diet || "None"}</p>
            <p><strong>Special Needs:</strong> {childData.special_need || "None"}</p>
          </section>

          <section className="mb-4 text-white">
            <h3 className="font-semibold text-lg">Stay Details</h3>
            <p><strong>Room:</strong> {stay.room || "N/A"}</p>
            <p><strong>Check-in:</strong> {stay.check_in || "N/A"}</p>
            <p><strong>Check-out:</strong> {stay.check_out || "N/A"}</p>
          </section>

          <section className="text-white">
            <h3 className="font-semibold text-lg">Parent Details</h3>
            <p><strong>Name:</strong> {parent.name || "N/A"}</p>
            <p><strong>Phone:</strong> {parent.phone || "N/A"}</p>
          </section>

          <div className="mt-4 flex justify-end">
            <button
              className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
          </div>
        </motion.div>
      </div>

      {isEditing && (
        <EditChild
          childId={child.id}
          onClose={() => setIsEditing(false)}
          onUpdate={fetchChildData} // refresh data after edit
        />
      )}
    </>
  );
};

export default ChildCard;
