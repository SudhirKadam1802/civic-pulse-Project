import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from '@/hooks/use-toast';
import axios from 'axios';

type User = {
  id: string;
  name?: string;
  email?: string;
  phone?: string;
  role?: 'user' | 'admin';
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (name: string, email: string, phone: string, password: string) => Promise<boolean>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();

  const setUserData = (user: User | null) => {
    setUser(user);
    setIsAdmin(user?.role === 'admin');
  };

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;
      try {
        const { data } = await axios.get('https://civic-pulse.onrender.com/api/auth/me', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUserData(data)
        localStorage.setItem('role', data.role);
      } catch (error) {
        console.error('Failed to fetch user:', error);
        localStorage.removeItem('token');
      }
    };

    fetchUser();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const { data } = await axios.post('https://civic-pulse.onrender.com/api/auth/login', {
        email,
        password,
      });

      if (data.token) {

        localStorage.setItem('token', data.token);
        localStorage.setItem('role', data.user.role);
        setUserData(data.user);


        toast({
          title: "Login successful",
          description: `Welcome back, ${data.user.name || 'User'}!`,
        });

        return true;
      }

      return false;
    } catch (error: any) {
      toast({
        title: "Login failed",
        description: error.response?.data?.message || "Invalid credentials",
        variant: "destructive",
      });
      return false;
    }
  };

  const register = async (name: string, email: string, phone: string, password: string): Promise<boolean> => {
    try {
      const { data } = await axios.post('https://civic-pulse.onrender.com/api/auth/signup', {
        name,
        email,
        phone,
        password,
        role: 'user'
      });

      if (data.token) {
        localStorage.setItem('token', data.token);
        setUserData(data.user);
        localStorage.setItem('role', data.user.role);

        toast({
          title: "Registration successful",
          description: `Welcome to Civic Pulse, ${name}!`,
        });

        return true;
      }

      return false;
    } catch (error: any) {
      toast({
        title: "Registration failed",
        description: error.response?.data?.message || "Unexpected error",
        variant: "destructive",
      });
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUserData(null);
    navigate('/');
    toast({
      title: "Logged out",
      description: "You have been successfully logged out",
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isAdmin,
        login,
        logout,
        register,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
