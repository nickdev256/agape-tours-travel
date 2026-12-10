import "./ManagePackages.css";

import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../../lib/supabase";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

const emptyForm = {
  title: "",
  slug: "",
  description: "",
  duration: "",
  price_ugx: "",
  image_url: "",
  icon: "paw",
  transport_included: false,
  tour_guide: false,
  accommodation: false,
  photography_stops: false,
  featured: false,
  is_published: false,
  display_order: 0,
};

async function adminRequest(path, options = {}) {
  const { data, error } = await supabase.auth.getSession();

  if (error || !data.session) {
    throw new Error("Your session expired. Please sign in again.");
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${data.session.access_token}`,
      ...(options.body ? { "Content-Type": "application/json" } : {}),
    },
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Request failed.");
  }

  return result;
}

export default function ManagePackages() {
  const [packages, setPackages] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadPackages = useCallback(async () => {
    setError("");

    try {
      const result = await adminRequest("/packages/admin");
      setPackages(result.packages || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPackages();
  }, [loadPackages]);

  function change(event) {
    const { name, value, type, checked } = event.target;

    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function startEditing(item) {
    setEditingId(item.id);
    setForm({
      ...emptyForm,
      ...item,
      description: item.description || "",
      image_url: item.image_url || "",
    });
    setError("");
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function save(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");

    try {
      await adminRequest(
        editingId ? `/packages/${editingId}` : "/packages",
        {
          method: editingId ? "PUT" : "POST",
          body: JSON.stringify({
            ...form,
            price_ugx: Number(form.price_ugx),
            display_order: Number(form.display_order),
          }),
        }
      );

      resetForm();
      setMessage(editingId ? "Package updated." : "Package created.");
      await loadPackages();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function remove(item) {
    if (!window.confirm(`Delete "${item.title}" permanently?`)) return;

    setBusy(true);
    setError("");
    setMessage("");

    try {
      await adminRequest(`/packages/${item.id}`, { method: "DELETE" });
      setMessage("Package deleted.");
      await loadPackages();

      if (editingId === item.id) resetForm();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="manage-packages">
      <header className="manage-packages-header">
        <div>
          <Link to="/admin">← Dashboard</Link>
          <h1>Tour packages</h1>
          <p>Manage the packages shown on your website.</p>
        </div>
        <Link to="/packages" target="_blank" rel="noreferrer">
          View website ↗
        </Link>
      </header>

      {error && <p className="manage-packages-error" role="alert">{error}</p>}
      {message && <p className="manage-packages-success" role="status">{message}</p>}

      <div className="manage-packages-layout">
        <section className="manage-packages-card">
          <h2>{editingId ? "Edit package" : "Add package"}</h2>

          <form onSubmit={save}>
            <label htmlFor="package-title">Title</label>
            <input
              id="package-title"
              name="title"
              value={form.title}
              onChange={change}
              maxLength={150}
              required
            />

            <label htmlFor="package-slug">Slug</label>
            <input
              id="package-slug"
              name="slug"
              value={form.slug}
              onChange={change}
              placeholder="example-tour"
              pattern="[a-z0-9]+(-[a-z0-9]+)*"
              required
            />

            <label htmlFor="package-description">Description</label>
            <textarea
              id="package-description"
              name="description"
              rows={4}
              value={form.description}
              onChange={change}
            />

            <div className="manage-packages-fields">
              <div>
                <label htmlFor="package-duration">Duration</label>
                <input
                  id="package-duration"
                  name="duration"
                  value={form.duration}
                  onChange={change}
                  placeholder="3 Days / 2 Nights"
                  required
                />
              </div>

              <div>
                <label htmlFor="package-price">Price (UGX)</label>
                <input
                  id="package-price"
                  name="price_ugx"
                  type="number"
                  min="0"
                  step="1"
                  value={form.price_ugx}
                  onChange={change}
                  required
                />
              </div>
            </div>

            <label htmlFor="package-image">Image URL</label>
            <input
              id="package-image"
              name="image_url"
              type="url"
              value={form.image_url}
              onChange={change}
              placeholder="https://..."
            />

            <div className="manage-packages-fields">
              <div>
                <label htmlFor="package-icon">Icon</label>
                <select
                  id="package-icon"
                  name="icon"
                  value={form.icon}
                  onChange={change}
                >
                  <option value="paw">Wildlife</option>
                  <option value="water">Water</option>
                  <option value="mountain">Mountain</option>
                  <option value="globe">Travel</option>
                  <option value="crown">Luxury</option>
                </select>
              </div>

              <div>
                <label htmlFor="package-order">Display order</label>
                <input
                  id="package-order"
                  name="display_order"
                  type="number"
                  min="0"
                  step="1"
                  value={form.display_order}
                  onChange={change}
                />
              </div>
            </div>

            <fieldset>
              <legend>Included features</legend>
              {[
                ["transport_included", "Transport"],
                ["tour_guide", "Tour guide"],
                ["accommodation", "Accommodation"],
                ["photography_stops", "Photography stops"],
              ].map(([name, label]) => (
                <label className="manage-packages-check" key={name}>
                  <input
                    type="checkbox"
                    name={name}
                    checked={form[name]}
                    onChange={change}
                  />
                  {label}
                </label>
              ))}
            </fieldset>

            <label className="manage-packages-check">
              <input
                type="checkbox"
                name="featured"
                checked={form.featured}
                onChange={change}
              />
              Feature on home page
            </label>

            <label className="manage-packages-check">
              <input
                type="checkbox"
                name="is_published"
                checked={form.is_published}
                onChange={change}
              />
              Publish on website
            </label>

            <div className="manage-packages-actions">
              <button type="submit" disabled={busy}>
                {busy ? "Saving..." : editingId ? "Save changes" : "Create package"}
              </button>
              {editingId && (
                <button type="button" onClick={resetForm} disabled={busy}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="manage-packages-card">
          <h2>Saved packages</h2>
          {loading && <p role="status">Loading packages...</p>}
          {!loading && packages.length === 0 && (
            <p>No packages yet. Add your first package using the form.</p>
          )}

          <div className="manage-packages-list">
            {packages.map((item) => (
              <article className="manage-packages-item" key={item.id}>
                {item.image_url && (
                  <img src={item.image_url} alt="" loading="lazy" />
                )}
                <div>
                  <h3>{item.title}</h3>
                  <p>
                    {item.duration} · UGX{" "}
                    {Number(item.price_ugx).toLocaleString("en-UG")}
                  </p>
                  <small>
                    {item.is_published ? "Published" : "Draft"}
                    {item.featured ? " · Featured" : ""}
                  </small>
                  <div className="manage-packages-actions">
                    <button
                      type="button"
                      onClick={() => startEditing(item)}
                      disabled={busy}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(item)}
                      disabled={busy}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}