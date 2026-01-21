
import React from 'react';
import { Edit2, Mail, Phone, MapPin, User, Key } from 'lucide-react';
import { Corsista } from '../types';

interface ParticipantTableProps {
  data: Corsista[];
  onEdit: (c: Corsista) => void;
  onDelete: (id: string) => void;
}

const ParticipantTable: React.FC<ParticipantTableProps> = ({ data, onEdit, onDelete }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead className="bg-slate-800 border-b border-slate-700">
          <tr>
            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Anagrafica</th>
            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider hidden md:table-cell">Contatti</th>
            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider hidden lg:table-cell">Dettagli Corso</th>
            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Azioni</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {data.map((item) => (
            <tr key={item.id} className="hover:bg-slate-800/40 transition-colors group">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-900/50 flex items-center justify-center text-blue-400 font-bold border border-blue-800/50">
                    {item.cognomeNome.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-blue-400">{item.cognomeNome}</div>
                    <div className="flex flex-col gap-0.5 mt-0.5">
                      <div className="text-[11px] text-slate-400 flex items-center gap-1 font-medium">
                        <User className="w-3 h-3" /> {item.userName}
                      </div>
                      <div className="text-[11px] text-blue-300 flex items-center gap-1 font-mono bg-blue-900/30 px-1 rounded border border-blue-800/30">
                        <Key className="w-3 h-3" /> {item.password}
                      </div>
                    </div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap hidden md:table-cell">
                <div className="flex flex-col gap-1">
                  <div className="text-sm text-blue-400 flex items-center gap-2 font-medium">
                    <Mail className="w-3 h-3 text-slate-500" /> {item.email}
                  </div>
                  <div className="text-sm text-blue-400 flex items-center gap-2 font-medium">
                    <Phone className="w-3 h-3 text-slate-500" /> {item.cellulare}
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap hidden lg:table-cell">
                <div className="flex flex-col gap-1">
                  <div className="text-sm font-medium text-slate-300">Corso: <span className="text-blue-400 font-bold">#{item.nroCorso}</span></div>
                  <div className="text-xs text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> Provenienza: {item.luogoProvenienza || '-'}
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right">
                <div className="flex items-center justify-end gap-2">
                  <button 
                    onClick={() => onEdit(item)}
                    className="p-2 text-slate-500 hover:text-blue-400 hover:bg-blue-900/30 rounded-lg transition-all flex items-center gap-1"
                    title="Modifica"
                  >
                    <Edit2 className="w-4 h-4" />
                    <span className="text-xs font-semibold">Modifica</span>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ParticipantTable;
