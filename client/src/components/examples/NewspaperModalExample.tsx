import { useState } from "react";
import { Button } from "@/components/ui/button";
import NewspaperModal from "../NewspaperModal";

export default function NewspaperModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  // todo: remove mock functionality
  const mockNewspaper = {
    id: "indian-express",
    name: "Indian Express",
    logo: "IE",
    color: "#C53030",
    headlines: [
      { title: "Union Budget 2024: Key highlights and sector-wise allocations", link: "#", pubDate: "2024-12-17" },
      { title: "Stock markets hit all-time high as FIIs return with strong inflows", link: "#", pubDate: "2024-12-17" },
      { title: "Climate summit reaches historic agreement on carbon emissions", link: "#", pubDate: "2024-12-16" },
      { title: "Tech giants announce major investments in Indian AI ecosystem", link: "#", pubDate: "2024-12-16" },
      { title: "State elections: Exit polls predict major political shift", link: "#", pubDate: "2024-12-15" },
    ],
  };

  return (
    <div>
      <Button onClick={() => setIsOpen(true)} data-testid="button-open-modal">
        Open Modal Preview
      </Button>
      <NewspaperModal 
        newspaper={mockNewspaper} 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)} 
      />
    </div>
  );
}
