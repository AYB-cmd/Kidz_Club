import React from "react";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";

const ChildDetailsDrawer = ({ child, open, onClose }) => {
  if (!child) return null;

  return (
    <Drawer open={open} onOpenChange={onClose}>
      <DrawerContent className="sm:max-w-md p-6">
        <DrawerHeader>
          <DrawerTitle>{child.full_name}</DrawerTitle>
          <DrawerDescription>Child Details</DrawerDescription>
        </DrawerHeader>

        <div className="space-y-2 mt-4">
          <p><span className="font-semibold">Age:</span> {child.age}</p>
          <p><span className="font-semibold">Room:</span> {child.room}</p>
          <p><span className="font-semibold">Stay:</span> {child.stay}</p>
          {child.allergy && <p><span className="font-semibold">Allergies:</span> {child.allergy}</p>}
          {child.diet && <p><span className="font-semibold">Diet:</span> {child.diet}</p>}
          {child.special_need && <p><span className="font-semibold">Special Needs:</span> {child.special_need}</p>}
        </div>

        <div className="mt-6">
          <Button onClick={onClose}>Close</Button>
        </div>
      </DrawerContent>
    </Drawer>
  );
};

export default ChildDetailsDrawer;
