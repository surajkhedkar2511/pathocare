import React from 'react';
import { UserRole, User } from '../../types';
import { db } from '../../services/db';
import { Shield, UserCheck } from 'lucide-react';

interface RoleSwitcherProps {
  currentUser: User;
  onRoleChange: (newUser: User) => void;
}

export const RoleSwitcher: React.FC<RoleSwitcherProps> = ({ currentUser, onRoleChange }) => {
  const users = db.getUsers();

  const handleRoleSelect = (role: UserRole) => {
    const targetUser = users.find(u => u.role === role) || {
      ...currentUser,
      role
    };
    db.setCurrentUser(targetUser);
    onRoleChange(targetUser);
  };

  const roles: { role: UserRole; label: string; color: string }[] = [
    { role: 'admin', label: 'Admin', color: 'bg-purple-600' },
    { role: 'receptionist', label: 'Reception', color: 'bg-blue-600' },
    { role: 'technician', label: 'Lab Tech', color: 'bg-emerald-600' },
    { role: 'doctor', label: 'Doctor', color: 'bg-rose-600' },
    { role: 'accountant', label: 'Accounts', color: 'bg-amber-600' }
  ];

  return (
    <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs">
      <div className="flex items-center gap-1 px-2 text-slate-500 font-bold hidden sm:flex">
        <Shield className="w-3.5 h-3.5 text-brand-500" />
        <span>Role:</span>
      </div>
      <div className="flex items-center gap-1 overflow-x-auto">
        {roles.map(r => (
          <button
            key={r.role}
            onClick={() => handleRoleSelect(r.role)}
            className={`px-2.5 py-1 rounded-md font-bold transition-all flex items-center gap-1 whitespace-nowrap ${
              currentUser.role === r.role
                ? `${r.color} text-white shadow-sm ring-2 ring-white/20`
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {currentUser.role === r.role && <UserCheck className="w-3 h-3" />}
            {r.label}
          </button>
        ))}
      </div>
    </div>
  );
};
