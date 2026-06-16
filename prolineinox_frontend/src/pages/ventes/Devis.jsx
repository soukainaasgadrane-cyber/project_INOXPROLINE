import { useEffect, useState } from 'react';
import { convertDocument, getDocuments, deleteDocument, getDocumentPDF } from '../../services/salesService';
import DataTable from '../../components/tables/DataTable';
import { ArrowRightIcon, PlusIcon, DocumentArrowDownIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import { formatCurrency } from '../../utils/currency';
import { downloadPDF } from '../../utils/pdfExport';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';

export default function Devis() {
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
      const res = await getDocuments({ type: 'quote', search });
      setDocuments(res.data.data);
    } catch (err) {
      toast.error('Erreur chargement');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Supprimer ce devis ?')) {
      await deleteDocument(id);
      toast.success('Devis supprimé');
      fetchDocuments();
    }
  };

  const handlePDF = async (id) => {
    try {
      await downloadPDF(getDocumentPDF(id, 'quote'), `devis_${id}.pdf`);
    } catch (err) {
      toast.error('Erreur telechargement PDF');
    }
  };

  const handleConvertToOrder = async (id) => {
    try {
      const res = await convertDocument(id, 'order');
      const document = res.data.data || res.data;
      toast.success('Devis converti en bon de commande');
      navigate(`/ventes/commandes/${document.id}`);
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
          <button onClick={() => handleConvertToOrder(row.id)} className="text-emerald-600" title="Convertir en bon de commande">
            <ArrowRightIcon className="w-5 h-5" />
          </button>
          <Link to={`/ventes/devis/${row.id}`} className="text-blue-600"><PencilIcon className="w-5 h-5" /></Link>
          <button onClick={() => handlePDF(row.id)} className="text-indigo-600"><DocumentArrowDownIcon className="w-5 h-5" /></button>
          <button onClick={() => handleDelete(row.id)} className="text-red-600"><TrashIcon className="w-5 h-5" /></button>
        </div>
      ),
    },
  ];

  return (
    <div className="bg-white rounded shadow">
      <div className="p-4 border-b flex justify-between items-center">
        <h2 className="text-xl font-semibold">Devis</h2>
        <div className="flex flex-wrap gap-2">
          <Link to="/ventes/commandes" className="border border-emerald-600 text-emerald-700 px-4 py-2 rounded flex items-center gap-2">
            <ArrowRightIcon className="w-5 h-5" /> Convertir
          </Link>
          <Link to="/ventes/devis/nouveau" className="bg-indigo-600 text-white px-4 py-2 rounded flex items-center gap-2">
            <PlusIcon className="w-5 h-5" /> Nouveau devis
          </Link>
        </div>
      </div>
      <div className="p-4">
        <input
          type="text"
          placeholder="Rechercher par référence, client..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded px-3 py-2 mb-4"
        />
        <DataTable columns={columns} data={documents} loading={loading} />
      </div>
    </div>
  );
}
