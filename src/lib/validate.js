// Small, dependency-free validator used on the server for every form.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s-]{6,25}$/;

export function validate(body, schema) {
  const data = {};
  const errors = {};

  for (const [key, rule] of Object.entries(schema)) {
    let value = body?.[key];

    if (rule.type === "checkbox") {
      const checked = value === "on" || value === true || value === "true";
      if (rule.required && !checked) errors[key] = rule.message || "This field is required.";
      data[key] = checked;
      continue;
    }

    // Several tick boxes with the same name, e.g. "Services you need"
    if (rule.type === "multi") {
      const picked = [value].flat().filter((v) => rule.options.includes(v));
      if (rule.required && !picked.length) errors[key] = rule.message || "Please choose at least one option.";
      data[key] = picked.join(", ");
      continue;
    }

    value = typeof value === "string" ? value.trim() : "";

    if (!value) {
      if (rule.required) errors[key] = rule.message || `Please enter your ${rule.label.toLowerCase()}.`;
      data[key] = "";
      continue;
    }

    if (rule.max && value.length > rule.max) {
      errors[key] = `${rule.label} must be ${rule.max} characters or fewer.`;
    }

    if (rule.type === "email" && !EMAIL_RE.test(value)) {
      errors[key] = "Please enter a valid email address.";
    }

    if (rule.type === "phone" && !PHONE_RE.test(value)) {
      errors[key] = "Please enter a valid phone number.";
    }

    if (rule.type === "url") {
      try {
        const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
        if (!url.hostname.includes(".")) throw new Error("bad host");
        value = url.toString();
      } catch {
        errors[key] = "Please enter a valid website address, for example example.com.";
      }
    }

    if (rule.options && !rule.options.includes(value)) {
      errors[key] = "Please choose an option from the list.";
    }

    data[key] = value;
  }

  return { data, errors: Object.keys(errors).length ? errors : null };
}
