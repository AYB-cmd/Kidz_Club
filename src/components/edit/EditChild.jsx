import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { getChildById, updateChild } from "@/api/ChildApi";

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
  const FullScreenLoader = () => (
  <div className="fixed inset-0 flex justify-center items-center bg-black/50 z-50">
    <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

  useEffect(() => {
    const fetchChild = async () => {
      try {
        const data = await getChildById(childId);
        setFormData({
          full_name: data.full_name || "",
          Sex: data.Sex ?? true,
          birth_date: data.birth_date || "",
          allergy: data.allergy || "",
          special_need: data.special_need || "",
          diet: data.diet || "",
          main_lang: data.main_lang || "fr",
          club: data.club || "",
        });
      } catch {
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
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="relative w-full max-w-lg max-h-[90vh] p-6 rounded-2xl shadow-2xl backdrop-blur-xl bg-white/10 border border-white/20 overflow-y-auto flex flex-col"
      >
        {/* Close Button */}
        <button
          className="absolute top-3 right-3 text-white/70 hover:text-white text-xl"
          onClick={onClose}
        >
          ✖
        </button>

        {/* Title */}
        <h2 className="text-2xl font-bold text-center text-white mb-6 drop-shadow">
          Edit Child
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6 flex-1">
          {/* Personal Info */}
          <div className="bg-white/5 p-4 rounded-xl shadow-inner space-y-3">
            <h3 className="text-lg font-semibold text-white border-b border-white/20 pb-2">
              Personal Info
            </h3>
            <div>
              <label className="block text-white/80 font-medium mb-1">Full Name</label>
              <input
                type="text"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                placeholder="Enter full name"
                className="w-full px-3 py-2 rounded-lg bg-white/10 text-white placeholder-white/60 border border-white/20 focus:outline-none focus:border-purple-400"
              />
            </div>
            <div>
              <label className="block text-white/80 font-medium mb-1">Sex</label>
              <select
                name="Sex"
                value={formData.Sex}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    Sex: e.target.value === "true",
                  }))
                }
                className="w-full px-3 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:border-purple-400"
              >
                <option value={true}>Boy</option>
                <option value={false}>Girl</option>
              </select>
            </div>
            <div>
              <label className="block text-white/80 font-medium mb-1">Birth Date</label>
              <input
                type="date"
                name="birth_date"
                value={formData.birth_date}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:border-purple-400"
              />
            </div>
          </div>

          {/* Health Info */}
          <div className="bg-white/5 p-4 rounded-xl shadow-inner space-y-3">
            <h3 className="text-lg font-semibold text-white border-b border-white/20 pb-2">
              Health Info
            </h3>
            <div>
              <label className="block text-white/80 font-medium mb-1">Allergy</label>
              <input
                type="text"
                name="allergy"
                value={formData.allergy}
                onChange={handleChange}
                placeholder="Any allergies?"
                className="w-full px-3 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:border-purple-400"
              />
            </div>
            <div>
              <label className="block text-white/80 font-medium mb-1">Special Need</label>
              <input
                type="text"
                name="special_need"
                value={formData.special_need}
                onChange={handleChange}
                placeholder="Special needs if any"
                className="w-full px-3 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:border-purple-400"
              />
            </div>
            <div>
              <label className="block text-white/80 font-medium mb-1">Diet</label>
              <input
                type="text"
                name="diet"
                value={formData.diet}
                onChange={handleChange}
                placeholder="Diet preferences"
                className="w-full px-3 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:border-purple-400"
              />
            </div>
          </div>

          {/* Misc Info */}
          <div className="bg-white/5 p-4 rounded-xl shadow-inner space-y-3">
            <h3 className="text-lg font-semibold text-white border-b border-white/20 pb-2">
              Miscellaneous
            </h3>
            <div>
              <label className="block text-white/80 font-medium mb-1">Language</label>
              <input
                type="text"
                name="main_lang"
                value={formData.main_lang}
                onChange={handleChange}
                placeholder="Main language"
                className="w-full px-3 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:border-purple-400"
              />
            </div>
            <div>
              <label className="block text-white/80 font-medium mb-1">Club</label>
              <input
                type="text"
                name="club"
                value={formData.club}
                onChange={handleChange}
                placeholder="Club name"
                className="w-full px-3 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:border-purple-400"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full mt-2 bg-purple-600/80 hover:bg-purple-600 text-white py-3 rounded-xl shadow-lg backdrop-blur-sm transition-all duration-200 font-semibold text-lg"
          >
            Save Changes
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default EditChild;
