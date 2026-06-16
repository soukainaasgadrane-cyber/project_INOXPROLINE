import { NavLink } from 'react-router-dom';
import {
  BanknotesIcon,
  BuildingOfficeIcon,
  ChartBarIcon,
  ClipboardDocumentListIcon,
  CubeIcon,
  DocumentTextIcon,
  ShoppingCartIcon,
  TruckIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline';
import { useSettings } from '../contexts/SettingsContext';

const navigation = [
  { nameKey: 'dashboard', href: '/', icon: ChartBarIcon },
  {
    nameKey: 'crm',
    icon: BuildingOfficeIcon,
    children: [
      { nameKey: 'accounts', href: '/crm/accounts' },
      { nameKey: 'contacts', href: '/crm/contacts' },
      { nameKey: 'reports', href: '/crm/rapports' },
      

    ],
  },
  {
    nameKey: 'sales',
    icon: ShoppingCartIcon,
    children: [
      { nameKey: 'quotes', href: '/ventes/devis' },
      { nameKey: 'proforma', href: '/ventes/proforma' },
      { nameKey: 'orders', href: '/ventes/commandes' },
      { nameKey: 'deliveryNotes', href: '/ventes/bons-livraison' },
      { nameKey: 'invoices', href: '/ventes/factures' },
      { nameKey: 'creditNotes', href: '/ventes/avoirs' },
      { nameKey: 'recurringInvoices', href: '/ventes/factures-recurrentes' },
      { nameKey: 'reports', href: '/ventes/rapports' },
    ],
  },
  {
    nameKey: 'purchases',
    icon: TruckIcon,
    children: [
      { nameKey: 'priceRequests', href: '/achats/demandes-prix' },
      { nameKey: 'purchaseOrders', href: '/achats/bons-commandes' },
      { nameKey: 'receptions', href: '/achats/bon-reception' },
      { nameKey: 'invoices', href: '/achats/factures' },
      { nameKey: 'creditNotes', href: '/achats/avoirs' },
      { nameKey: 'reports', href: '/achats/rapports' },
    ],
  },
  {
    nameKey: 'finance',
    icon: BanknotesIcon,
    children: [
      { nameKey: 'transactions', href: '/finance/transactions' },
      { nameKey: 'collection', href: '/finance/recouvrement' },
      { nameKey: 'reconciliation', href: '/finance/rapprochement' },
      { nameKey: 'bankStatements', href: '/finance/releves-bancaires' },
      { nameKey: 'chequeDeposits', href: '/finance/remises-cheques' },
      { nameKey: 'cheques', href: '/finance/cheques' },
      { nameKey: 'reports', href: '/finance/rapports' },
    ],
  },
  {
    nameKey: 'catalog',
    icon: CubeIcon,
    children: [
      { nameKey: 'articles', href: '/catalogue/articles' },
      { nameKey: 'reports', href: '/catalogue/rapports' },
    ],
  },
  {
    nameKey: 'collaborators',
    icon: UserGroupIcon,
    children: [
      { nameKey: 'users', href: '/collaborateurs/users' },
      { name: 'Grow', href: '/collaborateurs/grow' },
      { nameKey: 'history', href: '/collaborateurs/historique' },
    ],
  },
];

const linkBase = 'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition';
const childBase = 'block rounded-md px-3 py-2 text-sm transition';

export default function Sidebar() {
  const { t } = useSettings();
  const label = (item) => item.name || t[item.nameKey] || item.nameKey;

  return (
    <aside className="flex h-screen w-72 shrink-0 flex-col border-r border-slate-800 bg-slate-950 text-white">
      <div className="border-b border-slate-800 px-5 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-cyan-500 text-sm font-bold text-slate-950">
            PI
          </div>
          <div>
            <p className="text-lg font-bold leading-tight">InoxProline</p>
            <p className="text-xs uppercase tracking-wide text-slate-400">ERP industriel</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-4 overflow-y-auto px-3 py-4">
        {navigation.map((section) => (
          <div key={section.nameKey || section.name}>
            {section.href ? (
              <NavLink
                end
                to={section.href}
                className={({ isActive }) =>
                  `${linkBase} ${isActive ? 'bg-cyan-500 text-slate-950' : 'text-slate-200 hover:bg-slate-900'}`
                }
              >
                <section.icon className="h-5 w-5" />
                {label(section)}
              </NavLink>
            ) : (
              <>
                <div className="mb-2 flex items-center gap-3 px-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  <section.icon className="h-4 w-4" />
                  {label(section)}
                </div>
                <div className="space-y-1 pl-7">
                  {section.children.map((item) => (
                    <NavLink
                      key={item.href}
                      to={item.href}
                      className={({ isActive }) =>
                        `${childBase} ${
                          isActive
                            ? 'bg-slate-800 text-cyan-300'
                            : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                        }`
                      }
                    >
                      {label(item)}
                    </NavLink>
                  ))}
                </div>
              </>
            )}
          </div>
        ))}
      </nav>

      <div className="border-t border-slate-800 px-5 py-4 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <ClipboardDocumentListIcon className="h-4 w-4" />
          Gestion commerciale
        </div>
        <div className="mt-2 flex items-center gap-2">
          <DocumentTextIcon className="h-4 w-4" />
          Finance, stock et documents
        </div>
      </div>
    </aside>
  );
}
