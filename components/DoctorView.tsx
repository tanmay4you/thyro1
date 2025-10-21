
import React, { useState } from 'react';
import { Doctor, Visit } from '../types';
import { PlusIcon, PhoneIcon, LocationIcon, CalendarIcon, CloseIcon } from './icons';

interface DoctorViewProps {
  doctors: Doctor[];
  setDoctors: React.Dispatch<React.SetStateAction<Doctor[]>>;
}

const AddDoctorModal: React.FC<{
  onClose: () => void;
  onAdd: (doctor: Omit<Doctor, 'id' | 'visits'>) => void;
}> = ({ onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && phone && location) {
      onAdd({ name, phone, location });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-20 p-4">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-sm">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Add New Doctor</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
            <CloseIcon />
          </button>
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
            <label htmlFor="location" className="block text-sm font-medium text-gray-700">Location</label>
            <input type="text" id="location" value={location} onChange={e => setLocation(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" required />
          </div>
          <div className="mt-6 flex justify-end">
            <button type="button" onClick={onClose} className="mr-2 py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">Cancel</button>
            <button type="submit" className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">Add Doctor</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const DoctorDetailModal: React.FC<{
  doctor: Doctor;
  onClose: () => void;
  onUpdateDoctor: (updatedDoctor: Doctor) => void;
}> = ({ doctor, onClose, onUpdateDoctor }) => {
    const [visitDate, setVisitDate] = useState(new Date().toISOString().split('T')[0]);
    const [feedback, setFeedback] = useState('');
    const [followUpDate, setFollowUpDate] = useState('');

    const handleAddVisit = (e: React.FormEvent) => {
        e.preventDefault();
        if (visitDate && feedback) {
            const newVisit: Visit = {
                id: Date.now().toString(),
                date: visitDate,
                feedback,
                followUpDate
            };
            const updatedDoctor = { ...doctor, visits: [...doctor.visits, newVisit] };
            onUpdateDoctor(updatedDoctor);
            setFeedback('');
            setFollowUpDate('');
        }
    }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start z-20 p-4 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-xl my-8 p-6 w-full max-w-sm">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">{doctor.name}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
            <CloseIcon />
          </button>
        </div>

        <div className="text-gray-600 space-y-2 mb-6">
            <div className="flex items-center"><PhoneIcon /><span className="ml-2">{doctor.phone}</span></div>
            <div className="flex items-center"><LocationIcon /><span className="ml-2">{doctor.location}</span></div>
        </div>
        
        <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-2 border-b pb-1">Add Visit</h3>
            <form onSubmit={handleAddVisit}>
                <div className="mb-2">
                    <label htmlFor="visitDate" className="block text-sm font-medium text-gray-700">Visit Date</label>
                    <input type="date" id="visitDate" value={visitDate} onChange={e => setVisitDate(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" required />
                </div>
                <div className="mb-2">
                    <label htmlFor="feedback" className="block text-sm font-medium text-gray-700">Feedback/Reaction</label>
                    <textarea id="feedback" value={feedback} onChange={e => setFeedback(e.target.value)} rows={3} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" required></textarea>
                </div>
                 <div className="mb-4">
                    <label htmlFor="followUpDate" className="block text-sm font-medium text-gray-700">Follow-up Reminder</label>
                    <input type="date" id="followUpDate" value={followUpDate} onChange={e => setFollowUpDate(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" />
                </div>
                <button type="submit" className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700">Add Visit</button>
            </form>
        </div>

        <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2 border-b pb-1">Visit History</h3>
            <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                {doctor.visits.length > 0 ? (
                    [...doctor.visits].reverse().map(visit => (
                        <div key={visit.id} className="bg-slate-50 p-3 rounded-md">
                            <p className="font-semibold text-gray-800">{new Date(visit.date).toLocaleDateString()}</p>
                            <p className="text-gray-600 text-sm">{visit.feedback}</p>
                            {visit.followUpDate && <p className="text-sm text-red-600 mt-1 flex items-center"><CalendarIcon /><span className="ml-1">Follow-up: {new Date(visit.followUpDate).toLocaleDateString()}</span></p>}
                        </div>
                    ))
                ) : (
                    <p className="text-gray-500 text-sm">No visits recorded.</p>
                )}
            </div>
        </div>

      </div>
    </div>
  );
};

const DoctorView: React.FC<DoctorViewProps> = ({ doctors, setDoctors }) => {
  const [isAddModalOpen, setAddModalOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  const handleAddDoctor = (doctorData: Omit<Doctor, 'id' | 'visits'>) => {
    const newDoctor: Doctor = {
      id: Date.now().toString(),
      ...doctorData,
      visits: [],
    };
    setDoctors(prev => [newDoctor, ...prev]);
  };
  
  const handleUpdateDoctor = (updatedDoctor: Doctor) => {
    setDoctors(prev => prev.map(d => d.id === updatedDoctor.id ? updatedDoctor : d));
    setSelectedDoctor(updatedDoctor); // Keep modal open with updated data
  }


  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Doctors</h2>
        <button
          onClick={() => setAddModalOpen(true)}
          className="bg-indigo-600 text-white rounded-full p-2 shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <PlusIcon />
        </button>
      </div>

      <div className="space-y-3">
        {doctors.length > 0 ? (
          doctors.map(doctor => (
            <div key={doctor.id} onClick={() => setSelectedDoctor(doctor)} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 cursor-pointer hover:shadow-md transition-shadow">
              <h3 className="font-bold text-lg text-gray-900">{doctor.name}</h3>
              <div className="text-sm text-gray-500 mt-1 space-y-1">
                <div className="flex items-center"><PhoneIcon /><span className="ml-2">{doctor.phone}</span></div>
                <div className="flex items-center"><LocationIcon /><span className="ml-2">{doctor.location}</span></div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-10 px-4 bg-slate-50 rounded-lg">
            <p className="text-gray-500">No doctors found.</p>
            <p className="text-gray-400 text-sm mt-1">Click the '+' button to add your first doctor.</p>
          </div>
        )}
      </div>

      {isAddModalOpen && <AddDoctorModal onClose={() => setAddModalOpen(false)} onAdd={handleAddDoctor} />}
      {selectedDoctor && <DoctorDetailModal doctor={selectedDoctor} onClose={() => setSelectedDoctor(null)} onUpdateDoctor={handleUpdateDoctor} />}
    </div>
  );
};

export default DoctorView;
