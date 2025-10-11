import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { getParentById, updateParent } from "@/api/ParentApi";

const EditParent = ({ parentId, onClose, onUpdate }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    remark: "",
    is_parent: true, // new field
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchParent = async () => {
      try {
        const data = await getParentById(parentId);
        setFormData({
          name: data.name || "",
          phone: data.phone || "",
          remark: data.remark || "",
          is_parent: data.is_parent ?? true,
        });
      } catch {
        setError("Failed to load parent data");
      } finally {
        setLoading(false);
      }
    };
    fetchParent();
  }, [parentId]);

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
      await updateParent(parentId, formData);
      onUpdate();
      onClose();
    } catch {
      setError("Failed to update parent");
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
        className="relative w-full max-w-md max-h-[90vh] p-6 rounded-2xl shadow-2xl backdrop-blur-xl bg-white/10 border border-white/20 overflow-y-auto flex flex-col"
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
          Edit Parent
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6 flex-1">
          <div className="bg-white/5 p-4 rounded-xl shadow-inner space-y-3">
            <h3 className="text-lg font-semibold text-white border-b border-white/20 pb-2">
              Parent Information
            </h3>

            <div>
              <label className="block text-white/80 font-medium mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Parent Name"
                className="w-full px-3 py-2 rounded-lg bg-white/10 text-white placeholder-white/60 border border-white/20 focus:outline-none focus:border-purple-400"
              />
            </div>

            <div>
              <label className="block text-white/80 font-medium mb-1">Phone</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="w-full px-3 py-2 rounded-lg bg-white/10 text-white placeholder-white/60 border border-white/20 focus:outline-none focus:border-purple-400"
              />
            </div>

            <div>
              <label className="block text-white/80 font-medium mb-1">Remark</label>
              <textarea
                name="remark"
                value={formData.remark}
                onChange={handleChange}
                placeholder="Add any remarks"
                className="w-full px-3 py-2 rounded-lg bg-white/10 text-white placeholder-white/60 border border-white/20 focus:outline-none focus:border-purple-400 resize-none"
                rows={3}
              />
            </div>

            <div className="flex items-center space-x-2 mt-2">
              <input
                type="checkbox"
                name="is_parent"
                checked={formData.is_parent}
                onChange={handleChange}
                className="w-4 h-4 accent-purple-600"
              />
              <label className="text-white/80 font-medium">Is the Parent?</label>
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

export default EditParent;
