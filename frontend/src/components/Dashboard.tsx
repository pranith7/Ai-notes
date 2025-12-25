import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import CreateNote from './CreateNote';
import SearchNotes from './SearchNotes';
import { LogOut, Plus, Search, Brain, User } from 'lucide-react';

const Dashboard: React.FC = () => {
    const [isCreateNoteOpen, setIsCreateNoteOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<'search' | 'create'>('search');
    const { user, logout } = useAuth();

    const handleCreateNoteSuccess = () => {
        // Optionally trigger a refresh of search results or show success message
    };

    const handleTabChange = (tab: 'search' | 'create') => {
        setActiveTab(tab);
        if (tab === 'create') {
            setIsCreateNoteOpen(true);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-transparent to-emerald-600/5"></div>

            {/* Header */}
            <header className="relative border-b border-white/20 bg-white/80 backdrop-blur-sm">
                <div className="max-w-4xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="bg-gradient-to-r from-blue-600 to-emerald-600 p-2 rounded-full">
                                <Brain className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-gray-900">SmartNotes</h1>
                                <p className="text-sm text-gray-600">Intelligent note-taking</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <User className="w-4 h-4" />
                                <span>{user?.username}</span>
                            </div>
                            <button
                                onClick={logout}
                                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200"
                            >
                                <LogOut className="w-4 h-4" />
                                <span>Logout</span>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="relative max-w-4xl mx-auto p-6">
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                        Welcome back, {user?.username}!
                    </h2>
                    <p className="text-gray-600 mb-6">
                        Create and search through your notes using advanced semantic understanding.
                    </p>

                    {/* Action Tabs */}
                    <div className="flex gap-4 mb-6">
                        <button
                            onClick={() => handleTabChange('search')}
                            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${activeTab === 'search'
                                    ? 'bg-blue-600 text-white shadow-lg'
                                    : 'bg-white/80 text-gray-700 hover:bg-white hover:shadow-md'
                                }`}
                        >
                            <Search className="w-5 h-5" />
                            Search Notes
                        </button>

                        <button
                            onClick={() => handleTabChange('create')}
                            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${activeTab === 'create'
                                    ? 'bg-emerald-600 text-white shadow-lg'
                                    : 'bg-white/80 text-gray-700 hover:bg-white hover:shadow-md'
                                }`}
                        >
                            <Plus className="w-5 h-5" />
                            Create Note
                        </button>
                    </div>
                </div>

                {/* Content Area */}
                <div className="space-y-6">
                    <SearchNotes />
                </div>

                {/* Floating Create Button */}
                <button
                    onClick={() => setIsCreateNoteOpen(true)}
                    className="fixed bottom-6 right-6 bg-emerald-600 text-white p-4 rounded-full shadow-lg hover:bg-emerald-700 hover:shadow-xl transition-all duration-200 focus:ring-4 focus:ring-emerald-200"
                    aria-label="Create new note"
                >
                    <Plus className="w-6 h-6" />
                </button>

                {/* Create Note Modal */}
                <CreateNote
                    isOpen={isCreateNoteOpen}
                    onClose={() => setIsCreateNoteOpen(false)}
                    onSuccess={handleCreateNoteSuccess}
                />
            </main>
        </div>
    );
};

export default Dashboard;