export default function Process() {
  return (
    <section className="px-20 py-24 text-gray-300">
      <div className="grid grid-cols-4 gap-10 text-sm">
        {["Capture", "Filter", "Interpret", "Deliver"].map((step, i) => (
          <div key={i}>
            <p className="text-[#D4AF37] mb-2">
              {String(i + 1).padStart(2, "0")}
            </p>
            {step}
          </div>
        ))}
      </div>
    </section>
  );
}
