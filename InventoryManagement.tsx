import React, { useState } from 'react';
import { db } from '../services/db';
import { InventoryItem } from '../types';
import { Boxes, AlertTriangle, Plus, CheckCircle2 } from 'lucide-react';
import { Modal } from '../components/common/Modal';

export const InventoryManagement: React.FC = () => {
  const inventory = db.getInventory();
  const settings = db.getSettings();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState<InventoryItem['category']>('Reagent');
  const [batchNo, setBatchNo] = useState('');
  const [quantity, setQuantity] = useState(100);
  const [unit, setUnit] = useState('Tubes');
  const [minQuantity, setMinQuantity] = useState(50);
  const [expiryDate, setExpiryDate] = useState('2027-12-31');
  const [unitPrice, setUnitPrice] = useState(15);
  const [vendor, setVendor] = useState('BD Diagnostics');

  const [successMsg, setSuccessMsg] = useState('');

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !batchNo) return;

    const newItem: InventoryItem = {
      id: 'inv-item-' + Date.now(),
      itemCode: 'ITEM-' + Date.now().toString().slice(-4),
      name,
      category,
      batchNo,
      quantity,
      unit,
      minQuantity,
      expiryDate,
      unitPrice,
      vendor,
      location: 'Cabinet A-1'
    };

    db.saveInventoryItem(newItem);
    db.addAuditLog('INVENTORY_ITEM_ADDED', 'Inventory', `Added stock item ${name} (${quantity} ${unit})`);
    setSuccessMsg(`Inventory item ${name} saved successfully!`);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Boxes className="w-6 h-6 text-amber-600" />
            Reagent Stock & Lab Inventory Management
          </h2>
          <p className="text-xs text-slate-500">Track reagent expiry dates, blood tube inventory, batch numbers, and reorder levels</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add Inventory Item
        </button>
      </div>

      {successMsg && (
        <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          {successMsg}
        </div>
      )}

      {/* Inventory Items Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4">Item Code</th>
                <th className="py-3.5 px-4">Item Name</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Batch No</th>
                <th className="py-3.5 px-4">Stock Quantity</th>
                <th className="py-3.5 px-4">Expiry Date</th>
                <th className="py-3.5 px-4">Vendor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-semibold text-slate-800 dark:text-slate-200">
              {inventory.map(item => {
                const isLow = item.quantity <= item.minQuantity;
                const isExpiringSoon = new Date(item.expiryDate).getTime() - new Date().getTime() < 30 * 24 * 60 * 60 * 1000;

                return (
                  <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-900 dark:text-slate-100">{item.itemCode}</td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900 dark:text-slate-100">{item.name}</div>
                      <div className="text-[10px] text-slate-400">Min Reorder Level: {item.minQuantity} {item.unit}</div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">{item.category}</td>
                    <td className="py-3.5 px-4 font-mono font-bold">{item.batchNo}</td>
                    <td className="py-3.5 px-4">
                      {isLow ? (
                        <span className="px-2.5 py-1 bg-amber-100 text-amber-900 font-black rounded text-[11px] inline-flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3 text-amber-600" /> {item.quantity} {item.unit} (LOW STOCK)
                        </span>
                      ) : (
                        <span className="font-black text-emerald-600">{item.quantity} {item.unit}</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-semibold">
                      {isExpiringSoon ? (
                        <span className="text-rose-600 font-extrabold">{item.expiryDate} (EXPIRING SOON)</span>
                      ) : (
                        <span>{item.expiryDate}</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-slate-500">{item.vendor}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Reagent / Stock Item">
        <form onSubmit={handleSaveItem} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-bold mb-1">Item Name *</label>
              <input
                type="text"
                required
                placeholder="EDTA Vacuum Tubes 3ml"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full p-2 border rounded font-bold"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Category</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as any)}
                className="w-full p-2 border rounded font-bold"
              >
                <option value="Blood Tubes">Blood Tubes</option>
                <option value="Reagent">Reagent</option>
                <option value="Test Kit">Test Kit</option>
                <option value="Consumables">Consumables</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block font-bold mb-1">Batch Number *</label>
              <input
                type="text"
                required
                placeholder="B2026-09A"
                value={batchNo}
                onChange={e => setBatchNo(e.target.value)}
                className="w-full p-2 border rounded font-mono font-bold"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Stock Quantity</label>
              <input
                type="number"
                value={quantity}
                onChange={e => setQuantity(Number(e.target.value))}
                className="w-full p-2 border rounded font-bold"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Min Reorder Level</label>
              <input
                type="number"
                value={minQuantity}
                onChange={e => setMinQuantity(Number(e.target.value))}
                className="w-full p-2 border rounded font-bold text-amber-600"
              />
            </div>
          </div>

          <button type="submit" className="w-full py-3 bg-red-600 text-white font-extrabold rounded-xl">
            Save Stock Item
          </button>
        </form>
      </Modal>
    </div>
  );
};
