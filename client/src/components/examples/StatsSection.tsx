import { StatsSection } from "../StatsSection";

export default function StatsSectionExample() {
  const stats = [
    { value: "100+", label: "Projets Réalisés" },
    { value: "50+", label: "Clients Satisfaits" },
    { value: "10+", label: "Années d'Expérience" },
    { value: "24/7", label: "Support Disponible" },
  ];

  return <StatsSection stats={stats} />;
}
