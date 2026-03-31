import { useState, useEffect } from 'react';
import { notificationApi } from '../api/axios';
import { motion, AnimatePresence } from 'framer-motion';
import { BellRing, CheckCircle, XCircle } from 'lucide-react';

const Notifications = () => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchNotifications = async () => {
        try {
            const res = await notificationApi.get('/notifications');
            setNotifications(res.data);
            setLoading(false);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNotifications();
        const interval = setInterval(fetchNotifications, 2000); // Poll faster to see events simulated
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-3">
                        <BellRing size={28} className="text-primary" />
                        Live Event Log
                    </h1>
                    <p className="text-textMuted mt-1">Final outcome of the Saga/Event-driven flow.</p>
                </div>
            </div>

            {loading ? (
                <div className="text-center py-20 text-gray-500">Connecting to socket stream...</div>
            ) : (
                <div className="space-y-4">
                    <AnimatePresence>
                        {notifications.map((notif, i) => (
                            <motion.div 
                                key={notif.id}
                                initial={{ opacity: 0, x: -20, scale: 0.95 }}
                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                className="glass-card p-5 rounded-2xl flex items-start gap-4 shadow-xl"
                            >
                                <div className="mt-1">
                                    {notif.status === 'SUCCESS' ? (
                                        <CheckCircle size={24} className="text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
                                    ) : (
                                        <XCircle size={24} className="text-red-400 drop-shadow-[0_0_8px_rgba(248,113,113,0.5)]" />
                                    )}
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start mb-1">
                                        <h4 className="font-semibold text-lg">{notif.status === 'SUCCESS' ? 'Order Processed' : 'Order Failed'}</h4>
                                        <span className="text-xs text-gray-500 font-mono bg-surface px-2 py-1 rounded">
                                            {new Date(notif.createdAt).toLocaleTimeString()}
                                        </span>
                                    </div>
                                    <p className="text-gray-300">{notif.message}</p>
                                    <div className="mt-3 text-xs text-gray-500 font-mono">
                                        Order Ref: {notif.orderId}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {notifications.length === 0 && (
                        <div className="text-center py-20 text-gray-500 glass-card rounded-2xl">
                            Waiting for events... Create an order to see the flow.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Notifications;
