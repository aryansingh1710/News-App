import NewspaperCard from "../NewspaperCard";

export default function NewspaperCardExample() {
  // todo: remove mock functionality
  const mockNewspaper = {
    id: "the-hindu",
    name: "The Hindu",
    logo: "TH",
    color: "#1A365D",
    headlines: [
      { title: "Parliament passes key amendment bill amid opposition protests", link: "#" },
      { title: "RBI holds interest rates steady, signals cautious approach ahead", link: "#" },
      { title: "India wins historic cricket series against Australia on home soil", link: "#" },
      { title: "New Metro line inaugurated connecting major business districts", link: "#" },
      { title: "Supreme Court delivers landmark ruling on environmental protection", link: "#" },
    ],
  };

  return (
    <div className="max-w-sm">
      <NewspaperCard 
        newspaper={mockNewspaper} 
        onClick={() => console.log("Card clicked")} 
      />
    </div>
  );
}
