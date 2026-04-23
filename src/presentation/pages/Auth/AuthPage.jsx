import { useState } from "react";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import GettingMessage from "./GettingMessage";

const AuthPage = () => {
    const [isRegister, setIsRegister] = useState(false);

    const handleRegisterClick = () => {
        setIsRegister(!isRegister);
    };

    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="grid grid-cols-1 lg:grid-cols-8 w-full h-screen shadow-2xl overflow-hidden">
                <div className={`${!isRegister ? 'flex' : 'hidden'} lg:flex ${!isRegister ? 'lg:col-span-5' : 'lg:hidden'} p-6 sm:p-10 flex-col justify-center`}>
                    <LoginForm />
                </div>
                <div className={`${isRegister ? 'hidden' : 'hidden'} lg:flex dark:bg-gray-900 bg-gray-400 lg:col-span-3 flex-col justify-center items-center text-center text-white overflow-hidden relative`}>
                    <GettingMessage isRegister={isRegister} handleRegisterClick={handleRegisterClick} />
                </div>
                <div className={`${isRegister ? 'flex' : 'hidden'} lg:flex ${isRegister ? 'lg:col-span-5' : 'lg:hidden'} p-6 sm:p-10 flex-col justify-center`}>
                    <RegisterForm />
                </div>

                <div className="hidden lg:flex dark:bg-gray-900 bg-gray-400 lg:col-span-3 flex-col justify-center items-center text-center text-white overflow-hidden relative">
                    <GettingMessage isRegister={isRegister} handleRegisterClick={handleRegisterClick} />
                </div>
            </div>

            <div className="lg:hidden fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
                <button
                    onClick={handleRegisterClick}
                    className="px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                    {isRegister ? 'Ya tengo cuenta' : 'Crear cuenta nueva'}
                </button>
            </div>
        </div>
    );
};

export default AuthPage;