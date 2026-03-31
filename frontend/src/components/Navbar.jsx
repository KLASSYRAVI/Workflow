import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, ShoppingCart, Package, History, Bell } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
    const location = useLocation();

    const links = [
        { path: '/', name: 'Dashboard', icon: <LayoutDashboard size={20} /> },
        { path: '/create-order', name: 'Create Order', icon: <ShoppingCart size={20} /> },
        { path: '/inventory', name: 'Inventory', icon: <Package size={20} /> },
        { path: '/orders', name: 'Orders History', icon: <History size={20} /> },
        { path: '/notifications', name: 'Notifications', icon: <Bell size={20} /> },
    ];

    return (
        <div className="w-64 h-screen fixed top-0 left-0 bg-surface border-r border-gray-800 p-6 flex flex-col gap-8 z-50">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center font-bold text-white shadow-lg shadow-primary/20">ED</div>
                <h1 className="text-xl font-bold tracking-tight">Event Flow</h1>
            </div>
            
            <nav className="flex flex-col gap-2">
                {links.map((link) => {
                    const isActive = location.pathname === link.path;
                    return (
                        <Link key={link.path} to={link.path} className="relative">
                            {isActive && (
                                <motion.div 
                                    layoutId="nav-bg"
                                    className="absolute inset-0 bg-gray-800/50 rounded-xl"
                                    initial={false}
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}
                            <div className={`relative flex items-center gap-3 p-3 rounded-xl transition-colors ${isActive ? 'text-white' : 'text-textMuted hover:text-white'}`}>
                                {link.icon}
                                <span className="font-medium text-sm">{link.name}</span>
                            </div>
                        </Link>
                    )
                })}
            </nav>
        </div>
    );
};

export default Navbar;
