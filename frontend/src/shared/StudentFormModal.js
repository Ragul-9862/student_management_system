import React, { useState, useEffect } from "react";
import API from "../api";

export default function StudentFormModal({ show = true, onClose, editing, onSaved }) {
  const [form, setForm] = useState({
    firstName: "", lastName: "", class: "", gender: "Male", rollNo: "", dob: ""
  });
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (editing) {
      setForm({
        firstName: editing.firstName || "",
        lastName: editing.lastName || "",
        class: editing.class || "",
        gender: editing.gender || "Male",
        rollNo: editing.rollNo || "",
        dob: editing.dob ? editing.dob.split("T")[0] : ""
      });
    } else {
      setForm({ firstName: "", lastName: "", class: "", gender: "Male", rollNo: "", dob: "" });
    }
  }, [editing]);

  if (!show) return null;

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const fd = new FormData();
      Object.keys(form).forEach(k => fd.append(k, form[k] ?? ""));
      if (file) fd.append("profilePic", file);

      if (editing) {
        const res = await API.put(`/students/${editing.id}`, fd, { headers: { "Content-Type": "multipart/form-data" } });
      } else {
        const res = await API.post("/students", fd, { headers: { "Content-Type": "multipart/form-data" } });
      }
      setSaving(false);
      onSaved && onSaved();
    } catch (err) {
      setSaving(false);
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="modal show d-block" tabIndex="-1" role="dialog">
      <div className="modal-dialog modal-lg" role="document">
        <div className="modal-content">
          <form onSubmit={submit}>
            <div className="modal-header">
              <h5 className="modal-title">{editing ? "Edit Student" : "Add Student"}</h5>
              <button type="button" className="btn-close" onClick={onClose}></button>
            </div>
            <div className="modal-body">
              <div className="row g-2">
                <div className="col-md-6">
                  <label className="form-label">First name</label>
                  <input name="firstName" value={form.firstName} onChange={onChange} className="form-control" required />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Last name</label>
                  <input name="lastName" value={form.lastName} onChange={onChange} className="form-control" />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Class</label>
                  <input name="class" value={form.class} onChange={onChange} className="form-control" required />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Roll No</label>
                  <input name="rollNo" value={form.rollNo} onChange={onChange} className="form-control" required />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Gender</label>
                  <select name="gender" value={form.gender} onChange={onChange} className="form-select">
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label">DOB</label>
                  <input type="date" name="dob" value={form.dob} onChange={onChange} className="form-control" />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Profile picture</label>
                  <input type="file" accept="image/*" className="form-control" onChange={e => setFile(e.target.files[0])} />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Close</button>
              <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? "Saving..." : "Save"}</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
