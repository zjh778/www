import React, { createContext, useState, useContext, ReactNode } from 'react';

// 定义用户类型
interface User {
  id: number;
  name: string;
  email: string;
}

// 定义用户上下文值的类型
interface UserContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

// 创建用户上下文
const UserContext = createContext<UserContextType | undefined>(undefined);

// 创建用户提供者组件
export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  // 模拟登录函数
  const login = async (email: string, password: string): Promise<boolean> => {
    // 这里应该是实际的API调用
    // 现在我们只是模拟一个成功的登录
    if (email && password) {
      setUser({
        id: 1,
        name: '测试用户',
        email: email
      });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <UserContext.Provider value={{ 
      user, 
      login, 
      logout, 
      isAuthenticated: !!user 
    }}>
      {children}
    </UserContext.Provider>
  );
};

// 创建自定义Hook来使用用户上下文
export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
