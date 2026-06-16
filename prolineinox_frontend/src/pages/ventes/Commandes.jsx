import { useEffect, useState } from 'react';
import { convertDocument, getDocuments, deleteDocument, getDocumentPDF } from '../../services/salesService';
import DataTable from '../../components/tables/DataTable';
import { ArrowRightIcon, PlusIcon, DocumentArrowDownIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import { formatCurrency } from '../../utils/currency';
import { downloadPDF } from '../../utils/pdfExport';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';

const deliveryLabels = {
  pending: 'En attente',
  in_progress: 'En cours',
  partial: 'Partiel',
  delivered: 'Livre',
};

const paymentLabels = {
  unpaid: 'En attente',
  advance: 'Avance',
  paid: 'Paye',
};

export default function Commandes() {
  const navigate = useNavigate();
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchDocuments();
  }, [search]);

  const fetchDocuments = async () => {
    setLoading(true);
    try {
      const res = await getDocuments({ type: 'order', search });
      setDocuments(res.data.data);
    } catch (err) {
      toast.error('Erreur chargement');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Supprimer cette commande ?')) {
      await deleteDocument(id);
      toast.success('Supprimée');
      fetchDocuments();
    }
  };

  const handlePDF = (id) => {
    downloadPDF(getDocumentPDF(id, 'order'), `order_${id}.pdf`);
  };

  const handleConvert = async (id, targetType) => {
    try {
      const res = await convertDocument(id, targetType);
      const document = res.data.data || res.data;
      toast.success(targetType === 'invoice' ? 'Facture creee' : 'Bon de livraison cree');
      navigate(targetType === 'invoice' ? `/ventes/factures/${document.id}` : `/ventes/bons-livraison/${document.id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Conversion impossible');
    }
  };

  const columns = [
    { header: 'Référence', accessor: 'reference' },
    { header: 'Client', accessor: (row) => row.company?.name || '-' },
    { header: 'Date', accessor: 'document_date' },
    { header: 'Total', accessor: (row) => formatCurrency(row.total) },
    { header: 'Statut', accessor: 'status' },
    { header: 'Livraison', accessor: (row) => deliveryLabels[row.delivery_status] || row.delivery_status || '-' },
    { header: 'Paiement', accessor: (row) => paymentLabels[row.payment_status] || row.payment_status || '-' },
    { header: 'Avance', accessor: (row) => formatCurrency(row.advance_amount || 0) },
    {
      header: 'Actions',
      accessor: (row) => (
        <div className="flex gap-2">
          <button onClick={() => handleConvert(row.id, 'delivery_note')} className="text-emerald-600" title="Convertir en bon de livraison">
            <ArrowRightIcon className="w-5 h-5" />
          </button>
          <button onClick={() => handleConvert(row.id, 'invoice')} className="text-amber-600" title="Convertir en facture">
            <ArrowRightIcon className="w-5 h-5" />
          </button>
          <Link to={`/ventes/commandes/${row.id}`} className="text-blue-600"><PencilIcon className="w-5 h-5" /></Link>
          <button onClick={() => handlePDF(row.id)} className="text-indigo-600"><DocumentArrowDownIcon className="w-5 h-5" /></button>
          <button onClick={() => handleDelete(row.id)} className="text-red-600"><TrashIcon className="w-5 h-5" /></button>
        </div>
      ),
    },
  ];

  return (
    <div className="bg-white rounded shadow">
      <div className="p-4 border-b flex justify-between items-center">
        <h2 className="text-xl font-semibold">Commandes</h2>
        <Link to="/ventes/commandes/nouveau" className="bg-indigo-600 text-white px-4 py-2 rounded flex items-center gap-2">
          <PlusIcon className="w-5 h-5" /> Nouvelle commande
        </Link>
      </div>
      <div className="p-4">
        <input
          type="order"
          placeholder="Rechercher..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded px-3 py-2 mb-4"
        />
        <DataTable columns={columns} data={documents} loading={loading} />
      </div>
    </div>
  );
}
