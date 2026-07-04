import { createContext, useContext, useState, type ReactNode } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  adminEmail: string;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  changePassword: (currentPassword: string, newPassword: string) => boolean;
  changeEmail: (currentPassword: string, newEmail: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEFAULT_ADMIN_EMAIL = 'anshika.t@navgurukul.org';
const DEFAULT_ADMIN_PASSWORD = 'JagpalSir32';

function getStoredCredentials() {
  const storedEmail = localStorage.getItem('ppma_admin_email_stored');
  const storedPassword = localStorage.getItem('ppma_admin_password_stored');
  return {
    email: storedEmail || DEFAULT_ADMIN_EMAIL,
    password: storedPassword || DEFAULT_ADMIN_PASSWORD,
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('ppma_admin_auth') === 'true';
  });
  const [adminEmail, setAdminEmail] = useState<string>(() => {
    return localStorage.getItem('ppma_admin_email') || '';
  });

  const login = (email: string, password: string): boolean => {
    const creds = getStoredCredentials();
    if (email === creds.email && password === creds.password) {
      setIsAuthenticated(true);
      setAdminEmail(email);
      localStorage.setItem('ppma_admin_auth', 'true');
      localStorage.setItem('ppma_admin_email', email);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setAdminEmail('');
    localStorage.removeItem('ppma_admin_auth');
    localStorage.removeItem('ppma_admin_email');
  };

  const changePassword = (currentPassword: string, newPassword: string): boolean => {
    const creds = getStoredCredentials();
    if (currentPassword !== creds.password) {
      return false;
    }
    if (newPassword.length < 6) {
      return false;
    }
    localStorage.setItem('ppma_admin_password_stored', newPassword);
    return true;
  };

  const changeEmail = (currentPassword: string, newEmail: string): boolean => {
    const creds = getStoredCredentials();
    if (currentPassword !== creds.password) {
      return false;
    }
    if (!newEmail.includes('@')) {
      return false;
    }
    localStorage.setItem('ppma_admin_email_stored', newEmail);
    setAdminEmail(newEmail);
    localStorage.setItem('ppma_admin_email', newEmail);
    return true;
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, adminEmail, login, logout, changePassword, changeEmail }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
