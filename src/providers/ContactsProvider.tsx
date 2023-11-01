import React, { createContext, useContext, useEffect, useState } from 'react';
import { useWallet } from '~providers/WalletProvider';
import { REALM_SCHEMA_NAMES } from '~constants/keys';

const initialState = {
  contacts: [],
};

const ContactsContext = createContext<any>(initialState);

const ContactsProvider: React.FC<any> = ({ children }) => {
  const { wallet, walletReady } = useWallet();
  const [contacts, setContacts] = useState<any>(null);

  const onWalletContactsChange = (objects: any, _changes: any) => {
    if (objects.length) {
      const filteredObjects = objects.filter(
        (item: any) => !item.isServer && item.status === 'connected',
      );
      setContacts(filteredObjects);
    }
  };

  useEffect(() => {
    if (walletReady) {
      const contactWalletObjects = wallet.objects(REALM_SCHEMA_NAMES.CONTACT);

      try {
        contactWalletObjects.addListener(onWalletContactsChange);
      } catch (error) {
        console.log(
          `An exception was thrown within the wallet onChange listener: ${error}`,
        );
      }

      return () => contactWalletObjects.removeListener(onWalletContactsChange);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walletReady]);

  return (
    <ContactsContext.Provider value={{ contacts }}>
      {children}
    </ContactsContext.Provider>
  );
};

export const useContacts = () => useContext(ContactsContext);

export default ContactsProvider;
