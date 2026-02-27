function ProgressBar({ step }) {
  return (
    <div className="progress">
      <div className="progress-inner" style={{ width: `${(step / 3) * 100}%` }} />
      <p>Step {step} of 3</p>
    </div>
  );
}

export default ProgressBar;