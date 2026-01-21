
import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import { Corsista } from '../types';

interface ParticipantFormProps {
  onClose: () => void;
  onSubmit: (data: Omit<Corsista, 'id'>) => void;
  initialData: Corsista | null;
}

const ParticipantForm: React.FC<ParticipantFormProps> = ({ onClose, onSubmit, initialData }) => {
  const [formData, setFormData] = useState<Omit<Corsista, 'id'>>({
    cognomeNome: '',
    dataNascita: '',
    email: '',
    cellulare: '',
    luogoProvenienza: '',
    titolo: '',
    password: '',
    userName: '',
    nroCorso: '',
    note: ''
  });

  useEffect(() => {
    if (initialData) {
      const { id, ...rest } = initialData;
      setFormData(rest);
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const fields = [
    { name: 'cognomeNome', label: 'Cognome e Nome', type: 'text', required: true },
    { name: 'dataNascita', label: 'Data di Nascita', type: 'date', required: true },
    { name: 'email', label: 'Indirizzo Mail', type: 'email', required: true },
    { name: 'cellulare', label: 'N.ro Cellulare', type: 'tel', required: true },
    { name: 'luogoProvenienza', label: 'Luogo di Provenienza', type: 'text' },
    { name: 'titolo', label: 'Titolo', type: 'text' },
    { name: 'userName', label: 'User Name', type: 'text', required: true },
    { name: 'password', label: 'Password', type: 'text', required: true },
    { name: 'nroCorso', label: 'N.ro Corso', type: 'text', required: true },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col max-h-[90vh] border border-slate-800">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">
            {initialData ? 'Modifica Corsista' : 'Nuovo Corsista'}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {fields.map(field => (
            <div key={field.name} className={field.name === 'cognomeNome' ? 'md:col-span-2' : ''}>
              <label className="block text-sm font-semibold text-slate-400 mb-1">
                {field.label} {field.required && <span className="text-red-500">*</span>}
              </label>
              <input
                type={field.type}
                name={field.name}
                value={(formData as any)[field.name]}
                onChange={handleChange}
                required={field.required}
                className="w-full px-4 py-2 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none text-blue-400 font-medium placeholder:text-slate-700 color-scheme-dark"
              />
            </div>
          ))}
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-slate-400 mb-1">Note</label>
            <textarea
              name="note"
              value={formData.note}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-2 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none resize-none text-blue-400 font-medium placeholder:text-slate-700"
            />
          </div>

          <div className="md:col-span-2 flex gap-3 pt-4 sticky bottom-0 bg-slate-900">
            <button
              type="submit"
              className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl shadow-lg transition-all active:scale-[0.98]"
            >
              <Save className="w-5 h-5" />
              Salva Dati
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-slate-800 text-slate-400 font-semibold rounded-xl hover:bg-slate-800 transition-all"
            >
              Annulla
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ParticipantForm;