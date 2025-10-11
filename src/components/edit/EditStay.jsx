import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { getChildById, updateChild } from "@/api/ChildApi";

const EditStay = ({ childId, onClose, onUpdate }) => {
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
      await updateChild(childId, formData);
      onUpdate();
      onClose();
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
        className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 w-full max-w-md shadow-2xl relative max-h-[90vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button
          className="absolute top-3 right-3 text-gray-200 hover:text-white text-lg"
          onClick={onClose}
        >
          ✖
        </button>

        {/* Title */}
        <h2 className="text-2xl font-bold mb-4 text-white text-center drop-shadow">
          Edit Child
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-semibold text-white/90">Full Name</label>
            <input
              type="text"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              className="w-full rounded-lg px-3 py-2 bg-white/10 text-white placeholder-white/70 border border-white/20 focus:outline-none focus:border-purple-400"
            />
          </div>

          <div>
            <label className="block font-semibold text-white/90">Sex</label>
            <select
              name="Sex"
              value={formData.Sex}
              onChange={(e) => setFormData(prev => ({ ...prev, Sex: e.target.value === "true" }))}
              className="w-full rounded-lg px-3 py-2 bg-white/10 text-white border border-white/20 focus:outline-none focus:border-purple-400"
            >
              <option value={true}>Boy</option>
              <option value={false}>Girl</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-white/90">Birth Date</label>
            <input
              type="date"
              name="birth_date"
              value={formData.birth_date}
              onChange={handleChange}
              className="w-full rounded-lg px-3 py-2 bg-white/10 text-white border border-white/20 focus:outline-none focus:border-purple-400"
            />
          </div>

          <div>
            <label className="block font-semibold text-white/90">Allergy</label>
            <input
              type="text"
              name="allergy"
              value={formData.allergy}
              onChange={handleChange}
              className="w-full rounded-lg px-3 py-2 bg-white/10 text-white border border-white/20 focus:outline-none focus:border-purple-400"
            />
          </div>

          <div>
            <label className="block font-semibold text-white/90">Special Need</label>
            <input
              type="text"
              name="special_need"
              value={formData.special_need}
              onChange={handleChange}
              className="w-full rounded-lg px-3 py-2 bg-white/10 text-white border border-white/20 focus:outline-none focus:border-purple-400"
            />
          </div>

          <div>
            <label className="block font-semibold text-white/90">Diet</label>
            <input
              type="text"
              name="diet"
              value={formData.diet}
              onChange={handleChange}
              className="w-full rounded-lg px-3 py-2 bg-white/10 text-white border border-white/20 focus:outline-none focus:border-purple-400"
            />
          </div>

          <div>
            <label className="block font-semibold text-white/90">Language</label>
            <input
              type="text"
              name="main_lang"
              value={formData.main_lang}
              onChange={handleChange}
              className="w-full rounded-lg px-3 py-2 bg-white/10 text-white border border-white/20 focus:outline-none focus:border-purple-400"
            />
          </div>

          <div>
            <label className="block font-semibold text-white/90">Club</label>
            <input
              type="text"
              name="club"
              value={formData.club}
              onChange={handleChange}
              className="w-full rounded-lg px-3 py-2 bg-white/10 text-white border border-white/20 focus:outline-none focus:border-purple-400"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-4 bg-purple-600/80 hover:bg-purple-600 text-white py-2 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-200"
          >
            Save
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default EditStay;
