import type { CareerRole } from "@/data/careers";

/** The scenario an applicant answers. Shared by the role page and the form. */
export function AssessmentBrief({ role }: { role: CareerRole }) {
  const { scenario, points, note } = role.assessment;

  return (
    <div className="space-y-3 text-sm text-[#b8b0a8] leading-relaxed">
      {scenario.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {points && (
        <>
          <p className="font-semibold text-white">In your response, explain:</p>
          <ol className="list-decimal pl-5 space-y-1.5">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ol>
        </>
      )}
      {note && <p>{note}</p>}
    </div>
  );
}
