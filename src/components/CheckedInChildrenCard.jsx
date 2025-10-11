import React from "react";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const CheckedInChildrenCard = ({ checkedInChildren, getInitials }) => {
  return (
    <Card className="glass-card mt-10">
      <CardHeader>
        <CardTitle className="text-white">Checked-In Children</CardTitle>
        <p className="text-purple-200 mt-1">
          Children who are currently checked in but not yet assigned to a club.
        </p>
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-b-white/20 hover:bg-white/10">
                <TableHead className="text-white">Child</TableHead>
                <TableHead className="text-white">Age</TableHead>
                <TableHead className="text-white">Check-in Time</TableHead>
                <TableHead className="text-white">Parent</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {checkedInChildren.length > 0 ? (
                checkedInChildren.map((child, index) => (
                  <motion.tr
                    key={child.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="border-b-white/10 hover:bg-white/5"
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
                    <TableCell className="text-purple-200">{child.check_in_time}</TableCell>
                    <TableCell className="text-purple-200">{child.parent_name}</TableCell>
                  </motion.tr>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-purple-200 py-10">
                    No checked-in children at the moment.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default CheckedInChildrenCard;
