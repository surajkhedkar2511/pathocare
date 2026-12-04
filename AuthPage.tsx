import React, { useState } from 'react';
import { db } from '../services/db';
import { authService } from '../services/authService';
import { User, UserRole } from '../types';
import { FlaskConical, Lock, Mail, User as UserIcon, Phone, MapPin, Building, ShieldCheck, ArrowRight, CheckCircle2, Eye, EyeOff, AlertCircle, Loader2 } from 'lucide-react';

interface AuthPageProps {
  onLoginSuccess: (user: User) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onLoginSuccess }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');

  // Login Form State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Register Form State
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [regPhone, setRegPhone] = useState('');
  const [regRole, setRegRole] = useState<UserRole>('admin');
  const [labNameMarathi, setLabNameMarathi] = useState('मोरया पॅथॉलॉजी लॅब');
  const [labNameEnglish, setLabNameEnglish] = useState('MORYA PATHOLOGY LAB');
  const [regNo, setRegNo] = useState('C19002/255/1B-19');
  const [regAddress, setRegAddress] = useState('तिंतरवणी, ता. शिरुर (का.), जि. बीड');

  // Handle Login Submit with backend MySQL + bcrypt authentication
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!loginEmail.trim() || !loginPassword.trim()) {
      setErrorMessage('Please enter both username/email and password.');
      return;
    }

    setIsLoading(true);
    const result = await authService.login(loginEmail, loginPassword, rememberMe);
    setIsLoading(false);

    if (!result.success || !result.user) {
      setErrorMessage(result.error || 'Invalid username/email or password. Please verify your credentials.');
      return;
    }

    onLoginSuccess(result.user);
  };

  // Handle Quick Demo Login
  const handleDemoLogin = async (userRole: UserRole) => {
    setErrorMessage('');
    const demoCreds: Record<string, { id: string; pass: string }> = {
      admin: { id: 'ajinath', pass: 'ajinath123' },
      technician: { id: 'amit', pass: 'amit123' },
      receptionist: { id: 'rajesh', pass: 'rajesh123' },
      doctor: { id: 'doctor', pass: 'doctor123' }
    };
    const cred = demoCreds[userRole] || { id: 'ajinath', pass: 'ajinath123' };
    setLoginEmail(cred.id);
    setLoginPassword(cred.pass);

    setIsLoading(true);
    const result = await authService.login(cred.id, cred.pass, rememberMe);
    setIsLoading(false);

    if (result.success && result.user) {
      onLoginSuccess(result.user);
    } else {
      setErrorMessage(result.error || 'Demo login failed.');
    }
  };

  // Handle Registration Submit with MySQL persistence
  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    if (!regName || !regEmail) {
      alert('Please fill in your Full Name and Email Address.');
      return;
    }
    if (!regPassword || regPassword.length < 4) {
      alert('Please provide a password of at least 4 characters.');
      return;
    }

    setIsLoading(true);
    const result = await authService.register({
      name: regName,
      email: regEmail,
      username: regEmail.split('@')[0],
      password: regPassword,
      role: regRole,
      phone: regPhone || '9325494497',
      labNameMarathi,
      labNameEnglish,
      regNo,
      addressMarathi: regAddress
    });
    setIsLoading(false);

    if (!result.success || !result.user) {
      alert(result.error || 'Registration failed.');
      return;
    }

    onLoginSuccess(result.user);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background Decorative Gradients & Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-3xl shadow-2xl overflow-hidden z-10">
        
        {/* Left Branding Hero Section */}
        <div className="md:col-span-5 bg-gradient-to-br from-red-950 via-slate-900 to-slate-950 p-6 md:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-800 relative">
          <div className="space-y-6">
            {/* Emblem / Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-red-600 to-amber-600 p-0.5 shadow-lg">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                  <FlaskConical className="w-6 h-6 text-red-500" />
                </div>
              </div>
              <div>
                <h1 className="text-xl font-black text-white leading-none tracking-tight">
                  PathoCare
                </h1>
                <p className="text-[10px] font-bold text-slate-400 tracking-wider">
                  PATHOLOGY LABORATORY SYSTEM
                </p>
              </div>
            </div>

            {/* Value Proposition bullets */}
            <div className="space-y-3 pt-4">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-slate-300 font-medium">
                  <strong>Single-Page Marathi & English PDF Reports</strong> matching exact official laboratory letterhead specifications.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-slate-300 font-medium">
                  <strong>3-Part Cell Counter Histograms</strong> for automated Hematology CBC test parameters.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-slate-300 font-medium">
                  <strong>WhatsApp Dispatch & Thermal Printing</strong> for fast patient test results delivery.
                </p>
              </div>
            </div>
          </div>

          {/* Footer Accreditation */}
          <div className="pt-6 border-t border-slate-800/60 mt-6 text-[10px] text-slate-500 space-y-1">
            <div className="flex items-center gap-1 text-slate-400 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-500" /> Reg No. C19002/255/1B-19
            </div>
            <p>Tintarwani, Tal. Shirur (Ka.), Dist. Beed • Contact: 9325494497</p>
          </div>
        </div>

        {/* Right Auth Forms Section */}
        <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-center">
          {/* Mode Switcher Tabs */}
          <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 mb-6">
            <button
              onClick={() => setMode('login')}
              className={`flex-1 py-2.5 rounded-lg text-xs font-black transition-all ${
                mode === 'login'
                  ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Sign In to Lab Portal
            </button>
            <button
              onClick={() => setMode('register')}
              className={`flex-1 py-2.5 rounded-lg text-xs font-black transition-all ${
                mode === 'register'
                  ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Register New Lab / User
            </button>
          </div>

          {/* LOGIN FORM */}
          {mode === 'login' ? (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-black text-white">Welcome Back</h2>
                <p className="text-xs text-slate-400 mb-3">Enter your diagnostic lab credentials to sign in</p>
              </div>

              {/* Ajinath Khedkar Credentials Banner */}
              <div className="bg-gradient-to-r from-amber-500/20 to-red-500/10 border border-amber-500/40 rounded-xl p-3 text-xs space-y-1.5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="font-extrabold text-amber-400 flex items-center gap-1.5 text-xs">
                    <span>👑</span> Lab Director Credentials:
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setLoginEmail('ajinath');
                      setLoginPassword('ajinath123');
                      setErrorMessage('');
                    }}
                    className="text-[10px] text-amber-300 hover:text-amber-200 underline font-semibold cursor-pointer"
                  >
                    Auto-Fill
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2 text-slate-200 font-mono text-[11px] pt-0.5">
                  <div>Username: <strong className="text-white bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">ajinath</strong></div>
                  <div>Password: <strong className="text-white bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">ajinath123</strong></div>
                </div>
              </div>

              {/* Error Message Alert */}
              {errorMessage && (
                <div className="p-3 bg-red-950/80 border border-red-500/50 rounded-xl text-red-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleLoginSubmit} className="space-y-3.5 text-xs">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Email / Phone</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                    <input
                      type="text"
                      required
                      placeholder="admin@moryalab.com or 9325494497"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-700 bg-slate-950 text-white font-medium focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                    <input
                      type={showLoginPassword ? 'text' : 'password'}
                      required
                      placeholder="••••••••"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full pl-9 pr-10 py-2.5 rounded-xl border border-slate-700 bg-slate-950 text-white font-medium focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword(!showLoginPassword)}
                      className="absolute right-3 top-3 text-slate-400 hover:text-white transition-colors"
                      title={showLoginPassword ? 'Hide Password' : 'Show Password'}
                    >
                      {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer text-slate-400 hover:text-slate-300">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-slate-700 bg-slate-950 text-red-600 focus:ring-red-500"
                    />
                    <span>Remember session</span>
                  </label>
                  <a href="#forgot" onClick={(e) => { e.preventDefault(); alert('Demo Login: Click any role badge below for 1-click access.'); }} className="text-red-400 font-bold hover:underline">
                    Forgot password?
                  </a>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 disabled:opacity-60 text-white font-black text-xs shadow-lg shadow-red-600/30 flex items-center justify-center gap-2 transition-all mt-2 cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Verifying Credentials...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In</span> <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Quick 1-Click Demo Accounts */}
              <div className="pt-4 border-t border-slate-800">
                <p className="text-[10px] font-extrabold uppercase text-slate-500 mb-2.5 tracking-wider">
                  ⚡ Quick Demo 1-Click Login Roles
                </p>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <button
                    onClick={() => handleDemoLogin('admin')}
                    className="p-2 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left transition-colors flex items-center gap-2"
                  >
                    <span className="text-base">👑</span>
                    <div>
                      <div className="font-bold text-white leading-tight">Lab Director</div>
                      <div className="text-[9px] text-slate-400">Admin Role</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleDemoLogin('technician')}
                    className="p-2 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left transition-colors flex items-center gap-2"
                  >
                    <span className="text-base">🔬</span>
                    <div>
                      <div className="font-bold text-white leading-tight">Lab Technician</div>
                      <div className="text-[9px] text-slate-400">Result Entry</div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* REGISTRATION FORM */
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-black text-white">Create Laboratory Account</h2>
                <p className="text-xs text-slate-400">Register new staff account or set up custom laboratory details</p>
              </div>

              <form onSubmit={handleRegisterSubmit} className="space-y-3 text-xs max-h-[60vh] overflow-y-auto pr-1">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Full Name *</label>
                    <div className="relative">
                      <UserIcon className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-500" />
                      <input
                        type="text"
                        required
                        placeholder="Dr. S. M. Deshmukh"
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        className="w-full pl-8 pr-2 py-2 rounded-lg border border-slate-700 bg-slate-950 text-white font-medium"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Account Role</label>
                    <select
                      value={regRole}
                      onChange={(e: any) => setRegRole(e.target.value)}
                      className="w-full px-2.5 py-2 rounded-lg border border-slate-700 bg-slate-950 text-white font-medium"
                    >
                      <option value="admin">Lab Director / Admin</option>
                      <option value="doctor">Pathologist (M.D.)</option>
                      <option value="technician">Lab Technician</option>
                      <option value="receptionist">Receptionist</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="deshmukh@gmail.com"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-950 text-white font-medium"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Contact Phone</label>
                    <input
                      type="text"
                      placeholder="9325494497"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-950 text-white font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Lab Name (Marathi)</label>
                    <input
                      type="text"
                      placeholder="मोरया पॅथॉलॉजी लॅब"
                      value={labNameMarathi}
                      onChange={(e) => setLabNameMarathi(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-950 text-white font-medium font-marathi"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Lab Name (English)</label>
                    <input
                      type="text"
                      placeholder="MORYA PATHOLOGY LAB"
                      value={labNameEnglish}
                      onChange={(e) => setLabNameEnglish(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-950 text-white font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Reg / License No.</label>
                    <input
                      type="text"
                      placeholder="C19002/255/1B-19"
                      value={regNo}
                      onChange={(e) => setRegNo(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-950 text-white font-medium font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Password *</label>
                    <div className="relative">
                      <input
                        type={showRegPassword ? 'text' : 'password'}
                        required
                        placeholder="••••••••"
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        className="w-full pl-3 pr-9 py-2 rounded-lg border border-slate-700 bg-slate-950 text-white font-medium"
                      />
                      <button
                        type="button"
                        onClick={() => setShowRegPassword(!showRegPassword)}
                        className="absolute right-2.5 top-2.5 text-slate-400 hover:text-white transition-colors"
                        title={showRegPassword ? 'Hide Password' : 'Show Password'}
                      >
                        {showRegPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">Address / Location</label>
                  <input
                    type="text"
                    placeholder="तिंतरवणी, ता. शिरुर (का.), जि. बीड"
                    value={regAddress}
                    onChange={(e) => setRegAddress(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-950 text-white font-medium font-marathi"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-black text-xs shadow-lg shadow-red-600/30 flex items-center justify-center gap-2 transition-all mt-2"
                >
                  <span>Register & Open Lab Portal</span> <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
