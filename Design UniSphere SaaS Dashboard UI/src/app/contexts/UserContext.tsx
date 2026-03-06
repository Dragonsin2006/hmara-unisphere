import { createContext, useContext, useState, useEffect } from 'react';

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  bio: string;
  department: string;
  location: string;
  studentId: string;
  major: string;
  year: string;
  gpa: string;
  enrollmentDate: string;
  role: 'student' | 'teacher' | 'admin' | string;
  avatarColor: string;
  avatarUrl?: string;
}

interface UserContextType {
  user: UserProfile;
  updateUser: (updates: Partial<UserProfile>) => void;
}

const defaultUser: UserProfile = {
  name: 'John Doe',
  email: 'john.doe@university.edu',
  phone: '+1 (555) 123-4567',
  bio: 'Computer Science junior with a passion for full-stack development and AI research.',
  department: 'Computer Science',
  location: 'New York, USA',
  studentId: 'STU-2024-001',
  major: 'Computer Science',
  year: 'Junior',
  gpa: '3.5',
  enrollmentDate: 'September 2022',
  role: 'student',
  avatarColor: 'from-indigo-500 to-purple-600',
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile>(defaultUser);

  // ST1 Integration: Fetching data from the newly created Node.js Backend API
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch('/api/users/1');
        if (response.ok) {
          const apiUser = await response.json();
          // Update the React state with real data from the backend
          setUser((prev) => ({ 
            ...prev, 
            name: apiUser.name, 
            email: apiUser.email,
            role: apiUser.role.toLowerCase() 
          }));
        }
      } catch (error) {
        console.error("Failed to fetch user from ST1 Node.js backend:", error);
      }
    };

    fetchUserData();
  }, []);

  const updateUser = (updates: Partial<UserProfile>) => {
    setUser(prev => ({ ...prev, ...updates }));
  };

  return (
    <UserContext.Provider value={{ user, updateUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within UserProvider');
  return context;
}
