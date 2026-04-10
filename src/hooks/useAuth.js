import { useState, useEffect } from 'react';
import { getCurrentUser } from '../services/authService';
export default function useAuth(){
  const [user, setUser] = useState(null);
  useEffect(()=>{ setUser(getCurrentUser()); }, []);
  return { user };
}
