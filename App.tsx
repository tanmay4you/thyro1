
import React, { useState, useEffect } from 'react';
import { Doctor, Patient, View } from './types';
import { DoctorIcon, PatientIcon, ExportIcon } from './components/icons';
import DoctorView from './components/DoctorView';
import PatientView from './components/PatientView';
import ExportView from './components/ExportView';

const App: React.FC = () => {
  const [view, setView] = useState<View>(View.Doctors);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);

  useEffect(() => {
    try {
      const storedDoctors = localStorage.getItem('pathology_doctors');
      if (storedDoctors) {
        setDoctors(JSON.parse(storedDoctors));
      }
      const storedPatients = localStorage.getItem('pathology_patients');
      if (storedPatients) {
        setPatients(JSON.parse(storedPatients));
      }
    } catch (error) {
      console.error("Failed to load data from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('pathology_doctors', JSON.stringify(doctors));
    } catch (error) {
      console.error("Failed to save doctors to localStorage", error);
    }
  }, [doctors]);

  useEffect(() => {
    try {
      localStorage.setItem('pathology_patients', JSON.stringify(patients));
    } catch (error) {
      console.error("Failed to save patients to localStorage", error);
    }
  }, [patients]);

  const renderView = () => {
    switch (view) {
      case View.Patients:
        return <PatientView patients={patients} setPatients={setPatients} doctors={doctors} />;
      case View.Export:
        return <ExportView doctors={doctors} patients={patients} />;
      case View.Doctors:
      default:
        return <DoctorView doctors={doctors} setDoctors={setDoctors} />;
    }
  };

  const NavItem: React.FC<{
    targetView: View;
    icon: React.ReactNode;
    label: string;
  }> = ({ targetView, icon, label }) => (
    <button
      onClick={() => setView(targetView)}
      className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200 ${
        view === targetView
          ? 'text-indigo-600'
          : 'text-gray-500 hover:text-indigo-500'
      }`}
    >
      {icon}
      <span className="text-xs mt-1">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-100 font-sans">
      <div className="max-w-md mx-auto bg-white shadow-lg min-h-screen pb-20">
        <header className="bg-indigo-600 text-white p-4 shadow-md sticky top-0 z-10">
          <h1 className="text-xl font-bold text-center">Pathology CRM</h1>
        </header>

        <main className="p-4">
          {renderView()}
        </main>

        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 shadow-up flex">
          <NavItem targetView={View.Doctors} icon={<DoctorIcon />} label="Doctors" />
          <NavItem targetView={View.Patients} icon={<PatientIcon />} label="Patients" />
          <NavItem targetView={View.Export} icon={<ExportIcon />} label="Export" />
        </nav>
      </div>
    </div>
  );
};

export default App;
