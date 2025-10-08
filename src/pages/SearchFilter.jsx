import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useData } from "@/contexts/DataContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, Search } from "lucide-react";

const SearchFilter = () => {
  const navigate = useNavigate();
  const { getInHouseChildren } = useData();
  const children = useMemo(() => getInHouseChildren(), [getInHouseChildren]);

  // Individual filters
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [stay, setStay] = useState("");
  const [room, setRoom] = useState("");
  const [globalSearch, setGlobalSearch] = useState("");

  // Apply filters
  const filteredChildren = useMemo(() => {
    return children.filter((child) => {
      const matchName = !name || child.full_name.toLowerCase().includes(name.toLowerCase());
      const matchAge = !age || child.age?.toString() === age.toString();
      const matchStay = !stay || child.stay?.toLowerCase().includes(stay.toLowerCase());
      const matchRoom = !room || child.room?.toLowerCase().includes(room.toLowerCase());

      const matchGlobal =
        !globalSearch ||
        child.full_name.toLowerCase().includes(globalSearch.toLowerCase()) ||
        child.age?.toString().includes(globalSearch) ||
        child.stay?.toLowerCase().includes(globalSearch.toLowerCase()) ||
        child.room?.toLowerCase().includes(globalSearch.toLowerCase());

      return matchName && matchAge && matchStay && matchRoom && matchGlobal;
    });
  }, [children, name, age, stay, room, globalSearch]);

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              className="text-white hover:bg-white/10"
              onClick={() => navigate(-1)}
            >
              <ArrowLeft className="h-5 w-5 mr-1" /> Back
            </Button>
            <h1 className="text-3xl font-bold text-white">Search & Filter</h1>
          </div>
          <p className="text-purple-300 hidden sm:block">
            Find children by name, age, stay, room, or across all fields.
          </p>
        </header>

        {/* Card */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-white flex items-center space-x-2">
              <Search className="h-5 w-5 text-purple-400" />
              <span>Filters</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              <Input
                placeholder="Search all fields..."
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                className="bg-white/10 text-white placeholder:text-purple-300 border-white/20"
              />
              <Input
                placeholder="Filter by name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-white/10 text-white placeholder:text-purple-300 border-white/20"
              />
              <Input
                placeholder="Filter by age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="bg-white/10 text-white placeholder:text-purple-300 border-white/20"
              />
              <Input
                placeholder="Filter by stay"
                value={stay}
                onChange={(e) => setStay(e.target.value)}
                className="bg-white/10 text-white placeholder:text-purple-300 border-white/20"
              />
              <Input
                placeholder="Filter by room"
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                className="bg-white/10 text-white placeholder:text-purple-300 border-white/20"
              />
            </div>

            {/* Results Table */}
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-b-white/20">
                    <TableHead className="text-white">Child</TableHead>
                    <TableHead className="text-white">Age</TableHead>
                    <TableHead className="text-white">Stay</TableHead>
                    <TableHead className="text-white">Room</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredChildren.length > 0 ? (
                    filteredChildren.map((child, i) => (
                      <motion.tr
                        key={child.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="border-b-white/10 hover:bg-white/5"
                      >
                        <TableCell className="text-purple-200">
                          {child.full_name}
                        </TableCell>
                        <TableCell className="text-purple-200">
                          {child.age}
                        </TableCell>
                        <TableCell className="text-purple-200">
                          {child.stay || "—"}
                        </TableCell>
                        <TableCell className="text-purple-200">
                          {child.room || "—"}
                        </TableCell>
                      </motion.tr>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={4}
                        className="text-center text-purple-200 py-8"
                      >
                        No children found with the selected filters.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default SearchFilter;
