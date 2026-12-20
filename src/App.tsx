import { useEffect, useState } from "react";
import "./App.css";
import { DollarSign, PlusIcon, XIcon } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "./components/ui/input-group";
import { Input } from "./components/ui/input";
import { Button } from "./components/ui/button";
import PersonCard from "./PersonCard";

export interface Person {
  name: string;
  cut: number;
}

function App() {
  const [moneyInput, setMoneyInput] = useState(() => {
    const saved = localStorage.getItem("money");
    return saved !== null ? String(JSON.parse(saved)) : "0";
  });
  const money = Number(moneyInput) || 0;

  const [people, setPeople] = useState<Person[]>(() => {
    const saved = localStorage.getItem("people");
    return saved !== null ? JSON.parse(saved) : [];
  });

  const [name, setName] = useState("");

  useEffect(() => {
    localStorage.setItem("money", JSON.stringify(money));
  }, [money]);

  useEffect(() => {
    localStorage.setItem("people", JSON.stringify(people));
  }, [people]);

  const percentRemaining = Math.max(
    0,
    100 - people.reduce((total, person) => total + person.cut, 0),
  );

  useEffect(() => {
    console.log(percentRemaining);
  }, [percentRemaining]);

  const addPerson = () => {
    const trimmedName = name.trim();

    if (trimmedName.length === 0) return;

    setPeople((prev) => [...prev, { name: trimmedName, cut: 0 }]);

    setName("");
  };

  const updatePercent = (name: string, amount: number) => {
    setPeople((prev) =>
      prev.map((person) =>
        person.name === name ? { ...person, cut: amount } : person,
      ),
    );
  };

  const removePerson = (name: string) => {
    setPeople((prev) => prev.filter((person) => person.name !== name));
  };

  return (
    <main className="bg-secondary text-primary w-full h-screen dark">
      <div className="w-full p-5">
        <h1 className="font-bold text-4xl text-center">CUT CALCULATOR</h1>
      </div>

      <div className="w-480 mx-auto min-h-200 p-5 flex flex-col gap-5">
        <div className="flex items-center justify-center">
          <InputGroup className="w-120 font-bold px-3">
            <InputGroupAddon>
              <DollarSign />
            </InputGroupAddon>

            <InputGroupInput
              type="text"
              inputMode="decimal"
              value={moneyInput}
              onChange={(e) => {
                if (/^\d*\.?\d*$/.test(e.target.value)) {
                  setMoneyInput(e.target.value);
                }
              }}
            />

            <InputGroupButton onClick={() => setMoneyInput("0")}>
              <XIcon />
            </InputGroupButton>
          </InputGroup>
        </div>

        <div className="flex items-center justify-center w-100 mx-auto">
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addPerson();
            }}
            placeholder="Enter name for cut"
          />

          <Button onClick={addPerson} variant="ghost">
            <PlusIcon />
          </Button>
        </div>

        <div className="flex flex-col items-center justify-center gap-3">
          {people.map((person, index) => (
            <PersonCard
              person={person}
              key={index}
              updatePercent={updatePercent}
              percentRemaining={percentRemaining}
              money={money}
              removePerson={removePerson}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

export default App;
