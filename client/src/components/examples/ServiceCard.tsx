import { ServiceCard } from "../ServiceCard";
import { Code } from "lucide-react";

export default function ServiceCardExample() {
  return (
    <div className="p-6 max-w-sm">
      <ServiceCard
        title="Développement Web"
        description="Sites web modernes et applications sur mesure pour votre entreprise."
        icon={Code}
        href="/services/developpement-web"
      />
    </div>
  );
}
