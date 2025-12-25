import React, { useState, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { ApiService } from '../services/api';
import { Search, FileText, Clock, AlertCircle } from 'lucide-react';
import type { Note } from '../types';

const SearchNotes: React.FC = () => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<Note[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [hasSearched, setHasSearched] = useState(false);
    const { token } = useAuth();

    const handleSearch = useCallback(async (searchQuery: string) => {
        if (!searchQuery.trim() || !token) return;

        setIsLoading(true);
        setError('');
        setHasSearched(true);

        const result = await ApiService.searchNotes(searchQuery.trim(), token);

        if (result.success && result.data) {
            setResults(result.data);
        } else {
            setError(result.error || 'Failed to search notes');
            setResults([]);
        }

        setIsLoading(false);
    }, [token]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        handleSearch(query);
    };

    const formatDate = (dateString: string) => {
        try {
            return new Date(dateString).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
            });
        } catch {
            return 'Unknown date';
        }
    };

    const truncateContent = (content: string, maxLength: number = 150) => {
        if (content.length <= maxLength) return content;
        return content.substring(0, maxLength) + '...';
    };

    return (
        <div className="space-y-6">
            <div className="bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20">
                <div className="flex items-center gap-3 mb-4">
                    <div className="bg-blue-100 p-2 rounded-full">
                        <Search className="w-5 h-5 text-blue-600" />
                    </div>
                    <h2 className="text-xl font-semibold text-gray-900">Semantic Search</h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search by meaning, not just keywords (e.g., 'animals', 'AI concepts')..."
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                            disabled={isLoading}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading || !query.trim()}
                        className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        <Search className="w-5 h-5" />
                        {isLoading ? 'Searching...' : 'Search Notes'}
                    </button>
                </form>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 p-4 rounded-lg flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-red-500" />
                    <p className="text-red-700">{error}</p>
                </div>
            )}

            {hasSearched && !isLoading && (
                <div className="bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                        Search Results {query && `for "${query}"`}
                    </h3>

                    {results.length === 0 ? (
                        <div className="text-center py-8">
                            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-600">No notes found matching your search</p>
                            <p className="text-sm text-gray-500 mt-2">
                                Try different keywords or create a new note
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {results.map((note) => (
                                <div
                                    key={note.id}
                                    className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 hover:shadow-md transition-all duration-200"
                                >
                                    <div className="flex items-start justify-between mb-3">
                                        <h4 className="text-lg font-medium text-gray-900 line-clamp-1">
                                            {note.title}
                                        </h4>
                                        {note.created_at && (
                                            <div className="flex items-center gap-1 text-sm text-gray-500 ml-4">
                                                <Clock className="w-4 h-4" />
                                                <span>{formatDate(note.created_at)}</span>
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-gray-700 text-sm leading-relaxed">
                                        {truncateContent(note.content)}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default SearchNotes;