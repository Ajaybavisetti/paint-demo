function Reviews() {
  const reviews = [
    { name: "Ravi", text: "Amazing painting service!" },
    { name: "Suresh", text: "Very professional work 👍" }
  ];

  return (
    <div id="reviews" className="section">
      <h2>Customer Reviews</h2>

      {reviews.map((r, i) => (
        <div key={i} className="card">
          <h4>{r.name}</h4>
          <p>{r.text}</p>
        </div>
      ))}
    </div>
  );
}

export default Reviews;