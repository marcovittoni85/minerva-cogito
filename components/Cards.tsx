import { signals } from "@/data/signals";
import { archive } from "@/data/archive";
import { sessions } from "@/data/sessions";

export default function Cards() {
  return (
    <section className="grid grid-cols-3 gap-8 px-20 py-10">
      {[signals, archive, sessions].map((data, idx) => {
        const titles = ["Signals", "Archive", "Sessions"];
        return (
          <div key={idx} className="bg-[#0F2747] p-10 rounded-2xl">
            <h3 className="text-3xl mb-8">{titles[idx]}</h3>

            {data.map((item: any, i: number) => (
              <p key={i} className="mb-4 text-sm text-gray-300">
                {item.title || item}
                <br />
                {item.date && (
                  <span className="text-xs text-gray-500">{item.date}</span>
                )}
              </p>
            ))}
          </div>
        );
      })}
    </section>
  );
}
