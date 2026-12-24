import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './Login.module.scss';
import heroBg from '../../assets/seceda-login-hero.jpg';
import { userStore } from '../../store/userStore';
import { UserRole } from '../../data/trek';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const login = userStore((state) => state.login);

  const [isSignUp, setIsSignUp] = useState(false);
  const [role, setRole] = useState<UserRole>('hiker');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice('');

    if (isSignUp && !fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    login(
      {
        email: email.trim(),
        name: isSignUp ? fullName.trim() : email.split('@')[0],
        role,
        rememberMe,
      },
      true
    );
    navigate('/trails');
  };

  const handleForgotPassword = () => {
    setError('');
    if (!email.trim()) {
      setNotice('Enter your email above to receive a password reset link.');
      return;
    }
    setNotice(`Reset instructions sent to ${email.trim()}.`);
  };

  const toggleMode = () => {
    setIsSignUp((prev) => !prev);
    setError('');
    setNotice('');
  };

  const handleSocialLogin = (provider: string) => {
    login(
      {
        email: `${provider.toLowerCase()}@ridgeline.guide`,
        name: `${provider} ${role === 'organizer' ? 'Organizer' : 'Hiker'}`,
        role,
        provider,
      },
      true
    );
    navigate('/trails');
  };

  return (
    <div className={styles.pageShell}>
      {/* Left Hero Photo Panel */}
      <aside className={styles.heroPane}>
        <div
          className={styles.heroCard}
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className={styles.brandTop}>RIDGELINE</div>

          <div className={styles.heroBottom}>
            <span className={styles.heroKicker}>YOUR NEXT CHAPTER, OUT THERE</span>
            <h2 className={styles.heroTitle}>
              Less scrolling.
              <br />
              More summits.
            </h2>
            <p className={styles.heroSubtitle}>
              Save the trails that call to you. Pack with confidence.
              <br />
              Find your people, then find your way out.
            </p>

            <div className={styles.heroFooterMeta}>
              <span className={styles.heroLocation}>SECEDA / VAL GARDENA, ITALY</span>
              <span className={styles.heroElevation}>2,519 M</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Right Auth Form Panel */}
      <main className={styles.authPane}>
        <div className={styles.topHelpRow}>
          <span className={styles.mobileBrand}>RIDGELINE</span>
          <div>
            Need a hand?
            <button
              type="button"
              className={styles.helpLink}
              onClick={() =>
                setNotice('Reach our trail support team at support@ridgeline.guide.')
              }
            >
              Get help
            </button>
          </div>
        </div>

        <section className={styles.formContainer}>
          <span className={styles.formKicker}>
            {isSignUp ? 'START YOUR NEXT CHAPTER' : 'BACK TO THE GREAT OUTDOORS'}
          </span>
          <h1 className={styles.formTitle}>
            {isSignUp ? 'Create account.' : 'Welcome back.'}
          </h1>
          <p className={styles.formSubtitle}>
            {isSignUp
              ? 'Save field guides, pack smarter, and coordinate expeditions.'
              : 'Your saved trails and next expedition are waiting.'}
          </p>

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.fieldGroup}>
              <span className={styles.fieldLabel}>
                {isSignUp ? 'Sign up as' : 'Continue as'}
              </span>
              <div className={styles.roleSelector} role="radiogroup" aria-label="Account role">
                <button
                  type="button"
                  role="radio"
                  aria-checked={role === 'hiker'}
                  className={`${styles.roleBtn} ${role === 'hiker' ? styles.roleActive : ''}`}
                  onClick={() => setRole('hiker')}
                >
                  <span className={styles.roleName}>Hiker / Crew</span>
                  <span className={styles.roleHint}>Join treks &amp; save trails</span>
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={role === 'organizer'}
                  className={`${styles.roleBtn} ${role === 'organizer' ? styles.roleActive : ''}`}
                  onClick={() => setRole('organizer')}
                >
                  <span className={styles.roleName}>Organizer</span>
                  <span className={styles.roleHint}>Create &amp; clone departures</span>
                </button>
              </div>
            </div>

            {isSignUp && (
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel} htmlFor="login-name">
                  Full name
                </label>
                <div className={styles.inputWrapper}>
                  <input
                    id="login-name"
                    type="text"
                    className={styles.input}
                    placeholder="Alex Lee"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    autoComplete="name"
                  />
                </div>
              </div>
            )}

            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel} htmlFor="login-email">
                Email address
              </label>
              <div className={styles.inputWrapper}>
                <input
                  id="login-email"
                  type="email"
                  className={styles.input}
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel} htmlFor="login-password">
                Password
              </label>
              <div className={styles.inputWrapper}>
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  className={`${styles.input} ${styles.passwordInput}`}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete={isSignUp ? 'new-password' : 'current-password'}
                />
                <button
                  type="button"
                  className={styles.showBtn}
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {!isSignUp && (
              <div className={styles.optionsRow}>
                <label className={styles.rememberLabel}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span>Remember me</span>
                </label>

                <button
                  type="button"
                  className={styles.forgotBtn}
                  onClick={handleForgotPassword}
                >
                  Forgot password?
                </button>
              </div>
            )}

            {error && <p className={styles.errorText}>{error}</p>}
            {notice && <p className={styles.infoText}>{notice}</p>}

            <button type="submit" className={styles.submitBtn}>
              <span>{isSignUp ? 'Create account' : 'Sign in'}</span>
              <svg
                width="15"
                height="15"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 8h10" />
                <path d="M9.5 4.5 13 8l-3.5 3.5" />
              </svg>
            </button>
          </form>

          <div className={styles.socialDivider}>
            <span>OR CONTINUE WITH</span>
          </div>

          <div className={styles.socialGrid}>
            <button
              type="button"
              className={styles.socialBtn}
              onClick={() => handleSocialLogin('Google')}
              aria-label="Sign in with Google"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#EA4335"
                  d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.8-5.5 3.8-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.8 3.3 14.6 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12S6.7 21.6 12 21.6c6.9 0 9.2-4.8 9.2-7.3 0-.5-.1-.9-.1-1.3H12z"
                />
                <path
                  fill="#34A853"
                  d="M3.5 7.4l3.2 2.3C7.6 7.6 9.6 6 12 6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.8 3.3 14.6 2.4 12 2.4 8.2 2.4 5 4.5 3.5 7.4z"
                />
                <path
                  fill="#FBBC05"
                  d="M12 21.6c2.6 0 4.8-.9 6.4-2.4l-3-2.5c-.8.6-1.9 1-3.4 1-2.6 0-4.9-1.8-5.7-4.2l-3.2 2.4c1.5 3.1 4.8 5.7 8.9 5.7z"
                />
                <path
                  fill="#4285F4"
                  d="M21.2 14.3c0-.5-.1-.9-.1-1.3H12v3.9h5.5c-.3 1.2-1 2.2-2.1 2.9l3 2.5c1.8-1.6 2.8-4.1 2.8-8z"
                />
              </svg>
              <span>Google</span>
            </button>

            <button
              type="button"
              className={styles.socialBtn}
              onClick={() => handleSocialLogin('Apple')}
              aria-label="Sign in with Apple"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
              </svg>
              <span>Apple</span>
            </button>

            <button
              type="button"
              className={styles.socialBtn}
              onClick={() => handleSocialLogin('Facebook')}
              aria-label="Sign in with Facebook"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#1877F2" aria-hidden="true">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <span>Facebook</span>
            </button>
          </div>

          <div className={styles.switchModeRow}>
            {isSignUp ? 'Already have an account?' : 'New to Ridgeline?'}
            <button
              type="button"
              className={styles.switchBtn}
              onClick={toggleMode}
            >
              {isSignUp ? 'Sign in' : 'Create an account'}
            </button>
          </div>

          <hr className={styles.divider} />

          <div className={styles.exploreRow}>
            Just looking around?
            <Link to="/trails" className={styles.exploreLink}>
              Explore trails →
            </Link>
          </div>
        </section>

        <footer className={styles.authFooter}>
          <div className={styles.legalLinks}>
            <Link to="/trails">Privacy</Link>
            <Link to="/trails">Terms</Link>
            <Link to="/trails">Help</Link>
          </div>
          <div className={styles.copyright}>
            © 2026 Ridgeline · Go prepared. Tread lightly.
          </div>
        </footer>
      </main>
    </div>
  );
};
