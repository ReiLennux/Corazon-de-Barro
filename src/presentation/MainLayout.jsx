import { Outlet } from 'react-router-dom';
import CBNavbar from './components/navigation/navbar';

function MainLayout() {
    return (
        <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
            <main className="flex-1 ">
                <CBNavbar />
                <Outlet />
            </main>
        </div>
    );
}
export default MainLayout;
