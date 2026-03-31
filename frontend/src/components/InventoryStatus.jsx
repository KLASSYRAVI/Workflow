import { useState, useEffect } from 'react';
import { inventoryApi } from '../api/axios';
import { motion } from 'framer-motion';
import { PackageSearch, Database } from 'lucide-react';

const InventoryStatus = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchInventory = async () => {
        try {
            const res = await inventoryApi.get('/inventory/products');
            setProducts(res.data);
            setLoading(false);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInventory();
        const interval = setInterval(fetchInventory, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-3">
                        <Database size={28} className="text-primary" />
                        Inventory Database
                    </h1>
                    <p className="text-textMuted mt-1">Live stock levels powered by Postgres & Redis.</p>
                </div>
                <div className="text-xs px-3 py-1.5 bg-emerald-900/40 text-emerald-400 rounded-full border border-emerald-500/20 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    Auto-syncing
                </div>
            </div>

            {loading ? (
                <div className="text-center py-20 text-gray-500">Loading inventory...</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map((product, index) => (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            key={product.id}
                            className="glass-card p-6 rounded-2xl border border-gray-800 hover:border-gray-700 transition-colors"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-surface rounded-xl">
                                    <PackageSearch size={24} className="text-blue-400" />
                                </div>
                                <span className="bg-gray-800 text-xs font-mono px-2 py-1 rounded text-gray-400">{product.id}</span>
                            </div>
                            <h3 className="text-xl font-bold mb-1">{product.name}</h3>
                            <p className="text-gray-400 font-medium mb-6">${product.price.toFixed(2)}</p>
                            
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-gray-400">Available Stock</span>
                                    <span className={`font-bold ${product.stock > 10 ? 'text-emerald-400' : product.stock > 0 ? 'text-yellow-400' : 'text-red-400'}`}>
                                        {product.stock} units
                                    </span>
                                </div>
                                <div className="w-full bg-gray-800 rounded-full h-2">
                                    <div 
                                        className={`h-2 rounded-full transition-all duration-500 ${product.stock > 10 ? 'bg-emerald-500' : product.stock > 0 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                        style={{ width: `${Math.min((product.stock / 100) * 100, 100)}%` }}
                                    ></div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default InventoryStatus;
