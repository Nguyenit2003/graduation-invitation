import { useState } from "react";
import Hero from "./components/Hero";
import Timeline from "./components/Timeline";
import InvitationCard from "./components/InvitationCard";

function App() {
  const [guestName, setGuestName] = useState("");
  const [step, setStep] = useState(1);

  return (
    <>
      {step === 1 && (
        <Hero setGuestName={setGuestName} onStart={() => setStep(2)} />
      )}

      {step === 2 && <Timeline onFinish={() => setStep(3)} />}

      {step === 3 && <InvitationCard guestName={guestName} />}
    </>
  );
}

export default App;
