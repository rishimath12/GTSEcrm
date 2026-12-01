import { Card } from "@/components/ui/card";
import type { FieldValues, RecordSection } from "@/features/records/fields";

export function RecordSections({
  sections,
  values,
}: {
  sections: RecordSection[];
  values: FieldValues;
}) {
  return (
    <div className="record-sections">
      {sections.map((section) => (
        <Card key={section.title} className="record-section">
          <h2>{section.title}</h2>
          <dl className="record-field-grid">
            {section.fields.map((field) => (
              <div className="record-field" key={field.key}>
                <dt>
                  {field.label}
                  {field.description && <small>{field.description}</small>}
                </dt>
                <dd>
                  {values[field.key] || (
                    <span className="missing-field">Not provided</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Card>
      ))}
    </div>
  );
}

export function ExistingRecordDetails({ values }: { values: FieldValues }) {
  return (
    <Card className="record-section">
      <h2>Additional CRM details</h2>
      <dl className="record-field-grid">
        {Object.entries(values).map(([label, value]) => (
          <div className="record-field" key={label}>
            <dt>{label}</dt>
            <dd>
              {value || <span className="missing-field">Not provided</span>}
            </dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
