"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewProductPage() { // Renamed component
  const router = useRouter();
  const [form, setForm] = useState({
    // Updated fields from attraction to product schema
    title: "", 
    price: "", 
    description: "", 
    image: "", 
    category: "",
    color: "",
    tension: "",
    rating_rate: "",
    rating_count: ""
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    setSaving(true); setError("");
    
    // Prepare data, ensuring number fields are correctly cast
    const dataToSend = {
      ...form,
      price: form.price ? Number(form.price) : null,
      rating_rate: form.rating_rate ? Number(form.rating_rate) : null,
      rating_count: form.rating_count ? Number(form.rating_count) : null,
      // Ensure description is not null if required by DB
      description: form.description || ""
    };

    try {
      // Updated API endpoint from /api/attractions to /api/products
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dataToSend)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Create failed");
      
      // Updated redirect path from /attractions to /products
      router.push(`/products/${data.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div style={{ maxWidth: 640, margin: "24px auto" }}>
      <h1>Create New Product</h1> {/* Updated heading */}
      <form onSubmit={onSubmit} style={{ display: "grid", gap: 12 }}>
        {/* Updated input names and placeholders */}
        <input name="title" placeholder="Title" value={form.title} onChange={onChange} required />
        <input name="price" type="number" step="0.01" placeholder="Price" value={form.price} onChange={onChange} required />
        <input name="image" placeholder="Image URL" value={form.image} onChange={onChange} required />
        <input name="category" placeholder="Category" value={form.category} onChange={onChange} />
        <textarea name="description" placeholder="Description" rows={4} value={form.description} onChange={onChange} />
        
        {/* New fields */}
        <input name="color" placeholder="Color" value={form.color} onChange={onChange} />
        <input name="tension" placeholder="Tension (e.g., Medium)" value={form.tension} onChange={onChange} />
        <input name="rating_rate" type="number" step="0.1" placeholder="Rating Rate (e.g., 4.5)" value={form.rating_rate} onChange={onChange} />
        <input name="rating_count" type="number" placeholder="Rating Count (e.g., 120)" value={form.rating_count} onChange={onChange} />
        
        <button disabled={saving}>{saving ? "Saving..." : "Create"}</button>
        {error && <div style={{ color: "crimson" }}>{error}</div>}
      </form>
      <p><Link href="/products">Back</Link></p> {/* Updated link path */}
    </div>
  );
}