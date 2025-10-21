
import React, {useState} from 'react';
import { Doctor, Patient } from '../types';
import { DoctorIcon, PatientIcon } from './icons';

interface ExportViewProps {
  doctors: Doctor[];
  patients: Patient[];
}

const ExportView: React.FC<ExportViewProps> = ({ doctors, patients }) => {
    const [feedback, setFeedback] = useState('');
    
  const downloadTxtFile = (data: string, filename: string) => {
    const element = document.createElement("a");
    const file = new Blob([data], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element); // Required for this to work in FireFox
    element.click();
    document.body.removeChild(element);
  };

  const handleExportDoctors = () => {
    if (doctors.length === 0) {
        setFeedback('No doctor phone numbers to export.');
        setTimeout(() => setFeedback(''), 3000);
        return;
    }
    const phoneNumbers = doctors.map(doc => doc.phone).join('\n');
    downloadTxtFile(phoneNumbers, "doctor_phones.txt");
    setFeedback('Doctor phone numbers exported!');
    setTimeout(() => setFeedback(''), 3000);
  };

  const handleExportPatients = () => {
     if (patients.length === 0) {
        setFeedback('No patient phone numbers to export.');
        setTimeout(() => setFeedback(''), 3000);
        return;
    }
    const phoneNumbers = patients.map(p => p.phone).join('\n');
    downloadTxtFile(phoneNumbers, "patient_phones.txt");
    setFeedback('Patient phone numbers exported!');
    setTimeout(() => setFeedback(''), 3000);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Export Data</h2>
      <p className="text-gray-600 mb-6">
        Download phone numbers to send promotional offers or reminders. The data will be saved as a `.txt` file.
      </p>

      <div className="space-y-4">
        <button
          onClick={handleExportDoctors}
          className="w-full flex items-center justify-center py-3 px-4 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
        >
          <DoctorIcon />
          <span className="ml-3">Export Doctor Phone Numbers</span>
        </button>

        <button
          onClick={handleExportPatients}
          className="w-full flex items-center justify-center py-3 px-4 bg-teal-600 text-white font-semibold rounded-lg shadow-md hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 transition-colors"
        >
          <PatientIcon />
          <span className="ml-3">Export Patient Phone Numbers</span>
        </button>
      </div>
      {feedback && (
        <div className="mt-6 p-3 text-center text-sm text-green-800 bg-green-100 rounded-lg">
            {feedback}
        </div>
      )}
    </div>
  );
};

export default ExportView;
