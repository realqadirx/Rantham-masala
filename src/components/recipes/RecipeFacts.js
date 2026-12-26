import { ChefHat, Clock, Users } from "lucide-react";
import { formatMinutes } from "@/lib/format";

/** Time, difficulty and servings. `full` splits prep and cooking time. */
export default function RecipeFacts({ recipe, full = false, className = "" }) {
  const facts = [
    full
      ? { icon: Clock, label: "Prep", value: formatMinutes(recipe.prep) }
      : { icon: Clock, label: "Time", value: formatMinutes(recipe.prep + recipe.cook) },
    full && { icon: Clock, label: "Cook", value: formatMinutes(recipe.cook) },
    { icon: ChefHat, label: "Difficulty", value: recipe.difficulty },
    full && { icon: Users, label: "Serves", value: recipe.serves },
  ].filter(Boolean);

  return (
    <dl className={`flex flex-wrap gap-x-5 gap-y-2 ${className}`}>
      {facts.map(({ icon: Icon, label, value }) => (
        <div key={label} className="flex items-center gap-2">
          <Icon aria-hidden="true" className="size-4.5 text-gold-deep" />
          <dt className={full ? "text-ash" : "sr-only"}>{label}</dt>
          <dd className={full ? "font-semibold" : ""}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
