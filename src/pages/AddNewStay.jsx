import React, { useState, useEffect } from 'react';
    import { useNavigate } from 'react-router-dom';
    import { motion, AnimatePresence } from 'framer-motion';
    import { ArrowLeft, CalendarPlus as CalendarIcon, Check, ChevronsUpDown } from 'lucide-react';
    import { differenceInYears, format } from 'date-fns';

    import { useData } from '@/contexts/DataContext';
    import { Button } from '@/components/ui/button';
    import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
    import { Input } from '@/components/ui/input';
    import { Label } from '@/components/ui/label';
    import { Switch } from '@/components/ui/switch';
    import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
    import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
    import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from '@/components/ui/command';
    import { Calendar } from '@/components/ui/calendar';
    import { useToast } from '@/components/ui/use-toast';
    import { cn } from '@/lib/utils';

    const Combobox = ({ options, value, onSelect, placeholder, emptyText }) => {
        const [open, setOpen] = useState(false);
        const selectedOption = options.find(option => option.value === value);

        return (
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        className="w-full justify-between bg-white/10 text-white hover:bg-white/20 hover:text-white border-white/20"
                    >
                        {selectedOption ? selectedOption.label : placeholder}
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[--radix-popover-trigger-width] p-0 bg-slate-800 border-white/20 text-white">
                    <Command>
                        <CommandInput placeholder={placeholder} className="h-9 text-white" />
                        <CommandEmpty>{emptyText}</CommandEmpty>
                        <CommandGroup>
                            {options.map((option) => (
                                <CommandItem
                                    key={option.value}
                                    value={option.label}
                                    onSelect={() => {
                                        onSelect(option.value);
                                        setOpen(false);
                                    }}
                                >
                                    {option.label}
                                    <Check
                                        className={cn(
                                            "ml-auto h-4 w-4",
                                            value === option.value ? "opacity-100" : "opacity-0"
                                        )}
                                    />
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </Command>
                </PopoverContent>
            </Popover>
        );
    };

    const AddNewStay = () => {
        const navigate = useNavigate();
        const { clients, children: allChildren } = useData();
        const { toast } = useToast();

        const [selectedClientId, setSelectedClientId] = useState(null);
        const [selectedChildId, setSelectedChildId] = useState(null);
        const [club, setClub] = useState('');
        const [remark, setRemark] = useState('');
        const [isReservation, setIsReservation] = useState(true);
        const [roomNumber, setRoomNumber] = useState('');
        const [arrivalDate, setArrivalDate] = useState(null);
        const [departureDate, setDepartureDate] = useState(null);
        const [childAge, setChildAge] = useState(null);
        const [errors, setErrors] = useState({});

        useEffect(() => {
            if (selectedChildId) {
                const child = allChildren.find(c => c.id === selectedChildId);
                if (child) {
                    setChildAge(differenceInYears(new Date(), new Date(child.birth_date)));
                }
            } else {
                setChildAge(null);
            }
        }, [selectedChildId, allChildren]);

        const clientOptions = clients.map(c => ({ value: c.id, label: c.full_name }));
        const childrenOptions = allChildren.map(c => ({ value: c.id, label: c.full_name }));

        const validate = () => {
            const newErrors = {};
            if (!selectedClientId) newErrors.client = "Client is required.";
            if (!selectedChildId) newErrors.child = "Child is required.";
            if (!club) newErrors.club = "Club selection is required.";
            if (isReservation) {
                if (!roomNumber) newErrors.roomNumber = "Room number is required.";
                if (!arrivalDate) newErrors.arrivalDate = "Arrival date is required.";
                if (!departureDate) newErrors.departureDate = "Departure date is required.";
            }
            setErrors(newErrors);
            return Object.keys(newErrors).length === 0;
        };

        const handleSave = () => {
            if (!validate()) {
                toast({
                    title: "Validation Error",
                    description: "Please fill all required fields.",
                    variant: "destructive",
                });
                return;
            }

            const stayData = {
                client_id: selectedClientId,
                child_id: selectedChildId,
                club,
                remark,
                reservation: isReservation,
                ...(isReservation && {
                    room_number: roomNumber,
                    arrived_date: arrivalDate ? format(arrivalDate, 'yyyy-MM-dd') : null,
                    departure_date: departureDate ? format(departureDate, 'yyyy-MM-dd') : null,
                }),
            };

            console.log("Stay Data to be saved:", JSON.stringify(stayData, null, 2));

            toast({
                title: "Success! 🎉",
                description: "New stay data logged to console. Check your browser's developer tools!",
            });
            
            navigate('/');
        };

        return (
            <div className="container mx-auto p-4 sm:p-6 lg:p-8">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                    <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4 text-white hover:bg-white/10">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
                    </Button>

                    <Card className="glass-card">
                        <CardHeader>
                            <CardTitle className="text-white text-2xl">Add New Stay</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="client" className="text-purple-200">Client</Label>
                                    <Combobox
                                        options={clientOptions}
                                        value={selectedClientId}
                                        onSelect={setSelectedClientId}
                                        placeholder="Select a client..."
                                        emptyText="No client found."
                                    />
                                    {errors.client && <p className="text-red-400 text-sm mt-1">{errors.client}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="child" className="text-purple-200">Child</Label>
                                    <Combobox
                                        options={childrenOptions}
                                        value={selectedChildId}
                                        onSelect={setSelectedChildId}
                                        placeholder="Select a child..."
                                        emptyText="No child found."
                                    />
                                    {errors.child && <p className="text-red-400 text-sm mt-1">{errors.child}</p>}
                                    {childAge !== null && <p className="text-purple-300 text-sm mt-2">Age: {childAge} years old</p>}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="club" className="text-purple-200">Club</Label>
                                    <Select onValueChange={setClub} value={club}>
                                        <SelectTrigger className="w-full bg-white/10 text-white border-white/20">
                                            <SelectValue placeholder="Select a club" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-slate-800 border-white/20 text-white">
                                            <SelectItem value="mini">Mini Club</SelectItem>
                                            <SelectItem value="kidz">Kidz Club</SelectItem>
                                            <SelectItem value="rush">Rush Club</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors.club && <p className="text-red-400 text-sm mt-1">{errors.club}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="remark" className="text-purple-200">Remark (Optional)</Label>
                                    <Input id="remark" value={remark} onChange={(e) => setRemark(e.target.value)} placeholder="Any special notes..." className="bg-white/10 text-white border-white/20 placeholder:text-purple-300/50" />
                                </div>
                            </div>

                            <div className="flex items-center space-x-2 pt-4">
                                <Switch id="reservation-mode" checked={isReservation} onCheckedChange={setIsReservation} />
                                <Label htmlFor="reservation-mode" className="text-purple-200">Is this a reservation?</Label>
                            </div>

                            <AnimatePresence>
                                {isReservation && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="roomNumber" className="text-purple-200">Room Number</Label>
                                                <Input id="roomNumber" value={roomNumber} onChange={(e) => setRoomNumber(e.target.value)} placeholder="e.g., 101" className="bg-white/10 text-white border-white/20 placeholder:text-purple-300/50" />
                                                {errors.roomNumber && <p className="text-red-400 text-sm mt-1">{errors.roomNumber}</p>}
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="arrivalDate" className="text-purple-200">Arrival Date</Label>
                                                <Popover>
                                                    <PopoverTrigger asChild>
                                                        <Button variant={"outline"} className={cn("w-full justify-start text-left font-normal bg-white/10 text-white hover:bg-white/20 hover:text-white border-white/20", !arrivalDate && "text-muted-foreground")}>
                                                            <CalendarIcon className="mr-2 h-4 w-4" />
                                                            {arrivalDate ? format(arrivalDate, "PPP") : <span>Pick a date</span>}
                                                        </Button>
                                                    </PopoverTrigger>
                                                    <PopoverContent className="w-auto p-0 bg-slate-800 border-white/20">
                                                        <Calendar mode="single" selected={arrivalDate} onSelect={setArrivalDate} initialFocus className="text-white" />
                                                    </PopoverContent>
                                                </Popover>
                                                {errors.arrivalDate && <p className="text-red-400 text-sm mt-1">{errors.arrivalDate}</p>}
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="departureDate" className="text-purple-200">Departure Date</Label>
                                                <Popover>
                                                    <PopoverTrigger asChild>
                                                        <Button variant={"outline"} className={cn("w-full justify-start text-left font-normal bg-white/10 text-white hover:bg-white/20 hover:text-white border-white/20", !departureDate && "text-muted-foreground")}>
                                                            <CalendarIcon className="mr-2 h-4 w-4" />
                                                            {departureDate ? format(departureDate, "PPP") : <span>Pick a date</span>}
                                                        </Button>
                                                    </PopoverTrigger>
                                                    <PopoverContent className="w-auto p-0 bg-slate-800 border-white/20">
                                                        <Calendar mode="single" selected={departureDate} onSelect={setDepartureDate} initialFocus className="text-white" />
                                                    </PopoverContent>
                                                </Popover>
                                                {errors.departureDate && <p className="text-red-400 text-sm mt-1">{errors.departureDate}</p>}
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="flex justify-end pt-6">
                                <Button onClick={handleSave} className="bg-purple-600 hover:bg-purple-700 text-white">Save Stay</Button>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        );
    };

    export default AddNewStay;