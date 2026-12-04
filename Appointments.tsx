import React, { useState } from 'react';
import { db } from '../services/db';
import { Appointment } from '../types';
import { Calendar, Plus, Home, MapPin, CheckCircle2 } from 'lucide-react';
import { Modal } from '../components/common/Modal';
import { Badge } from '../components/common/Badge';

export const Appointments: React.FC = () => {
  const appointments = db.getAppointments();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState<number | ''>(40);
  const [type, setType] = useState<'walkin' | 'home_collection'>('home_collection');
  const [address, setAddress] = useState('');
  const [date, setDate] = useState('2026-08-05');
  const [timeSlot, setTimeSlot] = useState('08:00 AM - 09:00 AM');
  const [testNamesStr, setTestNamesStr] = useState('Executive Full Body Package');

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName || !phone) return;

    const newApt: Appointment = {
      id: 'apt-' + Date.now(),
      patientName,
      phone,
      age: Number(age) || 30,
      gender: 'Female',
      address,
      date,
      timeSlot,
      type,
      testNames: [testNamesStr],
      status: 'confirmed',
      assignedTechnician: 'Amit Kadam'
    };

    db.saveAppointment(newApt);
    db.addAuditLog('APPOINTMENT_BOOKED', 'Appointments', `Booked ${type} appointment for ${patientName}`);
    setIsModalOpen(false);
    window.location.reload();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-red-600" />
            Home Sample Collection & Clinic Appointments
          </h2>
          <p className="text-xs text-slate-500">Schedule home sample collection bookings, technician dispatching, and walk-in time slots</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Schedule Booking
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 font-bold uppercase">
              <th className="p-3.5">Patient Info</th>
              <th className="p-3.5">Booking Type</th>
              <th className="p-3.5">Date & Slot</th>
              <th className="p-3.5">Address / Location</th>
              <th className="p-3.5">Assigned Tech</th>
              <th className="p-3.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-semibold">
            {appointments.map(apt => (
              <tr key={apt.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                <td className="p-3.5 font-bold text-slate-900 dark:text-slate-100">
                  {apt.patientName}
                  <div className="text-[10px] text-slate-400 font-medium">{apt.phone}</div>
                </td>
                <td className="p-3.5">
                  {apt.type === 'home_collection' ? (
                    <span className="px-2 py-0.5 bg-red-50 text-red-700 font-extrabold rounded text-[10px] flex items-center gap-1 w-fit">
                      <Home className="w-3 h-3" /> Home Collection
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 bg-blue-50 text-blue-700 font-extrabold rounded text-[10px] w-fit">
                      Clinic Walk-in
                    </span>
                  )}
                </td>
                <td className="p-3.5">
                  <div className="font-bold text-slate-800 dark:text-slate-200">{apt.date}</div>
                  <div className="text-[10px] text-slate-400">{apt.timeSlot}</div>
                </td>
                <td className="p-3.5 text-slate-600 dark:text-slate-300">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    <span>{apt.address || 'Lab Premise'}</span>
                  </div>
                </td>
                <td className="p-3.5 font-bold text-emerald-600">{apt.assignedTechnician || 'Unassigned'}</td>
                <td className="p-3.5">
                  <Badge variant={apt.status === 'confirmed' ? 'success' : 'info'}>
                    {apt.status.toUpperCase()}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Booking Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Schedule Sample Collection Booking">
        <form onSubmit={handleBook} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-bold mb-1">Patient Name *</label>
              <input
                type="text"
                required
                placeholder="Sunita A. Kulkarni"
                value={patientName}
                onChange={e => setPatientName(e.target.value)}
                className="w-full p-2 border rounded font-bold"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Phone Number *</label>
              <input
                type="tel"
                required
                placeholder="9422334455"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full p-2 border rounded font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-bold mb-1">Type</label>
              <select
                value={type}
                onChange={e => setType(e.target.value as any)}
                className="w-full p-2 border rounded font-bold"
              >
                <option value="home_collection">Home Sample Collection</option>
                <option value="walkin">Clinic Walk-in</option>
              </select>
            </div>
            <div>
              <label className="block font-bold mb-1">Time Slot</label>
              <input
                type="text"
                value={timeSlot}
                onChange={e => setTimeSlot(e.target.value)}
                className="w-full p-2 border rounded font-bold"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold mb-1">Home Address</label>
            <input
              type="text"
              placeholder="Flat 302, Sai Residency, Tintarwani"
              value={address}
              onChange={e => setAddress(e.target.value)}
              className="w-full p-2 border rounded font-medium"
            />
          </div>

          <button type="submit" className="w-full py-3 bg-red-600 text-white font-extrabold rounded-xl shadow">
            Confirm Booking
          </button>
        </form>
      </Modal>
    </div>
  );
};
