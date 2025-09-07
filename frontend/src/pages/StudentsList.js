import React, { useState, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import API from "../api";
import StudentFormModal from "../shared/StudentFormModal";
import { useSelector } from "react-redux";

function fetchStudents({ queryKey }) {
  const [_key, params] = queryKey;
  return API.get("/students", { params }).then(r => r.data);
}

export default function StudentsList() {
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [q, setQ] = useState("");
  const [className, setClassName] = useState("");
  const [editing, setEditing] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const queryClient = useQueryClient();
  const auth = useSelector(s => s.auth);

  const params = useMemo(() => ({ page, limit, q, className }), [page, limit, q, className]);

  const { data, isLoading } = useQuery(["students", params], fetchStudents, { keepPreviousData: true });

  const delMutation = useMutation((id) => API.delete(`/students/${id}`), {
    onSuccess: () => queryClient.invalidateQueries(["students"])
  });

  const onCreate = () => {
    setEditing(null);
    setShowModal(true);
  };

  const onEdit = (s) => {
    setEditing(s);
    setShowModal(true);
  };

  const doDelete = (id) => {
    if (!window.confirm("Delete student?")) return;
    delMutation.mutate(id);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Students</h3>
        {auth.user.role === "Admin" && <button className="btn btn-success" onClick={onCreate}>Add Student</button>}
      </div>

      <div className="row g-2 mb-3">
        <div className="col-md-4">
          <input className="form-control" placeholder="Search by first name" value={q} onChange={e => { setPage(1); setQ(e.target.value); }} />
        </div>
        <div className="col-md-3">
          <input className="form-control" placeholder="Filter by class" value={className} onChange={e => { setPage(1); setClassName(e.target.value); }} />
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-hover">
          <thead className="table-light">
            <tr>
              <th>Roll</th>
              <th>Profile</th>
              <th>Name</th>
              <th>Class</th>
              <th>Gender</th>
              {auth.user.role === "Admin" && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr><td colSpan={6}>Loading...</td></tr>
            ) : data?.students.length ? (
              data.students.map(s => (
                <tr key={s.id}>
                  <td>{s.rollNo}</td>
                  <td>
                    {s.profilePic ? <img src={`${API.defaults.baseURL.replace('/api','')}/uploads/${s.profilePic}`} alt="" style={{width:50,height:50,objectFit:"cover",borderRadius:6}} /> : <div style={{width:50,height:50,background:"#eee",borderRadius:6}}/>}
                  </td>
                  <td>{s.firstName} {s.lastName}</td>
                  <td>{s.class}</td>
                  <td>{s.gender}</td>
                  {auth.user.role === "Admin" && (
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-2" onClick={() => onEdit(s)}>Edit</button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => doDelete(s.id)}>Delete</button>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr><td colSpan={6}>No students found</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="d-flex justify-content-between align-items-center">
        <div>Showing page {data?.page || page} — total {data?.total ?? 0}</div>
        <div>
          <nav>
            <ul className="pagination mb-0">
              <li className={`page-item ${page <= 1 ? 'disabled' : ''}`}>
                <button className="page-link" onClick={() => setPage(p => Math.max(1, p-1))}>Prev</button>
              </li>
              <li className="page-item"><span className="page-link">{page}</span></li>
              <li className={`page-item ${data && (page >= Math.ceil((data.total||0)/limit)) ? 'disabled' : ''}`}>
                <button className="page-link" onClick={() => setPage(p => p+1)}>Next</button>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      {showModal && (
        <StudentFormModal
          show={showModal}
          onClose={() => { setShowModal(false); setEditing(null); }}
          editing={editing}
          onSaved={() => { setShowModal(false); queryClient.invalidateQueries(["students"]); }}
        />
      )}
    </div>
  );
}
