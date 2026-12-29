import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Lock, Mail, User } from 'lucide-react';
import { useCaldexo } from '../../context/CaldexoContext';
import { CaldexoBrandMark } from '../ui/SharedUI';

export function AuthPages() {
  const { appView, setAppView, login, demoLogin, register, pushToast } = useCaldexo();

  // Login state
  const [loginEmail, setLoginEmail] = useState('elena.rostova@caldexo.net');
  const [loginPassword, setLoginPassword] = useState('caldexo2026');
  const [rememberMe, setRememberMe] = useState(true);
  const [loginError, setLoginError] = useState('');

  // Register state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirm, setRegConfirm] = useState('');
  const [regError, setRegError] = useState('');

  // Forgot password state
  const [resetEmail, setResetEmail] = useState('');
  const [resetError, setResetError] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginEmail.trim())) {
      setLoginError('Please enter a valid work email address.');
      return;
    }
    const res = login(loginEmail, loginPassword, rememberMe);
    if (!res.ok) {
      setLoginError(res.error ?? 'Unable to sign in.');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');
    if (!regName.trim()) {
      setRegError('Full name is required.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regEmail.trim())) {
      setRegError('Please provide a valid email address.');
      return;
    }
    if (regPassword.length < 6) {
      setRegError('Password must be at least 6 characters long.');
      return;
    }
    if (regPassword !== regConfirm) {
      setRegError('Passwords do not match.');
      return;
    }
    const res = register(regName, regEmail, regPassword);
    if (!res.ok) {
      setRegError(res.error ?? 'Unable to create account.');
    }
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResetError('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail.trim())) {
      setResetError('Please enter the email address associated with your account.');
      return;
    }
    setResetSent(true);
    pushToast({
      title: 'Recovery instructions sent',
      description: `Check ${resetEmail.trim()} for password reset steps.`,
      variant: 'success',
    });
  };

  return (
    <div className="min-h-screen bg-[#F4F7FA] flex flex-col">
      {/* Minimal Auth Header */}
      <header className="bg-white border-b border-[#DDE5EE]">
        <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setAppView('landing')}
            className="cursor-pointer whitespace-nowrap shrink-0"
          >
            <CaldexoBrandMark />
          </button>
          <button
            type="button"
            onClick={() => setAppView('landing')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#526075] hover:text-[#102A43] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Website
          </button>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-[960px] grid md:grid-cols-12 bg-white border border-[#DDE5EE] rounded-lg overflow-hidden">
          {/* Left Context Panel */}
          <div className="md:col-span-5 bg-[#102A43] text-white p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#35B7C9]">Caldexo Workspace</p>
              <h1 className="mt-3 font-display text-2xl font-bold leading-snug text-balance">
                Operational telemetry and anomaly governance
              </h1>
              <p className="mt-3 text-sm text-[#CBD5E1] leading-relaxed">
                Access your registered data sources, organized measurement streams, threshold rules,
                and historical audit reports.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 space-y-2.5 text-xs text-[#CBD5E1]">
              <p className="font-semibold text-white">Included in this console:</p>
              <p>· Source &amp; stream CRUD registry</p>
              <p>· Live threshold rule evaluation on events</p>
              <p>· Anomaly review workflow &amp; CSV reports</p>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="md:col-span-7 p-8 sm:p-10">
            {/* Mode Switcher Tabs */}
            <div className="flex items-center gap-1 p-1 bg-[#F4F7FA] rounded-md mb-6">
              <button
                type="button"
                onClick={() => {
                  setLoginError('');
                  setAppView('login');
                }}
                className={`flex-1 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                  appView === 'login'
                    ? 'bg-white text-[#102A43] shadow-xs'
                    : 'text-[#526075] hover:text-[#102A43]'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setRegError('');
                  setAppView('register');
                }}
                className={`flex-1 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                  appView === 'register'
                    ? 'bg-white text-[#102A43] shadow-xs'
                    : 'text-[#526075] hover:text-[#102A43]'
                }`}
              >
                Create Account
              </button>
              <button
                type="button"
                onClick={() => {
                  setResetError('');
                  setResetSent(false);
                  setAppView('forgot-password');
                }}
                className={`flex-1 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                  appView === 'forgot-password'
                    ? 'bg-white text-[#102A43] shadow-xs'
                    : 'text-[#526075] hover:text-[#102A43]'
                }`}
              >
                Recover Password
              </button>
            </div>

            {appView === 'login' && (
              <form onSubmit={handleLoginSubmit} className="space-y-4" noValidate>
                <div>
                  <h2 className="font-display text-xl font-semibold text-[#102A43]">
                    Sign in to Caldexo
                  </h2>
                  <p className="mt-1 text-sm text-[#526075]">
                    Enter your credentials to open the operations dashboard.
                  </p>
                </div>

                <div>
                  <label htmlFor="login-email" className="block text-xs font-medium text-[#172B4D] mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#526075] absolute left-3 top-2.5" />
                    <input
                      id="login-email"
                      type="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
                      placeholder="name@caldexo.net"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="login-password" className="block text-xs font-medium text-[#172B4D] mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#526075] absolute left-3 top-2.5" />
                    <input
                      id="login-password"
                      type="password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <label className="inline-flex items-center gap-2 text-[#172B4D] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-[#DDE5EE] text-[#087E8B] focus:ring-[#087E8B]"
                    />
                    Remember me on this device
                  </label>
                  <button
                    type="button"
                    onClick={() => setAppView('forgot-password')}
                    className="font-medium text-[#087E8B] hover:underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>

                {loginError && (
                  <p role="alert" className="text-xs font-medium text-[#DC2626]">
                    {loginError}
                  </p>
                )}

                <div className="pt-2 space-y-2.5">
                  <button
                    type="submit"
                    className="w-full py-2.5 text-sm font-semibold text-white bg-[#087E8B] rounded-md hover:bg-[#066671] transition-colors cursor-pointer"
                  >
                    Login to Console
                  </button>
                  <button
                    type="button"
                    onClick={demoLogin}
                    className="w-full py-2.5 text-sm font-medium text-[#102A43] bg-[#F4F7FA] border border-[#DDE5EE] rounded-md hover:bg-[#E8EEF5] transition-colors cursor-pointer"
                  >
                    Continue as Operations Lead (Instant Workspace)
                  </button>
                </div>
              </form>
            )}

            {appView === 'register' && (
              <form onSubmit={handleRegisterSubmit} className="space-y-4" noValidate>
                <div>
                  <h2 className="font-display text-xl font-semibold text-[#102A43]">
                    Create your Caldexo account
                  </h2>
                  <p className="mt-1 text-sm text-[#526075]">
                    Set up your operator profile to manage sources and anomaly rules.
                  </p>
                </div>

                <div>
                  <label htmlFor="reg-name" className="block text-xs font-medium text-[#172B4D] mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#526075] absolute left-3 top-2.5" />
                    <input
                      id="reg-name"
                      type="text"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
                      placeholder="Marcus Vance"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="reg-email" className="block text-xs font-medium text-[#172B4D] mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#526075] absolute left-3 top-2.5" />
                    <input
                      id="reg-email"
                      type="email"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
                      placeholder="marcus@company.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="reg-pass" className="block text-xs font-medium text-[#172B4D] mb-1.5">
                      Password
                    </label>
                    <input
                      id="reg-pass"
                      type="password"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      className="w-full px-3.5 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
                      placeholder="Min. 6 characters"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-confirm" className="block text-xs font-medium text-[#172B4D] mb-1.5">
                      Confirm Password
                    </label>
                    <input
                      id="reg-confirm"
                      type="password"
                      value={regConfirm}
                      onChange={(e) => setRegConfirm(e.target.value)}
                      className="w-full px-3.5 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
                      placeholder="Re-enter password"
                    />
                  </div>
                </div>

                {regError && (
                  <p role="alert" className="text-xs font-medium text-[#DC2626]">
                    {regError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-2.5 text-sm font-semibold text-white bg-[#087E8B] rounded-md hover:bg-[#066671] transition-colors cursor-pointer"
                >
                  Create Account
                </button>
              </form>
            )}

            {appView === 'forgot-password' && (
              <div className="space-y-4">
                <div>
                  <h2 className="font-display text-xl font-semibold text-[#102A43]">
                    Reset your password
                  </h2>
                  <p className="mt-1 text-sm text-[#526075]">
                    Enter your registered work email to receive recovery instructions.
                  </p>
                </div>

                {resetSent ? (
                  <div className="p-5 bg-[#F4F7FA] border border-[#DDE5EE] rounded-md">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold text-[#102A43]">
                          Password recovery request submitted
                        </p>
                        <p className="mt-1 text-xs text-[#526075] leading-relaxed">
                          If an account exists for <span className="font-medium">{resetEmail}</span>,
                          a recovery link has been dispatched.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAppView('login')}
                      className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-[#087E8B] rounded-md hover:bg-[#066671] cursor-pointer"
                    >
                      Return to Sign In
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleForgotSubmit} className="space-y-4" noValidate>
                    <div>
                      <label htmlFor="reset-email" className="block text-xs font-medium text-[#172B4D] mb-1.5">
                        Registered Email Address
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#526075] absolute left-3 top-2.5" />
                        <input
                          id="reset-email"
                          type="email"
                          value={resetEmail}
                          onChange={(e) => setResetEmail(e.target.value)}
                          className="w-full pl-9 pr-3.5 py-2 text-sm border border-[#DDE5EE] rounded-md focus:outline-none focus:border-[#087E8B]"
                          placeholder="elena.rostova@caldexo.net"
                        />
                      </div>
                    </div>
                    {resetError && (
                      <p role="alert" className="text-xs font-medium text-[#DC2626]">
                        {resetError}
                      </p>
                    )}
                    <button
                      type="submit"
                      className="w-full py-2.5 text-sm font-semibold text-white bg-[#087E8B] rounded-md hover:bg-[#066671] transition-colors cursor-pointer"
                    >
                      Send Recovery Instructions
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
