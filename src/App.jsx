import { useState } from "react";
import Step1 from "./components/Step1";
import Step2 from "./components/Step2";
import Step3 from "./components/Step3";
import ProgressBar from "./components/ProgressBar";
import Success from "./components/Success";

function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});
  const [submitted, setSubmitted] = useState(false);

  if (submitted) return <Success />;

  return (
    <div className="container">
      <h1>Registration Wizard</h1>
      <ProgressBar step={step} />

      {step === 1 && (
        <Step1
          next={(data) => {
            setFormData({ ...formData, ...data });
            setStep(2);
          }}
          defaultValues={formData}
        />
      )}

      {step === 2 && (
        <Step2
          next={(data) => {
            setFormData({ ...formData, ...data });
            setStep(3);
          }}
          back={() => setStep(1)}
          defaultValues={formData}
        />
      )}

      {step === 3 && (
        <Step3
          data={formData}
          back={() => setStep(2)}
          submit={() => {
            console.log(formData);
            setSubmitted(true);
          }}
        />
      )}
    </div>
  );
}

export default App;