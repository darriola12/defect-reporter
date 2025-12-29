export default function OutputPreview({ formData }) {
  const output = `
Company Name: ${formData.companyName}
Company ID: ${formData.companyId}
Customer ID: ${formData.customerId}

Submitter: ${formData.submitter}

What's broken:
${formData.whatsBroken}

Where:
${formData.url}

When:
${formData.when}

Affected users:
${formData.affected}

Blocking:
${formData.blocking}

Workaround:
${formData.workaround}


Developer Console:
${formData.consoleInfo}

Relevant IDs:
${formData.relevantIds}
`.trim();

  return (
    <div className="card preview">
      <h2>Jira-ready Preview</h2>

      <textarea readOnly value={output} />

      <button onClick={() => navigator.clipboard.writeText(output)}>
        Copy to Clipboard
      </button>
    </div>
  );
}
