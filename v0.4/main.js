import { site } from "./config.js";
import "./navigation.js";

function element                       (selector        )    {
  const match = document.querySelector   (selector);
  if (!match) throw new Error("Element fehlt: " + selector);
  return match;
}

const form = element                 ("#request");
const result = element("#result");
const status = element("#status");
const output = element("#output");
const fields = [
  ["name", "Name"],
  ["email", "E-Mail"],
  ["type", "Objektart"],
  ["region", "Lage / Region"],
  ["area", "Wohnfläche (m²)"],
  ["message", "Nachricht"],
].map(([id, label]) => ({
  label,
  field: element                                                            (
    "#" + id,
  ),
}));

function validate() {
  for (const { field, label } of fields) {
    field.setCustomValidity("");
    if (field.required && !field.value.trim())
      field.setCustomValidity("Bitte füllen Sie das Feld „" + label + "“ aus.");
    else if (field.validity.typeMismatch)
      field.setCustomValidity(
        "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
      );
    else if (!field.validity.valid)
      field.setCustomValidity(
        "Bitte geben Sie eine gültige positive Wohnfläche ein.",
      );
  }
}
form.noValidate = true;
element                   ("#generate").disabled =
  site.contactMode !== "local-draft";
form.addEventListener("input", () => {
  result.hidden = true;
  status.textContent = "";
  output.textContent = "";
  validate();
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  validate();
  if (!form.reportValidity()) {
    status.textContent =
      fields.find(({ field }) => !field.validity.valid)?.field
        .validationMessage ?? "";
    return;
  }
  output.textContent = [
    "Anfrageentwurf · Luogo del cuore",
    ...fields
      .filter(({ field }) => field.value.trim())
      .map(({ field, label }) => label + ": " + field.value.trim()),
  ].join("\n");
  result.hidden = false;
  status.textContent = "Lokale Vorschau erstellt.";
});
element("#copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(output.textContent ?? "");
    status.textContent = "Anfrage in die Zwischenablage kopiert.";
  } catch {
    status.textContent =
      "Kopieren ist hier gesperrt. Markieren Sie den Text oder speichern Sie die Textdatei.";
  }
});
element("#save").addEventListener("click", () => {
  const url = URL.createObjectURL(
    new Blob([output.textContent ?? ""], { type: "text/plain;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "Luogo-del-cuore-Anfrage.txt";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
