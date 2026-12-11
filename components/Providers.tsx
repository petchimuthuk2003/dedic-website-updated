'use client';

import { AuthProvider } from '@/context/AuthContext';
import PhoneModal from '@/components/PhoneModal';
import ScrollToTop from '@/components/ScrollToTop';
import { useAuth } from '@/context/AuthContext';

function PhoneModalHost() {
  const { showPhoneModal, setShowPhoneModal } = useAuth();
  if (!showPhoneModal) return null;
  return <PhoneModal onClose={() => setShowPhoneModal(false)} />;
}

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <ScrollToTop />
      <PhoneModalHost />
      {children}
    </AuthProvider>
  );
}
