import ICowork from "../../interfaces/Cowork/cowork";
import Card from "../common/Card";
import homeImage from "../../assets/images/home-img.jpg";
import { assetUrl } from "../../api/api";

type CardProps<T extends ICowork> = {
  cowork: T;
  cardClass?: string;
};

export default function CoworkCard<T extends ICowork>({
  cowork,
  cardClass,
}: CardProps<T>) {
  return (
    <Card className={`${cardClass}`}>
      <div className="border border-clr-dark-100">
        <div className="bg-clr-light-50 p-2">
          <img
            src={
              cowork.thumbnailUrl ? assetUrl(cowork.thumbnailUrl) : homeImage
            }
            alt={cowork.name}
          />
        </div>
      </div>
      <div className="absolute top-2/3 p-4 border border-clr-dark-100 bg-clr-light-50">
        <h2 className="text-3xl font-bold text-clr-secondary-100 underline">
          {cowork.name}
        </h2>
        <div className="my-2">
          <p className="text-sm text-clr-secondary">{cowork.address}</p>
        </div>
        <div className="flex flex-wrap">
          {cowork.coworkTags?.map((tag) => (
            <div className="pr-1 py-1 text-xs text-clr-secondary-50">{`#${tag.name}`}</div>
          ))}
        </div>
      </div>
    </Card>
  );
}
