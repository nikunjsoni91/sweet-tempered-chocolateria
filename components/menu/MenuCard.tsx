import { MenuCategory } from "@/data/menu";
import Swirl from "@/components/ui/Swirl";

export default function MenuCard({ category }: { category: MenuCategory }) {
  return (
    <div id={category.id} className="card-surface scroll-mt-28 p-8 sm:p-10">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl sm:text-3xl text-cream">{category.title}</h3>
          {category.subtitle && (
            <p className="mt-1.5 text-sm text-copper-light">{category.subtitle}</p>
          )}
        </div>
        <Swirl className="h-6 w-6 text-cream/15 shrink-0" />
      </div>

      <ul className="mt-8 divide-y divide-cream/10">
        {category.items.map((item) => (
          <li key={item.name} className="flex items-baseline justify-between gap-6 py-3.5">
            <div>
              <p className="text-cream/95 font-medium">{item.name}</p>
              {item.description && (
                <p className="mt-1 text-[13px] text-cream-muted leading-relaxed">
                  {item.description}
                </p>
              )}
            </div>
            {item.price && (
              <span className="shrink-0 font-display text-copper-light text-sm whitespace-nowrap">
                ${item.price}
              </span>
            )}
          </li>
        ))}
      </ul>

      {category.note && (
        <p className="mt-6 text-xs text-cream-dim italic">{category.note}</p>
      )}
    </div>
  );
}
