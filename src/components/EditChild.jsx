import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { getChildById, updateChild } from "@/api"; // your custom API functions

const EditChild = ({ childId, onClose, onUpdate }) => {
  const [formData, setFormData] = useState({
    full_name: "",
    Sex: true,
    birth_date: "",
    allergy: "",
    special_need: "",
    diet: "",
    main_lang: "",
    club: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch child data for editing
  useEffect(() => {
    const fetchChild = async () => {
      try {
        const data = await getChildById(childId);
        setFormData({
          full_name: data.full_name || "",
          Sex: data.Sex || true,
          birth_date: data.birth_date || "",
          allergy: data.allergy || "",
          special_need: data.special_need || "",
          diet: data.diet || "",
          main_lang: data.main_lang || "fr",
          club: data.club || "",
        });
      } catch (err) {
        setError("Failed to load child data");
      } finally {
        setLoading(false);
      }
    };
    fetchChild();
  }, [childId]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateChild(childId, formData); // call custom API to update
      onUpdate(); // refresh child data in parent
      onClose();  // close edit modal
    } catch {
      setError("Failed to update child");
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-gradient-to-br rounded-2xl p-6 w-full max-w-md shadow-2xl overflow-y-auto relative"
      >
        <button
          className="absolute top-3 right-3 text-gray-600 hover:text-black text-lg"
          onClick={onClose}
        >
          ✖
        </button>

        <h2 className="text-2xl font-bold mb-4">Edit Child</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block font-semibold">Full Name</label>
            <input
              type="text"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              className="w-full border px-2 py-1 rounded text-black bg-white"
            />
          </div>

          <div>
            <label className="block font-semibold">Sex</label>
            <select
              name="Sex"
              value={formData.Sex}
              onChange={(e) => setFormData(prev => ({...prev, Sex: e.target.value === "true"}))}
              className="w-full border px-2 py-1 rounded text-black bg-white"
            >
              <option value={true}>Boy</option>
              <option value={false}>Girl</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold">Birth Date</label>
            <input
              type="date"
              name="birth_date"
              value={formData.birth_date}
              onChange={handleChange}
              className="w-full border px-2 py-1 rounded text-black bg-white"
            />
          </div>

          <div>
            <label className="block font-semibold">Allergy</label>
            <input
              type="text"
              name="allergy"
              value={formData.allergy}
              onChange={handleChange}
              className="w-full border px-2 py-1 rounded text-black bg-white"
            />
          </div>

          <div>
            <label className="block font-semibold">Special Need</label>
            <input
              type="text"
              name="special_need"
              value={formData.special_need}
              onChange={handleChange}
              className="w-full border px-2 py-1 rounded text-black bg-white"
            />
          </div>

          <div>
            <label className="block font-semibold">Diet</label>
            <input
              type="text"
              name="diet"
              value={formData.diet}
              onChange={handleChange}
              className="w-full border px-2 py-1 rounded text-black bg-white"
            />
          </div>

          <div>
            <label className="block font-semibold">Language</label>
            <input
              type="text"
              name="main_lang"
              value={formData.main_lang}
              onChange={handleChange}
              className="w-full border px-2 py-1 rounded text-black bg-white"
            />
          </div>

          <div>
            <label className="block font-semibold">Club</label>
            <input
              type="text"
              name="club"
              value={formData.club}
              onChange={handleChange}
              className="w-full border px-2 py-1 rounded text-black bg-white"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700"
          >
            Save
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default EditChild;
