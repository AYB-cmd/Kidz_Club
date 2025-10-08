import React, { useState } from 'react';
    import { useNavigate } from 'react-router-dom';
    import { motion } from 'framer-motion';
    import { ArrowLeft } from 'lucide-react';

    import { Button } from '@/components/ui/button';
    import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
    import { Input } from '@/components/ui/input';
    import { Label } from '@/components/ui/label';
    import { Switch } from '@/components/ui/switch';
    import { Textarea } from '@/components/ui/textarea';
    import { useToast } from '@/components/ui/use-toast';

    const AddClient = () => {
        const navigate = useNavigate();
        const { toast } = useToast();

        const [fullName, setFullName] = useState('');
        const [isParent, setIsParent] = useState(false);
        const [remark, setRemark] = useState('');
        const [phone, setPhone] = useState('');
        const [errors, setErrors] = useState({});

        const validate = () => {
            const newErrors = {};
            if (!fullName.trim()) newErrors.fullName = "Full Name is required.";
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

            const clientData = {
                full_name: fullName,
                parent: isParent,
                remark,
                phone,
            };

            console.log("Client Data to be saved:", JSON.stringify(clientData, null, 2));

            toast({
                title: "Success! 🎉",
                description: "New client data logged to console. Check your browser's developer tools!",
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
                            <CardTitle className="text-white text-2xl">Add New Client</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="fullName" className="text-purple-200">Full Name</Label>
                                    <Input id="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="e.g., John Doe" className="bg-white/10 text-white border-white/20 placeholder:text-purple-300/50" />
                                    {errors.fullName && <p className="text-red-400 text-sm mt-1">{errors.fullName}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="phone" className="text-purple-200">Phone (Optional)</Label>
                                    <Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="e.g., 123-456-7890" className="bg-white/10 text-white border-white/20 placeholder:text-purple-300/50" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="remark" className="text-purple-200">Remark (Optional)</Label>
                                <Textarea id="remark" value={remark} onChange={(e) => setRemark(e.target.value)} placeholder="Any notes about the client..." className="bg-white/10 text-white border-white/20 placeholder:text-purple-300/50" />
                            </div>

                            <div className="flex items-center space-x-2 pt-4">
                                <Switch id="parent-toggle" checked={isParent} onCheckedChange={setIsParent} />
                                <Label htmlFor="parent-toggle" className="text-purple-200">Is this person a parent?</Label>
                            </div>

                            <div className="flex justify-end pt-6">
                                <Button onClick={handleSave} className="bg-purple-600 hover:bg-purple-700 text-white">Save Client</Button>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        );
    };

    export default AddClient;