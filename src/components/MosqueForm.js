import React, { useState } from "react";

const API_URL = "http://localhost:3001/submit-mosque";

/* ---------- Time dropdown (5 min, 12h) ---------- */
const TIMES = (() => {
  const out = [];
  const pad = n => (n < 10 ? "0" + n : n);
  for (let h = 0; h < 24; h++) {
    for (let m = 0; m < 60; m += 5) {
      const hh = h % 12 === 0 ? 12 : h % 12;
      const ap = h < 12 ? "AM" : "PM";
      out.push(`${pad(hh)}:${pad(m)} ${ap}`);
    }
  }
  return out;
})();

const YES_NO = ["Yes", "No"];
const FIQH = ["Hanafi", "Shafi", "Maliki", "Hanbali", "Ahle Hadees", "Shia"];
const MASLAK = ["Deobandi", "Barelvi", "Ahle Hadees", "Shia", "Other"];
const CAPACITY = ["< 500", "500 – 1000", "1000 – 2000", "2000 – 5000", "5000+"];

export default function MosqueForm() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const initialForm = {
    mosqueName: "",
    address: "",
    locality: "",
    pinCode: "",
    latitude: "",
    longitude: "",
    fiqh: "",
    maslak: "",
    capacity: "",

    /* Authorities */
    auth1Name: "",
    auth1Contact: "",
    auth2Name: "",
    auth2Contact: "",
    auth3Name: "",
    auth3Contact: "",

    /* Facilities */
    bathroom: "No",
    washroom: "No",
    ladiesArea: "No",
    parking: "No",
    maktab: "No",

    /* Timings */
    fajrAdhan: "",
    fajrJamat: "",
    zuhrAdhan: "",
    zuhrJamat: "",
    asrAdhan: "",
    asrJamat: "",
    maghribAdhan: "",
    maghribJamat: "",
    ishaAdhan: "",
    ishaJamat: "",
    jumaAdhan: "",
    jumaKhutba: ""
  };

  const [form, setForm] = useState(initialForm);

  const update = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const submit = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!data.success) throw new Error();
      setSuccess(true);
    } catch {
      alert("❌ Submission failed");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setForm(initialForm);
    setStep(1);
    setSuccess(false);
  };

  /* ---------- UI ---------- */
  return (
    <div className="page">
      <div className="card">

        {!success && <h2>Mosque Registration</h2>}

        {/* ---------- SUCCESS SCREEN ---------- */}
        {success && (
          <div className="success">
            <h2>✅ Mosque Submitted</h2>
            <p>Data has been saved successfully.</p>
            <button onClick={resetForm}>Submit Another Mosque</button>
          </div>
        )}

        {/* ---------- STEP 1 ---------- */}
        {!success && step === 1 && (
          <>
            <label>Mosque Name</label>
            <input name="mosqueName" value={form.mosqueName} onChange={update} />

            <label>Locality</label>
            <input name="locality" value={form.locality} onChange={update} />

            <label>Address</label>
            <textarea name="address" value={form.address} onChange={update} />

            <label>Pin Code</label>
            <input name="pinCode" value={form.pinCode} onChange={update} />

            <label>Latitude</label>
            <input name="latitude" value={form.latitude} onChange={update} />

            <label>Longitude</label>
            <input name="longitude" value={form.longitude} onChange={update} />

            <label>Fiqh</label>
            <select name="fiqh" value={form.fiqh} onChange={update}>
              <option value="">Select</option>
              {FIQH.map(v => <option key={v}>{v}</option>)}
            </select>

            <label>Maslak</label>
            <select name="maslak" value={form.maslak} onChange={update}>
              <option value="">Select</option>
              {MASLAK.map(v => <option key={v}>{v}</option>)}
            </select>

            <label>Capacity</label>
            <select name="capacity" value={form.capacity} onChange={update}>
              <option value="">Select</option>
              {CAPACITY.map(v => <option key={v}>{v}</option>)}
            </select>

            <h3>Authorities</h3>

            <label>Authority 1 Name</label>
            <input name="auth1Name" value={form.auth1Name} onChange={update} />

            <label>Authority 1 Contact</label>
            <input name="auth1Contact" value={form.auth1Contact} onChange={update} />

            <label>Authority 2 Name (Optional)</label>
            <input name="auth2Name" value={form.auth2Name} onChange={update} />

            <label>Authority 2 Contact</label>
            <input name="auth2Contact" value={form.auth2Contact} onChange={update} />

            <label>Authority 3 Name (Optional)</label>
            <input name="auth3Name" value={form.auth3Name} onChange={update} />

            <label>Authority 3 Contact</label>
            <input name="auth3Contact" value={form.auth3Contact} onChange={update} />

            <h3>Facilities Available</h3>

            <label>Bathroom</label>
            <select name="bathroom" value={form.bathroom} onChange={update}>
              {YES_NO.map(v => <option key={v}>{v}</option>)}
            </select>

            <label>Washroom</label>
            <select name="washroom" value={form.washroom} onChange={update}>
              {YES_NO.map(v => <option key={v}>{v}</option>)}
            </select>

            <label>Ladies Prayer Area</label>
            <select name="ladiesArea" value={form.ladiesArea} onChange={update}>
              {YES_NO.map(v => <option key={v}>{v}</option>)}
            </select>

            <label>Parking Facility</label>
            <select name="parking" value={form.parking} onChange={update}>
              {YES_NO.map(v => <option key={v}>{v}</option>)}
            </select>

            <label>Maktab (Religious School)</label>
            <select name="maktab" value={form.maktab} onChange={update}>
              {YES_NO.map(v => <option key={v}>{v}</option>)}
            </select>

            <button onClick={() => setStep(2)}>Next →</button>
          </>
        )}

        {/* ---------- STEP 2 ---------- */}
        {!success && step === 2 && (
          <>
            <h3>Prayer Timings</h3>

            {[
              ["fajr","Fajr"],
              ["zuhr","Zuhr"],
              ["asr","Asr"],
              ["maghrib","Maghrib"],
              ["isha","Isha"],
              ["juma","Juma"]
            ].map(([k,l]) => (
              <div key={k}>
                <label>{l} Adhan</label>
                <select name={`${k}Adhan`} value={form[`${k}Adhan`]} onChange={update}>
                  <option value="">Select</option>
                  {TIMES.map(t => <option key={t}>{t}</option>)}
                </select>

                <label>{l} Jamat</label>
                <select name={`${k}Jamat`} value={form[`${k}Jamat`]} onChange={update}>
                  <option value="">Select</option>
                  {TIMES.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
            ))}

            <div className="row">
              <button onClick={() => setStep(1)}>← Back</button>
              <button disabled={loading} onClick={submit}>
                {loading ? "Submitting..." : "Submit"}
              </button>
            </div>
          </>
        )}
      </div>

      {/* ---------- STYLES ---------- */}
      <style>{`
        .page {
          min-height: 100vh;
          background: #f5f5f7;
          padding: 16px;
          font-family: -apple-system, BlinkMacSystemFont, Inter, sans-serif;
        }
        .card {
          max-width: 520px;
          margin: auto;
          background: white;
          padding: 20px;
          border-radius: 18px;
          box-shadow: 0 10px 30px rgba(0,0,0,.08);
        }
        h3 {
          margin-top: 20px;
        }
        label {
          font-size: 13px;
          font-weight: 600;
          margin-top: 12px;
          display: block;
        }
        input, textarea, select {
          width: 100%;
          padding: 12px;
          border-radius: 12px;
          border: 1px solid #d1d1d6;
          margin-top: 6px;
          font-size: 15px;
        }
        button {
          width: 100%;
          padding: 14px;
          border-radius: 14px;
          background: #000;
          color: #fff;
          border: none;
          font-size: 16px;
          margin-top: 16px;
        }
        .row {
          display: flex;
          gap: 10px;
        }
        .success {
          text-align: center;
          padding: 40px 10px;
        }
      `}</style>
    </div>
  );
}
