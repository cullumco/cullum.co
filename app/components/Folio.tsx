/** Small running header: credits on the left, section number on the right. */
export function Folio({ label, number }: { label: string; number?: string }) {
  return (
    <div className="credit mb-10 flex justify-between gap-6 border-b border-current pb-3 md:mb-14">
      <p>{label}</p>
      {number && <p aria-hidden="true">{number}</p>}
    </div>
  );
}
