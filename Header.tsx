import React, { useState, useRef, useEffect } from 'react';
import { User, Branch, LabSettings } from '../../types';
import { QuickSearchModal } from '../common/QuickSearchModal';
import { Moon, Sun, Menu, Bell, FlaskConical, AlertCircle, CheckCircle2, TestTube2, Calendar, X, Search, LogOut } from 'lucide-react';

interface HeaderProps {
  currentUser: User;
  currentBranch: Branch;
  onBranchChange: (branch: Branch) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onToggleMobileSidebar: () => void;
  settings: LabSettings;
  onNavigate: (tab: string) => void;
  onLogout?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  currentBranch,
  onBranchChange,
  darkMode,
  onToggleDarkMode,
  onToggleMobileSidebar,
  settings,
  onNavigate,
  onLogout
}) => {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const [notifications, setNotifications] = useState([
    {
      id: '1',
      title: 'Pathology Report Verified',
      desc: 'CBC report RPT-2026-0001 (Shital Satle) is verified & ready for print/WhatsApp dispatch.',
      time: '10 mins ago',
      type: 'success',
      icon: CheckCircle2,
      unread: true
    },
    {
      id: '2',
      title: 'Reagent Low Stock Alert',
      desc: 'Blood Glucose Test Strips (GS-3304) is running low (8 boxes remaining).',
      time: '1 hour ago',
      type: 'warning',
      icon: AlertCircle,
      unread: true
    },
    {
      id: '3',
      title: 'Sample Collected',
      desc: 'EDTA Purple vial sample SMP-2026-0001 collected by Amit Kadam.',
      time: '2 hours ago',
      type: 'info',
      icon: TestTube2,
      unread: false
    },
    {
      id: '4',
      title: 'Home Sample Appointment',
      desc: 'Confirmed home collection for Sunita A. Kulkarni at 08:30 AM.',
      time: '3 hours ago',
      type: 'info',
      icon: Calendar,
      unread: false
    }
  ]);

  // Click outside & Escape listener to close notification dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsNotificationsOpen(false);
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const unreadCount = notifications.filter(n => n.unread).length;

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  const removeNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  return (
    <>
      <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md sticky top-0 z-40 px-4 md:px-6 flex items-center justify-between no-print transition-colors">
        {/* Left section: Mobile menu button + Brand Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleMobileSidebar}
            className="p-2 text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 md:hidden rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-red-800 text-white flex items-center justify-center shadow-md shadow-red-500/20">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base md:text-lg font-black tracking-tight text-slate-900 dark:text-slate-100 flex items-center gap-1.5 leading-none">
                <span className="text-red-600 dark:text-red-500 font-extrabold">{settings.labNameMarathi || 'मोरया पॅथॉलॉजी लॅब'}</span>
              </h1>
              <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                {settings.labNameEnglish || 'MORYA PATHOLOGY LAB'} • Reg: {settings.regNo}
              </p>
            </div>
          </div>
        </div>

        {/* Center / Right section: Quick Search Button, Branch selector, Notifications, Theme toggle, User badge */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Global Quick Search Button */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 transition-colors"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search...</span>
            <kbd className="px-1.5 py-0.2 bg-white dark:bg-slate-900 rounded border border-slate-300 dark:border-slate-600 text-[10px] font-mono text-slate-600 dark:text-slate-300">
              ⌘K
            </kbd>
          </button>

          {/* Notifications Icon & Popover Menu Container */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className="relative p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Lab Notifications & Alerts"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-red-600 text-white text-[9px] font-extrabold rounded-full flex items-center justify-center ring-2 ring-white dark:ring-slate-900 animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notifications Dropdown Panel */}
            {isNotificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 md:w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-50 overflow-hidden animate-fade-in text-xs">
                {/* Dropdown Header with Explicit Close X Button */}
                <div className="p-3 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-slate-900 dark:text-slate-100">Lab Notifications</span>
                    {unreadCount > 0 && (
                      <span className="px-2 py-0.5 bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 font-extrabold text-[10px] rounded-full">
                        {unreadCount} New
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllRead}
                        className="text-[10px] font-bold text-red-600 dark:text-red-400 hover:underline"
                      >
                        Mark Read
                      </button>
                    )}
                    {/* Top Cross X Close Button */}
                    <button
                      onClick={() => setIsNotificationsOpen(false)}
                      className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-100 rounded-md hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                      title="Close notifications"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Notification list items */}
                <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                  {notifications.length === 0 ? (
                    <div className="p-6 text-center text-slate-400 font-semibold">
                      No new lab notifications.
                    </div>
                  ) : (
                    notifications.map(n => {
                      const IconComponent = n.icon;
                      return (
                        <div
                          key={n.id}
                          className={`p-3 flex items-start gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors ${n.unread ? 'bg-red-50/30 dark:bg-red-950/20' : ''
                            }`}
                        >
                          <div className={`p-1.5 rounded-lg mt-0.5 ${n.type === 'success'
                              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                              : n.type === 'warning'
                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                                : 'bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300'
                            }`}>
                            <IconComponent className="w-4 h-4" />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <span className="font-extrabold text-slate-900 dark:text-slate-100 truncate">{n.title}</span>
                              <span className="text-[9px] text-slate-400 font-medium ml-2 whitespace-nowrap">{n.time}</span>
                            </div>
                            <p className="text-[11px] text-slate-600 dark:text-slate-400 font-medium mt-0.5 leading-snug">
                              {n.desc}
                            </p>
                          </div>

                          <button
                            onClick={() => removeNotification(n.id)}
                            className="text-slate-300 hover:text-slate-500 dark:hover:text-slate-200"
                            title="Dismiss item"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>

                <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-800 text-center">
                  <button
                    onClick={() => setIsNotificationsOpen(false)}
                    className="text-[10px] font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 uppercase tracking-wider"
                  >
                    Close Notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Dark/Light mode toggle */}
          <button
            onClick={onToggleDarkMode}
            className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Toggle Light/Dark Theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* User avatar badge & Logout Button */}
          <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-600 to-amber-600 text-white font-black text-xs flex items-center justify-center shadow-sm">
              {currentUser.name.charAt(0)}
            </div>
            <div className="hidden lg:block text-left text-xs leading-tight">
              <div className="font-bold text-slate-800 dark:text-slate-200 truncate max-w-[130px]">
                {currentUser.name}
              </div>
              <div className="text-[10px] font-semibold text-slate-400">
                {currentUser.role.toUpperCase()}
              </div>
            </div>

            {onLogout && (
              <button
                onClick={onLogout}
                className="p-1.5 ml-1 text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title="Sign Out / Change Account"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Quick Search Modal */}
      <QuickSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={onNavigate}
      />
    </>
  );
};

