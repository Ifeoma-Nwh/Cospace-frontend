import { useMemo } from "react";
import { useGetCoworks } from "../../hooks/useCowork";
import CoworkCard from "./CoworkCard";
import ICowork from "../../interfaces/Cowork/cowork";
type Props = {
  listClass?: string;
  cityLimit?: number;
  coworkLimit?: number;
};
export default function CoworkList({
  listClass,
  cityLimit,
  coworkLimit,
}: Props) {
  const { data: coworks, isFetching, isError } = useGetCoworks();

  const visibleCities = useMemo(() => {
    const groups = new Map<
      number,
      { id: number; name: string; coworks: ICowork[] }
    >();

    for (const cowork of coworks ?? []) {
      const cityId = cowork.coworkCity?.id;
      if (cityId === undefined) continue;

      const group = groups.get(cityId) ?? {
        id: cityId,
        name: cowork.coworkCity?.name ?? "",
        coworks: [],
      };
      group.coworks.push(cowork);
      groups.set(cityId, group);
    }

    return [...groups.values()].slice(0, cityLimit).map((group) => ({
      ...group,
      coworks: group.coworks.slice(0, coworkLimit),
    }));
  }, [coworks, cityLimit, coworkLimit]);

  if (isFetching) {
    return <div>Loading...</div>;
  }
  if (isError) {
    return <div>Error in fetching coworks</div>;
  }

  return (
    <div className={`relative flex gap-x-16 ${listClass}`}>
      {visibleCities.map((city) => (
        <div key={city.id} className="flex flex-col gap-y-4">
          <p className="text-xl font-bold text-clr-secondary-100 underline">
            {city.name}
          </p>
          <div>
            {city.coworks.map((c) => (
              <div key={c.id} className="group">
                <p className="text-clr-dark-50">{c.name}</p>
                <div className="absolute z-10 hidden group-hover:block">
                  <CoworkCard cowork={c} />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
