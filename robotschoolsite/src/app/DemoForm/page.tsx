"use client";

import React, { useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import { db } from "@/lib/firebase.config";
import { collection, addDoc, Timestamp } from "firebase/firestore";


const DemoForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    childAge: "",
    notes: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target as HTMLInputElement;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // basic client-side validation
    if (!formData.email || !formData.name) {
      toast.error('Please provide name and email.');
      return;
    }

    setLoading(true);
    try {
      // 1️⃣ Store booking in Firestore
      const docRef = await addDoc(collection(db, "demoBookings"), {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        childAge: formData.childAge,
        notes: formData.notes,
        createdAt: Timestamp.now(),
      });

      console.log("Booking stored with ID:", docRef.id);

      // 2️⃣ (optional) Send email confirmation
      const resp = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          childAge: formData.childAge,
        }),
      });

      const data = await resp.json();
      if (!resp.ok) throw new Error(data?.error || "Failed to send email");

      toast.success(`Demo booked! Confirmation sent to ${formData.email}`);
      setFormData({ name: "", email: "", phone: "", childAge: "", notes: "" });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      toast.error(`Failed to book demo: ${msg}`);
    } finally {
      setLoading(false);
    }

  };

  return (
    <div className="min-h-[98vh] flex items-center justify-center p-6 bg-linear-to-b from-green-50 to-white">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-100">
        <ToastContainer />
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-green-500 text-white rounded-full w-12 h-12 flex items-center justify-center text-2xl">🤖</div>
          <div>
            <h2 className="text-2xl font-semibold leading-tight">Book a Demo</h2>
            <p className="text-sm text-gray-600">A friendly intro session for your child — 30 minutes</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your full name"
              required
              className="mt-1 block w-full rounded-md border border-gray-200 px-3 py-2 shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-300"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="mt-1 block w-full rounded-md border border-gray-200 px-3 py-2 shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-300"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="(555) 555-0123"
                className="mt-1 block w-full rounded-md border border-gray-200 px-3 py-2 shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-300"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="childAge" className="block text-sm font-medium text-gray-700">Child&apos;s age</label>
              <input
                id="childAge"
                name="childAge"
                type="number"
                min={1}
                value={formData.childAge}
                onChange={handleChange}
                placeholder="e.g. 7"
                className="mt-1 block w-full rounded-md border border-gray-200 px-3 py-2 shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-300"
              />
            </div>

            <div>
              <label htmlFor="notes" className="block text-sm font-medium text-gray-700">Notes (optional)</label>
              <input
                id="notes"
                name="notes"
                type="text"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Anything you'd like us to know"
                className="mt-1 block w-full rounded-md border border-gray-200 px-3 py-2 shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-300"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className={`w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-white font-medium shadow transition ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'}`}
            >
              {loading ? 'Confirming a Demo class...' : 'Book demo'}
            </button>
            <p className="mt-2 text-xs text-gray-500">We respect your privacy. We&apos;ll only contact you about this demo.</p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DemoForm;
