import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { orderApi, inventoryApi, notificationApi } from '../api/axios';
import { Package, ShoppingCart, Bell, Server } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, colorClass }) => (
    <motion.div 
        whileHover={{ y: -5 }}
        className="glass-card p-6 rounded-2xl flex items-center justify-between"
    >
        <div>
            <p className="text-sm text-textMuted font-medium mb-1">{title}</p>
            <h3 className="text-3xl font-bold tracking-tight">{value}</h3>
        </div>
        <div className={`p-4 rounded-xl ${colorClass}`}>
            <Icon size={24} className="text-white" />
        </div>
    </motion.div>
);

const Dashboard = () => {
    const [stats, setStats] = useState({ orders: 0, products: 0, notifications: 0 });

    const fetchStats = async () => {
        try {
            const [ordersRes, inventoryRes, notificationsRes] = await Promise.all([
                orderApi.get('/orders').catch(() => ({ data: [] })),
                inventoryApi.get('/inventory/products').catch(() => ({ data: [] })),
                notificationApi.get('/notifications').catch(() => ({ data: [] }))
            ]);
            setStats({
                orders: ordersRes.data.length,
                products: inventoryRes.data.length,
                notifications: notificationsRes.data.length
            });
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchStats();
        const interval = setInterval(fetchStats, 3000);
        return () => clearInterval(interval);
    }, []);

    const flowSteps = ["Order Created", "Inventory Reserved", "Payment Completed", "Notification Sent"];

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div>
                <h1 className="text-3xl font-bold">System Status</h1>
                <p className="text-textMuted mt-1">Real-time overview of your event-driven microservices.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Total Orders" value={stats.orders} icon={ShoppingCart} colorClass="bg-blue-600 shadow-lg shadow-blue-600/30" />
                <StatCard title="Total Products" value={stats.products} icon={Package} colorClass="bg-emerald-600 shadow-lg shadow-emerald-600/30" />
                <StatCard title="Notifications" value={stats.notifications} icon={Bell} colorClass="bg-purple-600 shadow-lg shadow-purple-600/30" />
            </div>

            <div className="mt-12 glass-card p-8 rounded-3xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-20 pointer-events-none"></div>
                <h2 className="text-xl font-bold mb-8 flex items-center gap-2">
                    <Server size={20} className="text-primary" />
                    Live Event Flow Architecture
                </h2>
                
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    {flowSteps.map((step, index) => (
                        <div key={index} className="flex items-center w-full justify-between group">
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.2 }}
                                className="w-full text-center relative z-10"
                            >
                                <div className="bg-surface border border-gray-700/50 rounded-xl p-4 shadow-xl transition-all group-hover:border-primary/50 relative">
                                    <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent rounded-xl pointer-events-none"></div>
                                    <span className="text-sm font-semibold text-gray-300 block">{step}</span>
                                    {index === 0 && <span className="text-xs text-blue-400 mt-1 block">Order Service</span>}
                                    {index === 1 && <span className="text-xs text-emerald-400 mt-1 block">Inventory Service</span>}
                                    {index === 2 && <span className="text-xs text-yellow-400 mt-1 block">Payment Service</span>}
                                    {index === 3 && <span className="text-xs text-purple-400 mt-1 block">Notification Service</span>}
                                </div>
                            </motion.div>
                            {index < flowSteps.length - 1 && (
                                <motion.div 
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: index * 0.2 + 0.1 }}
                                    className="hidden md:flex w-16 h-[2px] bg-gradient-to-r from-gray-600 to-primary/50 relative mx-4"
                                >
                                    <motion.div 
                                        animate={{ x: [0, 64] }}
                                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                                        className="w-2 h-2 rounded-full bg-primary absolute -top-[3px] shadow-[0_0_10px_2px_rgba(59,130,246,0.8)]"
                                    />
                                </motion.div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
