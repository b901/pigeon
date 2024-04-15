import React, { createContext, useContext, useEffect, useState } from 'react';
import { REALM_SCHEMA_NAMES } from '~constants/keys';
import { useRealm } from '@realm/react';

const initialState = {
  contacts: [],
};

const ContactsContext = createContext<any>(initialState);

const ContactsProvider: React.FC<any> = ({ children }) => {
  const realm = useRealm();
  const [contacts, setContacts] = useState([]);

  const onWalletContactsChange = (objects: any, _changes: any) => {
    if (objects.length) {
      const filteredObjects = objects.filter(
        (item: any) => !item.isServer && item.status === 'connected',
      );
      setContacts(filteredObjects);
    }
  };

  useEffect(() => {
    const contactWalletObjects = realm.objects(REALM_SCHEMA_NAMES.CONTACT);

    try {
      contactWalletObjects.addListener(onWalletContactsChange);
    } catch (error) {
      console.log(
        `An exception was thrown within the wallet onChange listener: ${error}`,
      );
    }

    return () => contactWalletObjects.removeListener(onWalletContactsChange);
  }, [realm]);

  return (
    <ContactsContext.Provider value={{ contacts }}>
      {children}
    </ContactsContext.Provider>
  );
};

export const useContacts = () => useContext(ContactsContext);

export default ContactsProvider;
