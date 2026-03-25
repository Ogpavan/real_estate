import { Badge } from "../components/ui/badge";
import { Building2, MapPin, ArrowRight } from "lucide-react";

const projects = [
  {
    name: "Godrej Horizon",
    builder: "Godrej Properties",
    location: "Airoli, Mumbai",
    type: "2, 3, 4 BHK",
    price: "1.2 Cr onwards",
    status: "Under Construction",
    image: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    name: "Prestige Lakeside Habitat",
    builder: "Prestige Group",
    location: "Whitefield, Bangalore",
    type: "2, 3 BHK",
    price: "95 Lakh onwards",
    status: "Ready to Move",
    image: "https://images.unsplash.com/photo-1759256243437-9c8f7238c42b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODl8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsdXh1cnklMjBtYW5zaW9uJTIwZHVza3xlbnwwfHx8fDE3NzQ0NTk4MjJ8MA&ixlib=rb-4.1.0&q=85",
  },
  {
    name: "DLF The Camellias",
    builder: "DLF Limited",
    location: "Golf Course Road, Gurgaon",
    type: "4, 5 BHK",
    price: "7.5 Cr onwards",
    status: "Nearing Possession",
    image: "https://images.pexels.com/photos/32870/pexels-photo.jpg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    name: "Brigade Utopia",
    builder: "Brigade Group",
    location: "Varthur, Bangalore",
    type: "2, 3 BHK",
    price: "78 Lakh onwards",
    status: "New Launch",
    image: "https://static.prod-images.emergentagent.com/jobs/6653880a-5c47-4311-9415-be4efe64118f/images/e131724c38b468ce17dc0b29e65513afd04b977c973b857577cf782e143c77e5.png",
  },
];

const statusColor = {
  "Under Construction": "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  "Ready to Move": "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  "Nearing Possession": "bg-blue-500/20 text-blue-400 border-blue-500/30",
  "New Launch": "bg-purple-500/20 text-purple-400 border-purple-500/30",
};

export default function NewProjects() {
  return (
    <section data-testid="new-projects-section" id="projects" className="relative bg-[#0A0F1C] py-24 lg:py-32">
      <div className="glow-orb w-[500px] h-[500px] bg-[#3B82F6] bottom-[10%] left-[-10%] opacity-10" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-16 gap-4">
          <div>
            <span className="text-sm font-semibold text-[#F59E0B] tracking-widest uppercase font-['Manrope'] mb-3 block">
              Top Developers
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tighter text-white font-['Outfit']">
              New Projects
            </h2>
          </div>
          <button
            data-testid="view-all-projects-btn"
            className="text-sm font-medium text-[#8B5CF6] hover:text-[#A78BFA] transition-colors font-['Manrope'] shrink-0"
          >
            View All Projects &rarr;
          </button>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide -mx-6 px-6">
          {projects.map((proj, i) => (
            <div
              key={i}
              data-testid={`project-card-${i}`}
              className="group glass rounded-2xl overflow-hidden min-w-[300px] sm:min-w-[340px] snap-start transition-all duration-300 hover:-translate-y-1 hover:border-white/20 cursor-pointer shrink-0"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={proj.image}
                  alt={proj.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <Badge className={`absolute top-4 left-4 text-xs ${statusColor[proj.status]}`}>
                  {proj.status}
                </Badge>
              </div>
              <div className="p-5">
                <p className="text-xs text-[#8B5CF6] font-semibold font-['Manrope'] mb-1">{proj.builder}</p>
                <h3 className="text-base font-semibold text-white font-['Outfit'] mb-2">{proj.name}</h3>
                <div className="flex items-center gap-1.5 text-[#64748B] text-xs mb-3 font-['Manrope']">
                  <MapPin className="w-3 h-3" />
                  {proj.location}
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-white/5">
                  <div>
                    <p className="text-xs text-[#64748B] font-['Manrope']">{proj.type}</p>
                    <p className="text-sm font-bold text-white font-['Outfit']">{proj.price}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#8B5CF6]/20 transition-colors">
                    <ArrowRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#8B5CF6]" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
