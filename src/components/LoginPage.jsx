import { useState } from 'react';
import {
  ArrowRight,
  Droplets,
  Eye,
  EyeOff,
  History,
  Leaf,
  Lock,
  Mail,
  Sparkles,
  Sprout,
  User,
} from 'lucide-react';
import { usePlants } from '../context/plantContextRef';

function LoginPage() {
  const { login, register, loginDemo } = usePlants();

  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [name, setName] = useState('');
  const [role, setRole] = useState('Home Botanist');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleModeSwitch = (nextMode) => {
    setMode(nextMode);
    setErrorMsg('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setErrorMsg('');

    const result =
      mode === 'signin'
        ? login({ email, password })
        : register({ name, email, password, role });

    if (!result.ok) {
      setErrorMsg(result.error);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-gutter-md sm:p-gutter-lg">
      <div className="w-full max-w-5xl bg-surface-card border border-outline rounded-xl shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Botanical Showcase Panel */}
        <section className="lg:col-span-6 bg-primary text-on-primary p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-xl relative overflow-hidden">
          {/* Subtle decorative botanical circles */}
          <div
            aria-hidden="true"
            className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-accent/15 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-on-primary/5 pointer-events-none"
          />

          {/* Brand Header */}
          <div className="relative z-10 flex items-center gap-gutter-sm">
            <div className="w-11 h-11 rounded-md bg-on-primary/15 border border-on-primary/20 text-on-primary flex items-center justify-center shadow-sm">
              <Leaf className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <span className="font-headline text-headline-md text-on-primary block leading-none">
                GreenSpace
              </span>
              <span className="font-label text-label-sm text-on-primary/80">
                Smart Plant Care
              </span>
            </div>
          </div>

          {/* Hero Copy */}
          <div className="relative z-10 flex flex-col gap-gutter-md">
            <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-on-primary text-balance">
              Nurture every leaf, effortlessly.
            </h1>
            <p className="font-body text-body-md text-on-primary/85 max-w-md">
              Monitor soil moisture, track watering routines, and organize your indoor
              garden in one calm botanical workspace.
            </p>
          </div>

          {/* Feature Highlights */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm rounded-md bg-on-primary/10 border border-on-primary/15 px-3.5 py-2.5">
              <Sprout className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm text-on-primary">
                Manage plant profiles &amp; photos
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm rounded-md bg-on-primary/10 border border-on-primary/15 px-3.5 py-2.5">
              <Droplets className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm text-on-primary">
                One-click watering &amp; health status
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm rounded-md bg-on-primary/10 border border-on-primary/15 px-3.5 py-2.5">
              <History className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm text-on-primary">
                Timestamped watering history log
              </span>
            </div>
          </div>
        </section>

        {/* Right Auth Form Panel */}
        <section className="lg:col-span-6 p-gutter-lg sm:p-gutter-xl flex flex-col justify-center bg-surface-card">
          <div className="max-w-md w-full mx-auto flex flex-col gap-gutter-lg">
            {/* Mode Switcher Tabs */}
            <div
              role="tablist"
              aria-label="Authentication mode"
              className="grid grid-cols-2 p-1 rounded-md bg-surface-tint border border-outline"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'signin'}
                onClick={() => handleModeSwitch('signin')}
                className={`py-2 rounded-sm font-label text-label-lg transition-colors duration-state-change ${
                  mode === 'signin'
                    ? 'bg-surface-card text-on-surface shadow-sm'
                    : 'text-on-surface-muted hover:text-on-surface'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'signup'}
                onClick={() => handleModeSwitch('signup')}
                className={`py-2 rounded-sm font-label text-label-lg transition-colors duration-state-change ${
                  mode === 'signup'
                    ? 'bg-surface-card text-on-surface shadow-sm'
                    : 'text-on-surface-muted hover:text-on-surface'
                }`}
              >
                Create Account
              </button>
            </div>

            <div>
              <h2 className="font-headline text-headline-lg text-on-surface">
                {mode === 'signin' ? 'Welcome back 🌱' : 'Join GreenSpace 🌿'}
              </h2>
              <p className="font-body text-body-sm text-on-surface-muted mt-1">
                {mode === 'signin'
                  ? 'Sign in to check on your plants and watering schedule.'
                  : 'Create your plant care profile to get started.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-md bg-error-container text-on-error-container px-3.5 py-2.5 font-body text-body-sm"
                >
                  {errorMsg}
                </div>
              )}

              {mode === 'signup' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div>
                    <label
                      htmlFor="login-name"
                      className="block font-label text-label-lg text-on-surface mb-1.5"
                    >
                      Full Name
                    </label>
                    <div className="relative flex items-center">
                      <User
                        className="w-4 h-4 text-on-surface-muted absolute left-3.5 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="login-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Maya Lin"
                        className="w-full rounded-md border border-outline bg-surface-cream pl-10 pr-3 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:bg-surface-card focus:ring-2 focus:ring-primary/20 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="login-role"
                      className="block font-label text-label-lg text-on-surface mb-1.5"
                    >
                      Botanist Title
                    </label>
                    <input
                      id="login-role"
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="Home Botanist"
                      className="w-full rounded-md border border-outline bg-surface-cream px-3.5 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:bg-surface-card focus:ring-2 focus:ring-primary/20 transition-colors"
                    />
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="login-email"
                  className="block font-label text-label-lg text-on-surface mb-1.5"
                >
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <Mail
                    className="w-4 h-4 text-on-surface-muted absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="maya.lin@greenspace.app"
                    className="w-full rounded-md border border-outline bg-surface-cream pl-10 pr-3.5 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:bg-surface-card focus:ring-2 focus:ring-primary/20 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="block font-label text-label-lg text-on-surface mb-1.5"
                >
                  Password
                </label>
                <div className="relative flex items-center">
                  <Lock
                    className="w-4 h-4 text-on-surface-muted absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete={
                      mode === 'signin' ? 'current-password' : 'new-password'
                    }
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-md border border-outline bg-surface-cream pl-10 pr-10 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:bg-surface-card focus:ring-2 focus:ring-primary/20 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 text-on-surface-muted hover:text-on-surface transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-primary text-on-primary py-3 px-4 font-label text-label-lg hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change shadow-sm mt-1"
              >
                <span>{mode === 'signin' ? 'Sign In to Dashboard' : 'Create Account'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>

            {/* Quick Demo Divider */}
            <div className="flex items-center gap-gutter-sm">
              <span className="h-px flex-1 bg-outline" />
              <span className="font-label text-label-sm text-on-surface-muted">
                or
              </span>
              <span className="h-px flex-1 bg-outline" />
            </div>

            <button
              type="button"
              onClick={loginDemo}
              className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-primary-container text-on-primary-container border border-outline py-2.5 px-4 font-label text-label-lg hover:bg-primary-container/80 transition-colors duration-state-change"
            >
              <Sparkles className="w-4 h-4 text-primary" aria-hidden="true" />
              Continue as Maya Lin (Demo)
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default LoginPage;
