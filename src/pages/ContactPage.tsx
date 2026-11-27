import React, { useEffect } from 'react';
import { Contact } from '../components/Contact';

const ContactPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Contact – Chamara Rusiru Saumya';
  }, []);
  return <Contact />;
};

export default ContactPage;
