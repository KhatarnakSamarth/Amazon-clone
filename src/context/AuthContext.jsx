import React, { createContext, useCallback, useContext, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../utils/storage';

const AuthContext = createContext(null);

const DEFAULT_ADDRESSES = [
  {
    id: 'addr-1',
    name: 'Rahul Verma',
    phone: '9876543210',
    line1: '42 MG Road, Indiranagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560038',
    isDefault: true,
  },
];

const DEFAULT_LOCATION = {
  city: 'Bengaluru',
  pincode: '560038',
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useLocalStorage(STORAGE_KEYS.USER, null);
  const [addresses, setAddresses] = useLocalStorage(
    STORAGE_KEYS.ADDRESSES,
    DEFAULT_ADDRESSES
  );
  const [location, setLocation] = useLocalStorage(
    STORAGE_KEYS.LOCATION,
    DEFAULT_LOCATION
  );
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const signIn = useCallback(
    ({ name, email }) => {
      const profile = {
        id: `user-${Date.now()}`,
        name: name?.trim() || email.split('@')[0] || 'Customer',
        email: email.trim(),
        isPrimeMember: true,
        joinedAt: new Date().toISOString(),
      };
      setUser(profile);
      setIsAuthModalOpen(false);
      return profile;
    },
    [setUser]
  );

  const signOut = useCallback(() => {
    setUser(null);
  }, [setUser]);

  const addAddress = useCallback(
    (address) => {
      const newAddress = {
        ...address,
        id: `addr-${Date.now()}`,
        isDefault: addresses.length === 0 || Boolean(address.isDefault),
      };
      setAddresses((prev) =>
        newAddress.isDefault
          ? [newAddress, ...prev.map((a) => ({ ...a, isDefault: false }))]
          : [...prev, newAddress]
      );
      if (newAddress.city && newAddress.pincode) {
        setLocation({ city: newAddress.city, pincode: newAddress.pincode });
      }
      return newAddress;
    },
    [addresses.length, setAddresses, setLocation]
  );

  const removeAddress = useCallback(
    (id) => {
      setAddresses((prev) => prev.filter((a) => a.id !== id));
    },
    [setAddresses]
  );

  const updateLocation = useCallback(
    (nextLocation) => {
      setLocation({
        city: nextLocation.city?.trim() || 'Bengaluru',
        pincode: nextLocation.pincode?.trim() || '560038',
      });
    },
    [setLocation]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        addresses,
        location,
        isAuthModalOpen,
        openAuthModal: () => setIsAuthModalOpen(true),
        closeAuthModal: () => setIsAuthModalOpen(false),
        signIn,
        signOut,
        addAddress,
        removeAddress,
        updateLocation,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
