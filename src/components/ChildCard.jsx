import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import EditChild from "@/components/edit/EditChild";
import EditParent from "@/components/edit/EditParent";
import EditStay from "@/components/edit/EditStay";
import { getChildById } from "@/api/ChildApi";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { User, Phone, Mail, Home, CalendarDays, Baby } from "lucide-react";

const ChildCard = ({ child, onClose }) => {
  const [childData, setChildData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingSection, setEditingSection] = useState(null); // "child", "parent", "stay"
  const [activeTab, setActiveTab] = useState("child");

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
          className="backdrop-blur-2xl bg-white/10 border border-white/20 rounded-2xl p-6 
                     w-full max-w-md shadow-2xl relative max-h-[90vh] min-h-[500px] overflow-hidden flex flex-col"
        >
          <button
            className="absolute top-3 right-3 text-gray-200 hover:text-white text-lg"
            onClick={onClose}
          >
            ✖
          </button>

          <h2 className="text-2xl font-bold mb-4 text-white text-center drop-shadow">
            {childData.full_name}
          </h2>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="text-white flex-1 flex flex-col">
            <TabsList className="grid grid-cols-3 bg-white/10 rounded-xl p-1 mb-4">
              {["child", "parent", "stay"].map((tab) => (
                <TabsTrigger
                  key={tab}
                  value={tab}
                  className={`rounded-lg px-3 py-1 text-sm capitalize ${
                    activeTab === tab
                      ? "bg-purple-600/80 text-white"
                      : "text-white/70 hover:bg-white/20"
                  }`}
                >
                  {tab}
                </TabsTrigger>
              ))}
            </TabsList>

            {/* CHILD TAB */}
            <TabsContent value="child" className="text-white/90 overflow-y-auto flex-1">
              <Section title="Child Details" icon={<Baby size={18} />} details={[
                { label: "Age", value: childData.age },
                { label: "Sex", value: childData.Sex ? "Girl" : "Boy" },
                { label: "Allergies", value: childData.allergy || "None" },
                { label: "Diet", value: childData.diet || "None" },
                { label: "Special Needs", value: childData.special_need || "None" },
              ]} onEdit={() => setEditingSection("child")} />
            </TabsContent>

            {/* PARENT TAB */}
            <TabsContent value="parent" className="text-white/90 overflow-y-auto flex-1">
              <Section title="Parent Details" icon={<User size={18} />} details={[
                { label: "Name", value: parent.name || "N/A" },
                { label: "Phone", value: parent.phone || "N/A", icon: <Phone size={14} /> },
                { label: "Email", value: parent.email || "N/A", icon: <Mail size={14} /> },
                { label: "Is Parent", value: parent.is_parent ? "Yes" : "No" },
              ]} onEdit={() => setEditingSection("parent")} />
            </TabsContent>

            {/* STAY TAB */}
            <TabsContent value="stay" className="text-white/90 overflow-y-auto flex-1">
              <Section title="Stay Details" icon={<Home size={18} />} details={[
                { label: "Room", value: stay.room || "N/A" },
                { label: "Club", value: childData.club || "N/A" },
                { label: "Check-in", value: stay.check_in || "N/A", icon: <CalendarDays size={14} /> },
                { label: "Check-out", value: stay.check_out || "N/A", icon: <CalendarDays size={14} /> },
              ]} onEdit={() => setEditingSection("stay")} />
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>

      {/* MODALS */}
      {editingSection === "child" && (
        <EditChild
          childId={child.id}
          onClose={() => setEditingSection(null)}
          onUpdate={fetchChildData}
          section="child"
        />
      )}
      {editingSection === "parent" && (
        <EditParent
          parentId={childData.child?.id}
          onClose={() => setEditingSection(null)}
          onUpdate={fetchChildData}
        />
      )}
      {editingSection === "stay" && (
        <EditStay
          stayId={childData.stay?.id}
          onClose={() => setEditingSection(null)}
          onUpdate={fetchChildData}
        />
      )}
    </>
  );
};

// Reusable section component
const Section = ({ title, icon, details, onEdit }) => (
  <div className="space-y-3">
    <h3 className="font-semibold text-lg text-white mb-2 flex items-center gap-2">
      {icon} {title}
    </h3>
    <div className="bg-white/10 rounded-xl p-3 border border-white/20 space-y-2">
      {details.map((d, idx) => (
        <Detail key={idx} label={d.label} value={d.value} icon={d.icon} />
      ))}
    </div>
    <button
      className="w-full mt-4 bg-purple-600/80 hover:bg-purple-600 text-white py-2 rounded-xl 
                 shadow-lg backdrop-blur-sm transition-all duration-200"
      onClick={onEdit}
    >
      Edit {title.split(" ")[0]}
    </button>
  </div>
);

const Detail = ({ label, value, icon }) => (
  <div className="flex justify-between items-center border-b border-white/10 pb-1">
    <span className="text-white/70 flex items-center gap-1">{icon} {label}:</span>
    <span className="font-medium text-white">{value}</span>
  </div>
);

export default ChildCard;
