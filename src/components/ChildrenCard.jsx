import React, { useState, useMemo } from "react";
import ChildCard from "@/components/ChildCard";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const InHouseChildrenCard = ({ filteredChildren, setClubFilter, getInitials }) => {
  const [selectedChild, setSelectedChild] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Debounced search (300ms delay)
  const [debouncedSearch, setDebouncedSearch] = useState("");
  React.useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(searchTerm.toLowerCase()), 300);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  const handleChildClick = (child) => {
    setSelectedChild(child);
  };

  // ✅ Search only by name or age
  const searchedChildren = useMemo(() => {
    if (!debouncedSearch) return filteredChildren;
    return filteredChildren.filter((child) => {
      const nameMatch = child.full_name.toLowerCase().includes(debouncedSearch);
      const ageMatch = child.age?.toString().includes(debouncedSearch);
      return nameMatch || ageMatch;
    });
  }, [debouncedSearch, filteredChildren]);

  return (
    <>
      <Card className="glass-card">
        <CardHeader className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
          <div>
            <CardTitle className="text-white">In-House Children</CardTitle>
            <p className="text-purple-200 mt-1">
              Children currently checked in at the club.
            </p>
          </div>

          {/* Tabs Filter */}
          <Tabs
            defaultValue="all"
            className="mt-4 sm:mt-0"
            onValueChange={setClubFilter}
          >
            <TabsList className="bg-white/20">
              <TabsTrigger value="all" className="text-white data-[state=active]:bg-purple-600">All</TabsTrigger>
              <TabsTrigger value="mini" className="text-white data-[state=active]:bg-purple-600">Mini</TabsTrigger>
              <TabsTrigger value="kidz" className="text-white data-[state=active]:bg-purple-600">Kidz</TabsTrigger>
              <TabsTrigger value="rush" className="text-white data-[state=active]:bg-purple-600">Rush</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>

        <CardContent>
          {/* 🔍 Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-purple-300" />
            <Input
              type="text"
              placeholder="Search by name or age..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-purple-300 focus-visible:ring-purple-400"
            />
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-b-white/20 hover:bg-white/10">
                  <TableHead className="text-white">Child</TableHead>
                  <TableHead className="text-white">Age</TableHead>
                  <TableHead className="text-white">Club</TableHead>
                  <TableHead className="text-white">Allergies</TableHead>
                  <TableHead className="text-white">Diet</TableHead>
                  <TableHead className="text-white">Special Needs</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {searchedChildren.length > 0 ? (
                  searchedChildren.map((child, index) => (
                    <motion.tr
                      key={child.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="border-b-white/10 hover:bg-white/5 cursor-pointer"
                      onClick={() => handleChildClick(child)}
                    >
                      <TableCell className="font-medium flex items-center space-x-3">
                        <Avatar>
                          <AvatarImage src={`https://i.pravatar.cc/300`} alt={child.full_name} />
                          <AvatarFallback className="bg-purple-500 text-white">
                            {getInitials(child.full_name)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-white">{child.full_name}</span>
                      </TableCell>
                      <TableCell className="text-purple-200">{child.age}</TableCell>
                      <TableCell>
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            child.club === "mini"
                              ? "bg-blue-500/20 text-blue-300"
                              : child.club === "kidz"
                              ? "bg-green-500/20 text-green-300"
                              : "bg-red-500/20 text-red-300"
                          }`}
                        >
                          {child.club}
                        </span>
                      </TableCell>
                      <TableCell className="text-purple-200">{child.allergy}</TableCell>
                      <TableCell className="text-purple-200">{child.diet}</TableCell>
                      <TableCell className="text-purple-200">{child.special_need}</TableCell>
                    </motion.tr>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center text-purple-200 py-10">
                      No children found matching your search.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <ChildCard
        child={selectedChild}
        data={filteredChildren}
        onClose={() => setSelectedChild(null)}
      />
    </>
  );
};

export default InHouseChildrenCard;
