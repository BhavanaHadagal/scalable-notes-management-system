import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Dashboard() {
  const navigate = useNavigate();

  const [notes, setNotes] = useState([]);
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    title: "",
    content: "",
  });

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchNotes = async () => {
    try {
      const res = await API.get("/notes");
      setNotes(res.data.data);
    } catch (err) {
      setMessage("Failed to fetch notes");
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    fetchNotes();
  }, []);

  const createNote = async (e) => {
    e.preventDefault();

    try {
      await API.post("/notes", form);
      setForm({ title: "", content: "" });
      setMessage("Note created successfully");
      fetchNotes();
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to create note");
    }
  };

  const deleteNote = async (id) => {
    try {
      await API.delete(`/notes/${id}`);
      setMessage("Note deleted successfully");
      fetchNotes();
    } catch (err) {
      setMessage(err.response?.data?.message || "Delete failed");
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-8 flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-md md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Notes Dashboard</h1>
            <p className="mt-1 text-slate-500">
              Welcome, {user?.name || "User"} ({user?.role || "user"})
            </p>
          </div>

          <button
            onClick={logout}
            className="rounded-lg bg-red-500 px-5 py-2 font-medium text-white hover:bg-red-600"
          >
            Logout
          </button>
        </div>

        {message && (
          <div className="mb-6 rounded-lg bg-blue-100 px-4 py-3 text-sm text-blue-700">
            {message}
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-md md:col-span-1">
            <h2 className="mb-4 text-xl font-semibold text-slate-800">
              Create Note
            </h2>

            <form onSubmit={createNote} className="space-y-4">
              <input
                type="text"
                placeholder="Enter note title"
                value={form.title}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />

              <textarea
                placeholder="Enter note content"
                value={form.content}
                rows="5"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                onChange={(e) => setForm({ ...form, content: e.target.value })}
              />

              <button
                type="submit"
                className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
              >
                Create Note
              </button>
            </form>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-md md:col-span-2">
            <h2 className="mb-4 text-xl font-semibold text-slate-800">My Notes</h2>

            {notes.length === 0 ? (
              <p className="text-slate-500">No notes found.</p>
            ) : (
              <div className="grid gap-4">
                {notes.map((note) => (
                  <div
                    key={note._id}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-800">
                          {note.title}
                        </h3>
                        <p className="mt-2 text-sm text-slate-600">
                          {note.content}
                        </p>
                      </div>

                      <button
                        onClick={() => deleteNote(note._id)}
                        className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;