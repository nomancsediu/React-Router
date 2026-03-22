import React from 'react';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import { Outlet, useNavigation } from 'react-router';

const Root = () => {
    const navigation = useNavigation();
    const isLoading = navigation.state === 'loading';
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            {isLoading && (
                <div className="fixed top-0 left-0 w-full z-50">
                    <progress className="progress progress-primary w-full"></progress>
                </div>
            )}
            <main className="flex-1">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default Root;
