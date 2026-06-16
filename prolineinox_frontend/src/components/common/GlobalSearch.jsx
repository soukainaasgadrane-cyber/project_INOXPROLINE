import { useState, useEffect, useRef } from 'react';
import api from '../../services/api';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

export default function GlobalSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (query.length < 2) {
      setResults(null);
      setOpen(false);
      return;
    }
    const delay = setTimeout(async () => {
      try {
        const res = await api.get(`/search?q=${query}`);
        setResults(res.data);
        setOpen(true);
      } catch (err) {}
    }, 300);
    return () => clearTimeout(delay);
  }, [query]);

  const documentPath = (document) => {
    const paths = {
      quote: 'devis',
      proforma: 'proforma',
      order: 'commandes',
      delivery_note: 'bons-livraison',
      invoice: 'factures',
      credit_note: 'avoirs',
    };

    return `/ventes/${paths[document.type] || 'devis'}/${document.id}`;
  };

  return (
    <div ref={wrapperRef} className="relative w-full">
      <div className="relative">
        <MagnifyingGlassIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
        <input
          type="text"
          placeholder="Rechercher..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>
      {open && results && (
        <div className="absolute left-0 mt-2 w-full bg-white rounded-lg shadow-xl z-50 border max-h-96 overflow-y-auto">
          {results.companies?.length > 0 && (
            <div className="p-3 border-b"><div className="font-semibold">Sociétés</div>{results.companies.map(c => <Link key={c.id} to={`/crm/accounts/${c.id}`} onClick={() => setOpen(false)} className="block py-1 hover:bg-gray-100">{c.name}</Link>)}</div>
          )}
          {results.contacts?.length > 0 && (
            <div className="p-3 border-b"><div className="font-semibold">Contacts</div>{results.contacts.map(c => <Link key={c.id} to={`/crm/contacts/${c.id}`} className="block py-1 hover:bg-gray-100">{c.first_name} {c.last_name}</Link>)}</div>
          )}
          {results.articles?.length > 0 && (
            <div className="p-3 border-b"><div className="font-semibold">Articles</div>{results.articles.map(a => <Link key={a.id} to={`/catalogue/articles/${a.id}`} className="block py-1 hover:bg-gray-100">{a.name}</Link>)}</div>
          )}
          {results.documents?.length > 0 && (
            <div className="p-3"><div className="font-semibold">Documents</div>{results.documents.map(d => <Link key={d.id} to={documentPath(d)} onClick={() => setOpen(false)} className="block py-1 hover:bg-gray-100">{d.reference}</Link>)}</div>
          )}
          {(!results.companies?.length && !results.contacts?.length && !results.articles?.length && !results.documents?.length) && <div className="p-4 text-center text-gray-500">Aucun résultat</div>}
        </div>
      )}
    </div>
  );
}
