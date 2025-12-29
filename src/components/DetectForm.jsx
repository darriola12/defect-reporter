function Field({ label, children }) {
  return (
    <div className="field">
      <label>{label}</label>
      {children}
    </div>
  );
}

export default function DefectForm({ formData, setFormData }) {
  function update(field, value) {
    if (field === "submitter") {
      localStorage.setItem("submitter", value);
    }
    setFormData({ ...formData, [field]: value });
  }

  return (
    <div className="card">
      <h2>Defect Details</h2>

      <Field label="Company Name">
        <input
          value={formData.companyName}
          onChange={e => update("companyName", e.target.value)}
        />
      </Field>

      <Field label="Company ID">
        <input
          value={formData.companyId}
          onChange={e => update("companyId", e.target.value)}
        />
      </Field>

      <Field label="Customer ID (optional)">
        <input
          value={formData.customerId}
          onChange={e => update("customerId", e.target.value)}
        />
      </Field>

      <Field label="Submitter">
        <input
          value={formData.submitter}
          onChange={e => update("submitter", e.target.value)}
        />
      </Field>

      <Field label="What's broken">
        <textarea
          value={formData.whatsBroken}
          onChange={e => update("whatsBroken", e.target.value)}
        />
      </Field>

      <Field label="Affected URL">
        <input
          value={formData.url}
          onChange={e => update("url", e.target.value)}
        />
      </Field>

      <Field label="When did this happen">
        <input
          value={formData.when}
          onChange={e => update("when", e.target.value)}
        />
      </Field>

      <Field label="Affected users">
        <input
          value={formData.affected}
          onChange={e => update("affected", e.target.value)}
        />
      </Field>

      <Field label="Blocking / Critical?">
        <input
          value={formData.blocking}
          onChange={e => update("blocking", e.target.value)}
        />
      </Field>

      <Field label="Workaround">
        <textarea
          value={formData.workaround}
          onChange={e => update("workaround", e.target.value)}
        />
      </Field>


      <Field label="Developer Console Info">
        <textarea
          value={formData.consoleInfo}
          onChange={e => update("consoleInfo", e.target.value)}
        />
      </Field>

      <Field label="Relevant IDs">
        <textarea
          value={formData.relevantIds}
          onChange={e => update("relevantIds", e.target.value)}
        />
      </Field>
    </div>
  );
}
