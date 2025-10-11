import React, { useState, useEffect } from 'react';
    import { useNavigate } from 'react-router-dom';
    import { color, motion } from 'framer-motion';
    import { ArrowLeft, Calendar as CalendarIcon } from 'lucide-react';
    import { differenceInYears, format } from 'date-fns';

    import { Button } from '@/components/ui/button';
    import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
    import { Input } from '@/components/ui/input';
    import { Label } from '@/components/ui/label';
    import { Textarea } from '@/components/ui/textarea';
    import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
    import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
    import { Calendar } from '@/components/ui/calendar';
    import { useToast } from '@/components/ui/use-toast';
    import { cn } from '@/lib/utils';

    const AddChild = () => {
        const navigate = useNavigate();
        const { toast } = useToast();

        const [fullName, setFullName] = useState('');
        const [birthDate, setBirthDate] = useState(null);
        const [age, setAge] = useState(null);
        const [allergy, setAllergy] = useState('none');
        const [specialNeed, setSpecialNeed] = useState('none');
        const [remark, setRemark] = useState('');
        const [diet, setDiet] = useState('none');
        const [sex, setSex] = useState('none');
        const [mainLang, setMainLang] = useState('fr');
        const [errors, setErrors] = useState({});

        useEffect(() => {
            if (birthDate) {
                setAge(differenceInYears(new Date(), birthDate));
            } else {
                setAge(null);
            }
        }, [birthDate]);

        const validate = () => {
            const newErrors = {};
            if (!fullName.trim()) newErrors.fullName = "Full Name is required.";
            if (!birthDate) newErrors.birthDate = "Birth Date is required.";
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

            const childData = {
                full_name: fullName,
                birth_date: birthDate ? format(birthDate, 'yyyy-MM-dd') : null,
                allergy: allergy,
                special_need: specialNeed,
                remark: remark,
                diet: diet,
                sex: sex,
                main_lang: mainLang,
            };

            console.log("Child Data to be saved:", JSON.stringify(childData, null, 2));

            toast({
                title: "Success! 🎉",
                description: "New child data logged to console. Check your browser's developer tools!",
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
                            <CardTitle className="text-white text-2xl">Add New Child</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="fullName" className="text-purple-200">Full Name</Label>
                                    <Input id="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="e.g., Jane Doe" className="bg-white/10 text-white border-white/20 placeholder:text-purple-300/50" />
                                    {errors.fullName && <p className="text-red-400 text-sm mt-1">{errors.fullName}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="birthDate" className="text-purple-200">Birth Date</Label>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button variant={"outline"} className={cn("w-full justify-start text-left font-normal bg-white/10 text-white hover:bg-white/20 hover:text-white border-white/20", !birthDate && "text-muted-foreground")}>
                                                <CalendarIcon className="mr-2 h-4 w-4" />
                                                {birthDate ? format(birthDate, "PPP") : <span>Pick a date</span>}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0 bg-slate-800 border-white/20">
                                            <Calendar mode="single" selected={birthDate} onSelect={setBirthDate} captionLayout="dropdown-buttons" fromYear={2010} toYear={2025} initialFocus className="text-white" />
                                        </PopoverContent>
                                    </Popover>
                                    {errors.birthDate && <p className="text-red-400 text-sm mt-1">{errors.birthDate}</p>}
                                    {age !== null && <p className="text-purple-300 text-sm mt-2">Calculated Age: {age} years old</p>}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="allergy" className="text-purple-200">Allergy</Label>
                                    <Input id="allergy" value={allergy} onChange={(e) => setAllergy(e.target.value)} className="bg-white/10 text-white border-white/20" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="specialNeed" className="text-purple-200">Special Need</Label>
                                    <Input id="specialNeed" value={specialNeed} onChange={(e) => setSpecialNeed(e.target.value)} className="bg-white/10 text-white border-white/20" />
                                </div>
                                
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="diet" className="text-purple-200">Diet</Label>
                                    <Input id="diet" value={diet} onChange={(e) => setDiet(e.target.value)} className="bg-white/10 text-white border-white/20" />
                                </div>
                                 <div className="space-y-2">
                                    <Label htmlFor="sex" className="text-purple-200">Sex</Label>
                                    <Select onValueChange={setSex} defaultValue="Boy">
                                        <SelectTrigger className="w-full bg-white/10 text-white border-white/20">
                                            <SelectValue placeholder="Select Sex" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-slate-800 border-white/20 text-white">
                                            <SelectItem value="boy">Boy</SelectItem>
                                            <SelectItem value="girl">Girl</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="mainLang" className="text-purple-200">Main Language</Label>
                                    <Select onValueChange={setMainLang} defaultValue="fr">
                                        <SelectTrigger className="w-full bg-white/10 text-white border-white/20">
                                            <SelectValue placeholder="Select a language" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-slate-800 border-white/20 text-white">
                                            <SelectItem value="fr">French</SelectItem>
                                            <SelectItem value="en">English</SelectItem>
                                            <SelectItem value="es">Spanish</SelectItem>
                                            <SelectItem value="ar">Arabic</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="remark" className="text-purple-200">Remark (Optional)</Label>
                                <Textarea id="remark" value={remark} onChange={(e) => setRemark(e.target.value)} placeholder="Any notes about the child..." className="bg-white/10 text-white border-white/20 placeholder:text-purple-300/50" />
                            </div>

                            <div className="flex justify-end pt-6">
                                <Button onClick={handleSave} className="bg-purple-600 hover:bg-purple-700 text-white">Save Child</Button>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        );
    };

    export default AddChild;