    import React from 'react';
    import { Helmet } from 'react-helmet';
    import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
    import Dashboard from '@/pages/Dashboard';
    import AddNewStay from '@/pages/AddNewStay';
    import AddClient from '@/pages/AddClient';
    import AddChild from '@/pages/AddChild';
    import SearchFilter from '@/pages/SearchFilter';

    function App() {
        return (
            <>
                <Helmet>
                    <title>Kids Club Management</title>
                    <meta name="description" content="Modern Kids Club Management System for Hotels" />
                    <link rel="preconnect" href="https://fonts.googleapis.com" />
                    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
                    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
                </Helmet>
                <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 text-white font-sans">
                    <Router>
                        <Routes>
                            <Route path="/" element={<Dashboard />} />
                            <Route path="/add-stay" element={<AddNewStay />} />
                            <Route path="/add-client" element={<AddClient />} />
                            <Route path="/add-child" element={<AddChild />} />
                            <Route path="/search-filter" element={<SearchFilter />} />
                        </Routes>
                    </Router>
                </div>
            </>
        );
    }

    export default App;