const Pagination = ({ setPage, page }) => {
  const buttons = [
    { id: 1, name: "Prev" },
    { id: 2, name: "1" },
    { id: 3, name: "2" },
    { id: 4, name: "3" },
    { id: 5, name: "Next" },
  ];

  const handleSubmit = (event) => {
    const text = event.target.innerText;

    if (text === "Prev") {
      setPage((prev) => Math.max(prev - 1, 1)); // won't go below 1
    } else if (text === "Next") {
      setPage((prev) => Math.min(prev + 1, 3)); // won't go above 3
    } else {
      setPage(Number(text)); // handles "1", "2", "3"
    }
  };

  return (
    <div className="button">
      {buttons.map((item) => (
        <div key={item.id}>
          <button onClick={handleSubmit}>{item.name}</button>
        </div>
      ))}
    </div>
  );
};

export default Pagination;
