import { Trash } from "lucide-react";
import type { Person } from "./App";
import { Button } from "./components/ui/button";
import { Card } from "./components/ui/card";
import { Slider } from "./components/ui/slider";

interface Props {
  person: Person;
  percentRemaining: number;
  updatePercent: (name: string, amount: number) => void;
  money: number;
  removePerson: (name: string) => void;
}

const PersonCard = ({
  person,
  percentRemaining,
  updatePercent,
  money,
  removePerson,
}: Props) => {
  return (
    <Card className="w-100 px-3">
      <div className="flex flex-col items-center justify-between w-full gap-3">
        <div className="flex items-center justify-center gap-3 w-full relative">
          <h1 className="font-bold text-xl">{person.name}</h1>
          <Button
            variant="destructive"
            className="rounded-sm absolute right-0"
            onClick={() => {
              removePerson(person.name);
            }}
          >
            <Trash />
          </Button>
        </div>

        <div className="flex items-center justify-center gap-3 w-full">
          <h2 className="min-w-8">{person.cut}%</h2>

          <Slider
            value={[person.cut]}
            max={100}
            min={0}
            step={1}
            className="w-60"
            onValueChange={(value) => {
              const maxCut = percentRemaining + person.cut;
              const val = Math.min(value as number, maxCut);

              updatePercent(person.name, val);
            }}
          />

          <h2 className="min-w-15 text-right">
            ${Math.round((person.cut / 100) * money)}
          </h2>
        </div>
      </div>
    </Card>
  );
};

export default PersonCard;
