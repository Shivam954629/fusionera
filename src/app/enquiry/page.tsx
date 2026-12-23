"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const inputCls = "w-full px-3 py-2 border border-gray-300 text-sm text-gray-900 bg-white focus:outline-none focus:border-[#110c42] transition";

type FormState = {
  title: string; first_name: string; last_name: string;
  company: string; designation: string; email: string;
  phone: string; address: string; pin_code: string;
  city: string; state: string; country: string;
  message: string; consent: boolean;
};

const EMPTY: FormState = {
  title: "", first_name: "", last_name: "", company: "", designation: "",
  email: "", phone: "", address: "", pin_code: "", city: "", state: "",
  country: "India", message: "", consent: false,
};

export default function EnquiryPage() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [loading, setLoading] = useState(false);

  const set = (k: keyof FormState, v: string | boolean) =>
    setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      router.push("/thank-you?type=enquiry");
    } catch {
      router.push("/thank-you?type=enquiry");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="enquiry" className="w-full py-8 md:py-12 reveal-on-scroll reveal-zoom bg-[#fffaf3]" data-reveal-delay="50">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="relative grid gap-6 p-4 text-[#110c42] sm:p-6 md:p-8">
          <div>
            <div className="mt-4 w-fit">
              <h2 className="text-2xl font-bold md:text-3xl text-[#110c42]">Enquiry Form</h2>
            </div>
            <p className="mt-4 text-sm text-black">Please fill the below form with your query</p>

            <div className="mt-6">
                <form onSubmit={handleSubmit} className="bg-white rounded-xl p-6 md:p-8" style={{ border: "1px solid rgba(17,12,66,0.15)" }}>

                  {/* Row 1 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Company Name <span className="text-[#dc2b23]">*</span></label>
                      <input required value={form.company} onChange={e => set("company", e.target.value)} className={inputCls} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Designation <span className="text-[#dc2b23]">*</span></label>
                      <input required value={form.designation} onChange={e => set("designation", e.target.value)} className={inputCls} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Title <span className="text-[#dc2b23]">*</span></label>
                      <select required value={form.title} onChange={e => set("title", e.target.value)} className={inputCls}>
                        <option value="">Select</option>
                        <option>Mr</option>
                        <option>Mrs</option>
                        <option>Ms</option>
                        <option>Dr</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">First Name <span className="text-[#dc2b23]">*</span></label>
                      <input required value={form.first_name} onChange={e => set("first_name", e.target.value)} className={inputCls} />
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Last Name <span className="text-[#dc2b23]">*</span></label>
                      <input required value={form.last_name} onChange={e => set("last_name", e.target.value)} className={inputCls} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Email <span className="text-[#dc2b23]">*</span></label>
                      <input required type="email" value={form.email} onChange={e => set("email", e.target.value)} className={inputCls} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Address <span className="text-[#dc2b23]">*</span></label>
                      <input required value={form.address} onChange={e => set("address", e.target.value)} className={inputCls} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Pin Code <span className="text-[#dc2b23]">*</span></label>
                      <input required value={form.pin_code} onChange={e => set("pin_code", e.target.value)} className={inputCls} />
                    </div>
                  </div>

                  {/* Row 3 */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">City <span className="text-[#dc2b23]">*</span></label>
                      <input required value={form.city} onChange={e => set("city", e.target.value)} className={inputCls} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">State <span className="text-[#dc2b23]">*</span></label>
                      <input required value={form.state} onChange={e => set("state", e.target.value)} className={inputCls} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Country <span className="text-[#dc2b23]">*</span></label>
                      <input required value={form.country} onChange={e => set("country", e.target.value)} className={inputCls} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Telephone <span className="text-[#dc2b23]">*</span></label>
                      <input required value={form.phone} onChange={e => set("phone", e.target.value)} className={inputCls} />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Query <span className="text-[#dc2b23]">*</span></label>
                      <input required value={form.message} onChange={e => set("message", e.target.value)} className={inputCls} />
                    </div>
                  </div>

                  {/* Consent + Submit */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <label className="flex items-start gap-2 cursor-pointer flex-1">
                      <input
                        type="checkbox"
                        checked={form.consent}
                        onChange={e => set("consent", e.target.checked)}
                        className="mt-0.5 accent-[#110c42] shrink-0"
                      />
                      <span className="text-xs text-gray-600 leading-5">
                        I agree to receive updates via WhatsApp, RCS, SMS &amp; Email
                      </span>
                    </label>
                    <button
                      type="submit"
                      disabled={loading}
                      className="shrink-0 px-10 py-2.5 text-sm font-bold text-white transition hover:opacity-90 disabled:opacity-60 rounded"
                      style={{ background: "#110c42" }}
                    >
                      {loading ? "Submitting..." : "Submit"}
                    </button>
                  </div>

                </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
