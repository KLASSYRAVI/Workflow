import { useState, useEffect } from 'react';
import { orderApi, inventoryApi } from '../api/axios';
import { motion } from 'framer-motion';
import { ShoppingBag, Loader2 } from 'lucide-react';

const OrderCreation = () => {
    const [products, setProducts] = useState([]);
    const [formData, setFormData] = useState({ productId: '', quantity: 1, userId: 'USER-123' });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    useEffect(() => {
        inventoryApi.get('/inventory/products')
            .then(res => setProducts(res.data))
            .catch(err => console.error(err));
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);
        try {
            await orderApi.post('/orders', formData);
            setMessage({ type: 'success', text: 'Order Created Successfully! Event Published.' });
            setFormData({ ...formData, quantity: 1 });
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to create order' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div>
                <h1 className="text-3xl font-bold">New Order</h1>
                <p className="text-textMuted mt-1">Initiate a transaction to see the event flow in action.</p>
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-8 rounded-3xl"
            >
                {message && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className={`mb-6 p-4 rounded-xl border ${message.type === 'success' ? 'bg-emerald-900/20 border-emerald-500/30 text-emerald-400' : 'bg-red-900/20 border-red-500/30 text-red-400'}`}
                    >
                        {message.text}
                    </motion.div>
                )}
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium mb-2 text-gray-300">Select Product</label>
                        <select 
                            required
                            className="w-full bg-surface border border-gray-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors appearance-none"
                            value={formData.productId}
                            onChange={(e) => setFormData({...formData, productId: e.target.value})}
                        >
                            <option value="" disabled>Choose a product...</option>
                            {products.map(p => (
                                <option key={p.id} value={p.id}>{p.name} - ${p.price} ({p.stock} in stock)</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2 text-gray-300">Quantity</label>
                        <input 
                            type="number"
                            min="1"
                            required
                            className="w-full bg-surface border border-gray-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                            value={formData.quantity}
                            onChange={(e) => setFormData({...formData, quantity: parseInt(e.target.value)})}
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium mb-2 text-gray-300">Simulated User ID</label>
                        <input 
                            type="text"
                            required
                            className="w-full bg-surface border border-gray-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                            value={formData.userId}
                            onChange={(e) => setFormData({...formData, userId: e.target.value})}
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading || !formData.productId}
                        className="w-full bg-primary hover:bg-blue-600 text-white font-medium py-3 px-4 rounded-xl transition-all shadow-lg shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {loading ? <Loader2 className="animate-spin" size={20} /> : <ShoppingBag size={20} />}
                        {loading ? 'Processing...' : 'Place Order via Kafka'}
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

export default OrderCreation;
