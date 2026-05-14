import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Brain, Mail, Lock, User, ArrowRight, AlertCircle } from 'lucide-react';

export default function AuthPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(searchParams.get('mode') !== 'register');
  const [isForgotMode, setIsForgotMode] = useState(false);

  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'User' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setIsLogin(searchParams.get('mode') !== 'register');
  }, [searchParams]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isForgotMode) {
        const response = await fetch('http://localhost:8081/api/auth/forgot-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: formData.email })
        });
        const result = await response.json();
        if (response.ok) {
          setError('Recovery email sent. Check your inbox.');
          setTimeout(() => setIsForgotMode(false), 3000);
        } else {
          setError(result.message || 'Recovery failed.');
        }
        setLoading(false);
        return;
      }

      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
      const payload = isLogin 
        ? { email: formData.email, password: formData.password }
        : formData;

      const response = await fetch(`http://localhost:8081${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.text();

      if (!response.ok) {
        let errorMsg = 'Authentication failed';
        try {
          const parsedError = JSON.parse(data);
          errorMsg = parsedError.message || parsedError.error || data;
        } catch {
          errorMsg = data || errorMsg;
        }
        throw new Error(errorMsg);
      }

      if (isLogin) {
        const result = JSON.parse(data);
        // Atomic storage update
        localStorage.setItem('token', result.token);
        localStorage.setItem('user', JSON.stringify({ 
          name: result.name, 
          email: result.email, 
          role: result.role, 
          status: result.status 
        }));
        
        // Force a small delay to ensure localStorage is committed before navigation
        setTimeout(() => {
          if (result.role === 'ROLE_ADMIN') {
            window.location.href = '/admin';
          } else {
            window.location.href = '/dashboard';
          }
        }, 100);
      } else {
        // Switch to login mode upon successful registration
        setIsLogin(true);
        setError('Registration successful! Account is awaiting admin approval before you can sign in.');
      }
    } catch (err) {
      if (err.message.includes('pending')) {
         setError('Account pending approval. Please wait for the system administrator to activate your access.');
      } else {
         setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center py-12 sm:px-6 lg:px-8 selection:bg-primary/30 relative overflow-hidden text-foreground">
      
      {/* Background Decorators */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] -z-10 opacity-70"></div>
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[100px] -z-10 opacity-70"></div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md cursor-pointer hover:scale-105 transition-transform" onClick={() => navigate('/')}>
        <div className="mx-auto w-12 h-12 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center shadow-lg">
          <Brain size={28} className="text-white" />
        </div>
        {!isForgotMode ? (
          <h2 className="mt-6 text-center text-3xl font-extrabold tracking-tight">
            {isLogin ? 'Welcome back' : 'Create your account'}
          </h2>
        ) : (
          <h2 className="mt-6 text-center text-3xl font-extrabold tracking-tight">
            Recover Password
          </h2>
        )}
        <p className="mt-2 text-center text-sm text-muted-foreground font-medium">
          {!isForgotMode ? (
            isLogin ? (
              <>New to SmartLife? <button type="button" onClick={() => setIsLogin(false)} className="text-primary hover:text-primary/80 font-semibold focus:outline-none">Sign up</button></>
            ) : (
              <>Already have an account? <button type="button" onClick={() => setIsLogin(true)} className="text-primary hover:text-primary/80 font-semibold focus:outline-none">Sign in</button></>
            )
          ) : (
            <>Remembered your password? <button type="button" onClick={() => setIsForgotMode(false)} className="text-primary hover:text-primary/80 font-semibold focus:outline-none">Sign in</button></>
          )}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md animate-in fade-in slide-in-from-bottom-8 duration-500">
        <div className="bg-card py-8 px-4 shadow sm:rounded-2xl sm:px-10 border border-border/50 backdrop-blur-sm">
          
          {error && (
            <div className={`mb-6 p-3 rounded-lg flex items-center text-sm ${error.includes('successful') ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-destructive/10 text-destructive border border-destructive/20'}`}>
              <AlertCircle size={16} className="mr-2" />
              {error}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            {!isLogin && (
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground">
                  Full Name
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                  </div>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required={!isLogin}
                    value={formData.name}
                    onChange={handleChange}
                    className="appearance-none block w-full pl-10 pr-3 py-2 border border-border bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent sm:text-sm text-foreground transition-shadow"
                    placeholder="Vijay Sri"
                  />
                </div>
              </div>
            )}

            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Account Type
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input type="radio" name="role" value="User" checked={formData.role === 'User'} onChange={handleChange} className="text-primary focus:ring-primary" />
                    <span className="text-sm">Standard User</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input type="radio" name="role" value="Admin" checked={formData.role === 'Admin'} onChange={handleChange} className="text-primary focus:ring-primary" />
                    <span className="text-sm">System Admin</span>
                  </label>
                </div>
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground">
                Email address
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="appearance-none block w-full pl-10 pr-3 py-2 border border-border bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent sm:text-sm text-foreground transition-shadow"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            {!isForgotMode && (
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-foreground">
                  Password
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="appearance-none block w-full pl-10 pr-3 py-2 border border-border bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent sm:text-sm text-foreground transition-shadow"
                  placeholder="••••••••"
                />
              </div>
              {isLogin && (
                 <div className="flex justify-end mt-2">
                    <button type="button" onClick={() => setIsForgotMode(true)} className="text-xs font-semibold text-primary hover:underline">Forgot your password?</button>
                 </div>
              )}
            </div>
            )}

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-2.5 px-4 rounded-lg shadow-sm text-sm font-medium text-primary-foreground bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all items-center group disabled:opacity-70"
              >
                {loading ? 'Processing...' : (isForgotMode ? 'Send Recovery Email' : (isLogin ? 'Sign in' : 'Create Account'))}
                {!loading && !isForgotMode && <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
