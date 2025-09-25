import React, { useState } from 'react';

interface StepperProps {
  children: React.ReactNode;
  steps: { label: string; content: React.ReactNode }[];
}

const Stepper: React.FC<StepperProps> = ({ children, steps }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    setCurrentStep((prevStep) => prevStep + 1);
  };

  const handlePrev = () => {
    setCurrentStep((prevStep) => prevStep - 1);
  };

  const handleStepClick = (stepIndex: number) => {
    setCurrentStep(stepIndex);
  };

  return (
    <div className="stepper">
      <div className="stepper-header">
        {steps.map((step, index) => (
          <div
            key={index}
            className={`stepper-step ${currentStep === index ? 'active' : ''}`}
            onClick={() => handleStepClick(index)}
          >
            {step.label}
          </div>
        ))}
      </div>
      <div className="stepper-content">
        {steps[currentStep].content}
      </div>
      <div className="stepper-actions">
        {currentStep > 0 && (
          <button className="stepper-prev" onClick={handlePrev}>
            Previous
          </button>
        )}
        {currentStep < steps.length - 1 && (
          <button className="stepper-next" onClick={handleNext}>
            Next
          </button>
        )}
      </div>
    </div>
  );
};

export default Stepper;