import { useState } from "react";
import { Patient } from "../models/patient";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const PatientManager = ({ onSelectPatient }: { onSelectPatient: (patient: Patient) => void }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", dob: "", gender: "female", phone: "", email: "", address: "" });

  const filtered = patients.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <Card className="mb-8 rounded-2xl shadow-lg border border-primary/10 bg-white">
      <CardHeader>
        <CardTitle className="text-primary text-xl font-bold">Patient Management</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col md:flex-row gap-2 mb-6">
          <input
            className="input input-bordered flex-1 py-2 px-4 rounded-lg text-base focus:ring-2 focus:ring-primary"
            placeholder="Search patients by name..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <Button onClick={() => setShowForm(f => !f)} variant="medical" className="rounded-lg px-6">
            {showForm ? "Cancel" : "Add Patient"}
          </Button>
        </div>
        {showForm && (
          <form
            className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4 bg-primary/5 p-4 rounded-xl"
            onSubmit={e => {
              e.preventDefault();
              if (!form.name || !form.dob) return;
              setPatients([
                {
                  id: Date.now().toString(),
                  name: form.name,
                  dob: form.dob,
                  gender: form.gender as Patient["gender"],
                  phone: form.phone,
                  email: form.email,
                  address: form.address,
                  scans: []
                },
                ...patients
              ]);
              setForm({ name: "", dob: "", gender: "female", phone: "", email: "", address: "" });
              setShowForm(false);
            }}
          >
            <input className="input input-bordered py-2 px-4 rounded-lg" placeholder="Full Name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
            <input className="input input-bordered py-2 px-4 rounded-lg" type="date" value={form.dob} onChange={e => setForm(f => ({ ...f, dob: e.target.value }))} required />
            <select className="input input-bordered py-2 px-4 rounded-lg" value={form.gender} onChange={e => setForm(f => ({ ...f, gender: e.target.value }))}>
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="other">Other</option>
            </select>
            <input className="input input-bordered py-2 px-4 rounded-lg" placeholder="Phone" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
            <input className="input input-bordered py-2 px-4 rounded-lg" placeholder="Email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
            <input className="input input-bordered py-2 px-4 rounded-lg md:col-span-2" placeholder="Address" value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} />
            <Button type="submit" variant="medical" className="md:col-span-2 rounded-lg py-2 text-base">Save Patient</Button>
          </form>
        )}
        <div className="divide-y">
          {filtered.length === 0 && <div className="text-muted-foreground py-4">No patients found.</div>}
          {filtered.map(p => (
            <div key={p.id} className="py-3 flex items-center justify-between hover:bg-primary/5 rounded-lg transition-all">
              <div>
                <div className="font-medium text-lg">{p.name}</div>
                <div className="text-xs text-muted-foreground">DOB: {p.dob} | Gender: {p.gender}</div>
              </div>
              <Button size="sm" variant="outline" className="rounded-lg px-4" onClick={() => onSelectPatient(p)}>View Scans</Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
