import React from "react";
import { useQuery } from "@tanstack/react-query";
import API from "../api";

export default function Dashboard() {
  const { data, isLoading } = useQuery(["dashboard"], async () => {
    const r = await API.get("/dashboard");
    return r.data;
  });

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      <h3>Dashboard</h3>
      <div className="row gy-3">
        <div className="col-md-4">
          <div className="card p-3">
            <h5>Total Students</h5>
            <h2>{data.total}</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3">
            <h5>Students per Class</h5>
            <ul className="list-unstyled mb-0">
              {data.perClass.map(c => <li key={c.class}>{c.class}: {c.count}</li>)}
            </ul>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3">
            <h5>Gender ratio</h5>
            <ul className="list-unstyled mb-0">
              {data.gender.map(g => <li key={g.gender}>{g.gender}: {g.count}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
