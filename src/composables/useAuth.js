import { useAuthStore } from '../stores/auth.store';

export const useAuth = () => {
  const auth = useAuthStore();

  return {
    ...auth,
    isAuthenticated: Boolean(auth.user),
  };
};
