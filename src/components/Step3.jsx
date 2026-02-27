function Step3({ data, back, submit }) {
  return (
    <div className="review">
      <p><strong>Name:</strong> {data.firstName} {data.lastName}</p>
      <p><strong>DOB:</strong> {data.dob}</p>
      <p><strong>Email:</strong> {data.email}</p>

      <div className="btn-row">
        <button onClick={back}>Back</button>
        <button onClick={submit}>Submit</button>
      </div>
    </div>
  );
}

export default Step3;