import { useState } from "react";
import "./App.css";
import ActivityList from "./ActivityList";

function App() {

  const [activities, setActivities] = useState([
    { id: 1, text: "Belajar React dan JSX" },
    { id: 2, text: "Mengerjakan Praktikum Modul 11" },
    { id: 3, text: "Review Materi Props & State" },
  ]);

  const [inputValue, setInputValue] = useState("");

  const [errorMsg, setErrorMsg] = useState("");

  const handleAddActivity = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) {
      setErrorMsg("Nama aktivitas tidak boleh kosong.");
      return;
    }
    const newActivity = {
      id: Date.now(),
      text: trimmed,
    };
    setActivities([...activities, newActivity]);
    setInputValue("");
    setErrorMsg("");
  };

  const handleDeleteActivity = (id) => {
    setActivities(activities.filter((item) => item.id !== id));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleAddActivity();
  };

  return (
    <div className="app-wrap">
      <div className="card">

        {/* Header */}
        <div className="card-header">
          <div className="badge">Praktikum Modul 11</div>
          <h1>Daftar Aktivitas Mahasiswa</h1>
          <p>Kelola dan pantau aktivitas harianmu</p>
        </div>

        {/* Body */}
        <div className="card-body">

          {/* Statistik */}
          <div className="stats-row">
            <div className="stat-card">
              <div className="stat-number blue">{activities.length}</div>
              <div className="stat-label">Total Aktivitas</div>
            </div>
            <div className="stat-card">
              <div className={`stat-number ${activities.length === 0 ? "red" : "green"}`}>
                {activities.length === 0 ? "—" : activities.length}
              </div>
              <div className="stat-label">
                {activities.length === 0 ? "Belum Ada" : "Aktif"}
              </div>
            </div>
          </div>

          {/* Form tambah aktivitas */}
          <div className="section-label">Tambah Aktivitas Baru</div>
          <div className="add-row">
            <input
              type="text"
              placeholder="Contoh: Membaca buku algoritma..."
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                if (errorMsg) setErrorMsg("");
              }}
              onKeyDown={handleKeyDown}
            />
            <button className="btn-add" onClick={handleAddActivity}>
              + Tambah
            </button>
          </div>

          {/* Pesan error validasi */}
          {errorMsg && <div className="error-msg">⚠ {errorMsg}</div>}

          <div className="divider" />

          {/* Label daftar */}
          <div className="section-label">
            Daftar Aktivitas{" "}
            {activities.length > 0 && (
              <span className="count-badge">{activities.length}</span>
            )}
          </div>

          {/* ActivityList menerima props: items dan onDelete */}
          <ActivityList
            items={activities}
            onDelete={handleDeleteActivity}
          />

          {/* Tombol hapus semua — conditional rendering */}
          {activities.length > 0 && (
            <button className="btn-clear" onClick={() => setActivities([])}>
              Hapus Semua Aktivitas
            </button>
          )}

        </div>
      </div>

      <p className="footer-note">
        Aplikasi React · Modul 11 · Pemrograman Web
      </p>
    </div>
  );
}

export default App;
