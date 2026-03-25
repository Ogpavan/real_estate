import { Building, Users, MapPin, TrendingUp } from "lucide-react";

const stats = [
  { icon: Building, value: "1M+", label: "Properties Listed", color: "#8B5CF6" },
  { icon: Users, value: "10K+", label: "Trusted Agents", color: "#EC4899" },
  { icon: MapPin, value: "500+", label: "Cities Covered", color: "#3B82F6" },
  { icon: TrendingUp, value: "50K+", label: "Happy Customers", color: "#10B981" },
];

export default function StatsSection() {
  return (
    <section data-testid="stats-section" className="relative bg-[#0A0F1C] py-20 border-t border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              data-testid={`stat-card-${i}`}
              className="text-center group"
            >
              <div
                className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${stat.color}15` }}
              >
                <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
              </div>
              <div className="text-3xl lg:text-4xl font-bold text-white tracking-tight font-['Outfit'] mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-[#94A3B8] font-['Manrope']">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
