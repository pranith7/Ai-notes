import React, { useState } from 'react';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import { Brain } from 'lucide-react';

const AuthPage: React.FC = () => {
    const [isLogin, setIsLogin] = useState(true);

    const toggleForm = () => {
        setIsLogin(!isLogin);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-transparent to-emerald-600/5"></div>

            <div className="relative w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-3 mb-4">
                        <div className="bg-gradient-to-r from-blue-600 to-emerald-600 p-3 rounded-full">
                            <Brain className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900">SmartNotes</h1>
                    </div>
                    <p className="text-gray-600">
                        Intelligent note-taking with semantic search
                    </p>
                </div>

                {isLogin ? (
                    <LoginForm onToggleForm={toggleForm} />
                ) : (
                    <RegisterForm onToggleForm={toggleForm} />
                )}
            </div>
        </div>
    );
};

export default AuthPage;