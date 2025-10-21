import React, { useState } from 'react';
import { Patient, Doctor } from '../types';
import { PlusIcon, PhoneIcon, TestTubeIcon, CalendarIcon, CloseIcon, DoctorIcon, CallIcon, WhatsAppIcon } from './icons';

interface PatientViewProps {
  patients: Patient[];
  setPatients: React.Dispatch<React.SetStateAction<Patient[]>>;
  doctors: Doctor[];
}

const AddPatientModal: React.FC<{
  onClose: () => void;
  onAdd: (patient: Omit<Patient, 'id'>) => void;
  doctors: Doctor[];
}> = ({ onClose, onAdd, doctors }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [referringDoctorName, setReferringDoctorName] = useState('');
  const [tests, setTests] = useState('');
  const [visitDate, setVisitDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && phone && referringDoctorName && visitDate) {
      onAdd({
        name,
        phone,
        referringDoctorName,
        tests: tests.split(',').map(t => t.trim()).filter(Boolean),
        visitDate
      });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-20 p-4">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-sm">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Add New Patient</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800"><CloseIcon /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
            <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" required />
          </div>
          <div className="mb-4">
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone</label>
            <input type="tel" id="phone" value={phone} onChange={e => setPhone(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" required />
          </div>
          <div className="mb-4">
            <label htmlFor="doctor" className="block text-sm font-medium text-gray-700">Referring Doctor</label>
            <input
              type="text"
              id="doctor"
              value={referringDoctorName}
              onChange={e => setReferringDoctorName(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              list="doctors-list"
              required
            />
            <datalist id="doctors-list">
              {doctors.map(doc => <option key={doc.id} value={doc.name} />)}
            </datalist>
          </div>
          <div className="mb-4">
            <label htmlFor="tests" className="block text-sm font-medium text-gray-700">Tests (comma separated)</label>
            <input type="text" id="tests" value={tests} onChange={e => setTests(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div className="mb-4">
            <label htmlFor="visitDate" className="block text-sm font-medium text-gray-700">Visit Date</label>
            <input type="date" id="visitDate" value={visitDate} onChange={e => setVisitDate(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" required />
          </div>
          <div className="mt-6 flex justify-end">
            <button type="button" onClick={onClose} className="mr-2 py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">Cancel</button>
            <button type="submit" className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700">Add Patient</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const PhoneActionModal: React.FC<{
  phone: string;
  onClose: () => void;
}> = ({ phone, onClose }) => {
    // Basic cleanup for whatsapp link. It removes non-digit characters.
    const whatsappNumber = phone.replace(/\D/g, '');

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-end z-30" onClick={onClose}>
      <div 
        className="bg-white rounded-t-2xl shadow-xl w-full max-w-sm" 
        style={{ animation: 'slide-up 0.3s ease-out' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b">
            <h3 className="font-semibold text-lg text-center text-gray-800">{phone}</h3>
            <p className="text-sm text-center text-gray-500">Choose an action</p>
        </div>
        <div className="p-2">
            <a 
                href={`tel:${phone}`}
                className="flex items-center w-full text-left p-4 rounded-lg hover:bg-gray-100 transition-colors"
            >
                <CallIcon />
                <span className="ml-4 text-gray-700 font-medium text-lg">Call</span>
            </a>
            <a 
                href={`https://wa.me/${whatsappNumber}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center w-full text-left p-4 rounded-lg hover:bg-gray-100 transition-colors"
            >
                <WhatsAppIcon />
                <span className="ml-4 text-gray-700 font-medium text-lg">Send WhatsApp</span>
            </a>
        </div>
        <div className="p-4 border-t bg-gray-50 rounded-b-2xl">
             <button onClick={onClose} className="w-full py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">Cancel</button>
        </div>
      </div>
      <style>{`
        @keyframes slide-up {
            from { transform: translateY(100%); }
            to { transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

const PatientView: React.FC<PatientViewProps> = ({ patients, setPatients, doctors }) => {
  const [isAddModalOpen, setAddModalOpen] = useState(false);
  const [actionablePhone, setActionablePhone] = useState<string | null>(null);

  const handleAddPatient = (patientData: Omit<Patient, 'id'>) => {
    const newPatient: Patient = {
      id: Date.now().toString(),
      ...patientData,
    };
    setPatients(prev => [newPatient, ...prev]);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Patients</h2>
        <button
          onClick={() => setAddModalOpen(true)}
          className="bg-indigo-600 text-white rounded-full p-2 shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <PlusIcon />
        </button>
      </div>

      <div className="space-y-3">
        {patients.length > 0 ? (
          patients.map(patient => (
            <div key={patient.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <h3 className="font-bold text-lg text-gray-900">{patient.name}</h3>
              <div className="text-sm text-gray-500 mt-1 space-y-1">
                <div onClick={() => setActionablePhone(patient.phone)} className="flex items-center cursor-pointer hover:text-indigo-600 transition-colors group w-fit">
                    <PhoneIcon /><span className="ml-2 group-hover:underline">{patient.phone}</span>
                </div>
                <div className="flex items-center"><DoctorIcon /><span className="ml-2">Ref: {patient.referringDoctorName}</span></div>
                <div className="flex items-center"><CalendarIcon /><span className="ml-2">{new Date(patient.visitDate).toLocaleDateString()}</span></div>
                {patient.tests.length > 0 && (
                    <div className="flex items-start pt-1">
                        <TestTubeIcon />
                        <span className="ml-2 flex flex-wrap gap-1">
                            {patient.tests.map((test, i) => <span key={i} className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2 py-0.5 rounded-full">{test}</span>)}
                        </span>
                    </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-10 px-4 bg-slate-50 rounded-lg">
            <p className="text-gray-500">No patients found.</p>
            <p className="text-gray-400 text-sm mt-1">Click the '+' button to add your first patient.</p>
          </div>
        )}
      </div>

      {isAddModalOpen && <AddPatientModal onClose={() => setAddModalOpen(false)} onAdd={handleAddPatient} doctors={doctors} />}
      {actionablePhone && <PhoneActionModal phone={actionablePhone} onClose={() => setActionablePhone(null)} />}
    </div>
  );
};

export default PatientView;