import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { PlusCircle, SlidersHorizontal, UserPlus, Baby, BedDouble } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { useNavigate } from 'react-router-dom';
import InHouseChildrenCard from '@/components/ChildrenCard';
import CheckedInChildrenCard from '@/components/CheckedInChildrenCard'; // ✅ new import
import LoadingDots from '@/components/LoadingDots';
import { getChildren, getCheckedInChildren } from '@/api/ChildApi';  // ✅ new API function
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Dashboard = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [clubFilter, setClubFilter] = useState('all');
  const [children, setChildren] = useState([]);
  const [checkedInChildren, setCheckedInChildren] = useState([]); // ✅ new state
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadChildren = async () => {
      try {
        setLoading(true);
        const [inHouseData, checkedInData] = await Promise.all([
          getChildren(),
          getCheckedInChildren(), // ✅ fetch both
        ]);
        setChildren(inHouseData);
        setCheckedInChildren(checkedInData);
      } catch (error) {
        toast({
          title: "Error loading children",
          description: error.message,
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };
    loadChildren();
  }, []);

  const filteredChildren = useMemo(() => {
    if (clubFilter === 'all') return children;
    return children.filter(child => child.club === clubFilter);
  }, [children, clubFilter]);

  const getInitials = (name) => {
    if (!name) return 'U';
    const names = name.split(' ');
    return names.length > 1
      ? `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase()
      : name.substring(0, 2).toUpperCase();
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-white">Kids Club Dashboard</h1>
            <p className="mt-2 text-lg text-purple-300">Welcome back, manage your little guests with ease.</p>
          </div>
          <div className="flex items-center space-x-2 mt-4 sm:mt-0">
            <Button
              variant="outline"
              className="bg-white/10 text-white hover:bg-white/20"
              onClick={() => navigate('/search-filter')}
            >
              <SlidersHorizontal className="mr-2 h-4 w-4" /> Search / Filter
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                  <PlusCircle className="mr-2 h-4 w-4" /> Add New...
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-slate-800 border-white/20 text-white">
                <DropdownMenuItem onSelect={() => navigate('/add-stay')} className="cursor-pointer">
                  <BedDouble className="mr-2 h-4 w-4" />
                  <span>New Stay</span>
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => navigate('/add-client')} className="cursor-pointer">
                  <UserPlus className="mr-2 h-4 w-4" />
                  <span>New Client</span>
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => navigate('/add-child')} className="cursor-pointer">
                  <Baby className="mr-2 h-4 w-4" />
                  <span>New Child</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main>
          {loading ? (
            <LoadingDots />
          ) : (
            <>
              <InHouseChildrenCard
                filteredChildren={filteredChildren}
                setClubFilter={setClubFilter}
                getInitials={getInitials}
              />

              <CheckedInChildrenCard
                checkedInChildren={checkedInChildren}
                getInitials={getInitials}
              />
            </>
          )}
        </main>
      </motion.div>
    </div>
  );
};

export default Dashboard;
