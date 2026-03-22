import TeamCard from "./TeamCard";
import Manager from "../../assets/Team_image/manager.png"
import chairmanimage from "../../assets/Team_image/sumitFather.jpeg"
import coo from "../../assets/Team_image/sumitUncle.jpeg"
import { useEffect } from "react";

const coreTeam = [
  {
    name: "Tapendra Singh",
    role: "Founder",
    image: chairmanimage,
    description:
      "Defines company vision, strategic direction, and long-term growth with strong leadership.",
  },
  {
    name: "Tej Pratap Singh",
    role: "Co-founder",
    image: coo,
    description:
      "Managing day-to-day operations,Ensuring business operations run smoothly,Implementing company strategies at the operational level",
  },
  {
    name: "Manager",
    role: "General Manager",
    image :Manager,
    description:
      "Manages daily operations, team coordination, and smooth business functioning.",
  },
];



export default function Team() {

  useEffect(() => {
      window.scrollTo(0, 0);
    }, []);
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-yellow-400 via-white to-blue-600">
      <div className="max-w-7xl mx-auto space-y-20">

        {/* ===== Core Team Section ===== */}
        <div>
          <h2 className="text-4xl font-bold text-center text-black mb-4">
            Core Leadership Team
          </h2>
          <p className="text-center text-black/70 max-w-2xl mx-auto mb-12">
            Visionaries and leaders who guide the company’s strategy and growth.
          </p>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {coreTeam.map((member, index) => (
              <TeamCard key={index} member={member} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
