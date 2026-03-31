import { useState, useEffect } from 'react';
import { orderApi } from '../api/axios';
import { motion } from 'framer-motion';
import { Receipt } from 'lucide-react';

const OrdersHistory = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            const res = await orderApi.get('/orders');
            // Sort by latest
            const sorted = res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            setOrders(sorted);
            setLoading(false);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
        const interval = setInterval(fetchOrders, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-3">
                        <Receipt size={28} className="text-primary" />
                        Order Registry
                    </h1>
                    <p className="text-textMuted mt-1">Logs of all initiated orders.</p>
                </div>
            </div>

            {loading ? (
                <div className="text-center py-20 text-gray-500">Loading orders...</div>
            ) : (
                <div className="glass-card rounded-3xl overflow-hidden border border-gray-800/50">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-surface/50 border-b border-gray-800">
                                    <th className="py-4 px-6 text-sm font-semibold text-gray-300">Order ID</th>
                                    <th className="py-4 px-6 text-sm font-semibold text-gray-300">Product ID</th>
                                    <th className="py-4 px-6 text-sm font-semibold text-gray-300">User ID</th>
                                    <th className="py-4 px-6 text-sm font-semibold text-gray-300">Quantity</th>
                                    <th className="py-4 px-6 text-sm font-semibold text-gray-300">Initial Status</th>
                                    <th className="py-4 px-6 text-sm font-semibold text-gray-300">Time</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map((order, i) => (
                                    <motion.tr 
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        key={order.id} 
                                        className="border-b border-gray-800/50 hover:bg-white/[0.02] transition-colors"
                                    >
                                        <td className="py-4 px-6 font-mono text-xs text-gray-400">{order.id}</td>
                                        <td className="py-4 px-6 font-medium">{order.productId}</td>
                                        <td className="py-4 px-6 text-gray-300">{order.userId}</td>
                                        <td className="py-4 px-6 font-semibold">{order.quantity}</td>
                                        <td className="py-4 px-6">
                                            <span className="bg-blue-900/40 text-blue-400 border border-blue-500/20 px-2 py-1 rounded text-xs font-semibold">
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6 text-sm text-gray-400">
                                            {new Date(order.createdAt).toLocaleString()}
                                        </td>
                                    </motion.tr>
                                ))}
                                {orders.length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="py-12 text-center text-gray-500">No orders found</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default OrdersHistory;
