import { HeroSection } from "../HeroSection";
import heroImage from "@assets/generated_images/Professional_African_IT_office_workspace_52bd0b56.png";

export default function HeroSectionExample() {
  return (
    <HeroSection
      title="Votre Partenaire IT de Confiance en Afrique"
      subtitle="Des solutions informatiques innovantes et sécurisées pour propulser votre entreprise vers le futur"
      backgroundImage={heroImage}
    />
  );
}
