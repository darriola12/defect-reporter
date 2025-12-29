import { useState } from "react";
import DefectForm from "./components/DetectForm";
import OutputPreview from "./components/OutputPreview";

export default function App() {
  const [formData, setFormData] = useState({
    companyName: "",
    companyId: "",
    customerId: "",
    submitter: localStorage.getItem("submitter") || "",
    whatsBroken: "",
    url: "",
    when: "",
    affected: "",
    blocking: "",
    workaround: "",
    consoleInfo: "",
    relevantIds: ""
  });

  return (
    <div className="container">
      <header className="header">
        <h1>Defect Reporting Tool</h1>
        <p>Quickly generate clean, consistent bug reports for Jira</p>
      </header>

      <div className="grid">
        <DefectForm formData={formData} setFormData={setFormData} />
        <OutputPreview formData={formData} />
      </div>
    </div>
  );
}
