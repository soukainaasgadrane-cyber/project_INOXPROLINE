import { useEffect, useState } from 'react';
import { convertDocument, getDocuments, deleteDocument, getDocumentPDF } from '../../services/salesService';
import DataTable from '../../components/tables/DataTable';
import { ArrowRightIcon, PlusIcon, DocumentArrowDownIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import { formatCurrency } from '../../utils/currency';
import { downloadPDF } from '../../utils/pdfExport';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';

export default function BonsLivraison() {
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
      const res = await getDocuments({ type: 'delivery_note', search });
      setDocuments(res.data.data);
    } catch (err) {
      toast.error('Erreur chargement');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Supprimer ce bon de livraison ?')) {
      await deleteDocument(id);
      toast.success('Supprimée');
      fetchDocuments();
    }
  };

  const handlePDF = (id) => {
    downloadPDF(getDocumentPDF(id, 'delivery_note'), `delivery_note_${id}.pdf`);
  };

  const handleConvertToInvoice = async (id) => {
    try {
      const res = await convertDocument(id, 'invoice');
      const document = res.data.data || res.data;
      toast.success('Facture creee');
      navigate(`/ventes/factures/${document.id}`);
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
    {
      header: 'Actions',
      accessor: (row) => (
        <div className="flex gap-2">
          <button onClick={() => handleConvertToInvoice(row.id)} className="text-amber-600" title="Convertir en facture">
            <ArrowRightIcon className="w-5 h-5" />
          </button>
          <Link to={`/ventes/bons-livraison/${row.id}`} className="text-blue-600"><PencilIcon className="w-5 h-5" /></Link>
          <button onClick={() => handlePDF(row.id)} className="text-indigo-600"><DocumentArrowDownIcon className="w-5 h-5" /></button>
          <button onClick={() => handleDelete(row.id)} className="text-red-600"><TrashIcon className="w-5 h-5" /></button>
        </div>
      ),
    },
  ];

  return (
    <div className="bg-white rounded shadow">
      <div className="p-4 border-b flex justify-between items-center">
        <h2 className="text-xl font-semibold">Bons de livraison</h2>
        <Link to="/ventes/bons-livraison/nouveau" className="bg-indigo-600 text-white px-4 py-2 rounded flex items-center gap-2">
          <PlusIcon className="w-5 h-5" /> Nouveau bon de livraison
        </Link>
      </div>
      <div className="p-4">
        <input
          type="text"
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
