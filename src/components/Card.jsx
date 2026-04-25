const Card = ({ data }) => {
  return (
    <div
      className="main"
      // ✅ moved here
    >
      {data?.map((item) => (
        <div className="card" key={item.id}>
          <img
            src={item.download_url}
            alt={item.author}
            width="200"
            height="200"
          />
          <h4> {item.author}</h4>
        </div>
      ))}
    </div>
  );
};

export default Card;
