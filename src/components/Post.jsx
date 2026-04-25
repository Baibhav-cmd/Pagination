import { useEffect, useState } from "react";
import Card from "./Card";
import Pagination from "./Pagination";

const Post = () => {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Cleanup flag to prevent state update on unmounted component
    let isCancelled = false;

    const apiFetch = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await fetch(
          `https://picsum.photos/v2/list?page=${page}&limit=10`
        );
        if (!result.ok) throw new Error("Failed to fetch");
        const res = await result.json();

        if (!isCancelled) setData(res);
      } catch (err) {
        if (!isCancelled) setError(err.message);
      } finally {
        if (!isCancelled) setLoading(false);
      }
    };

    apiFetch();

    // Cleanup on unmount or page change
    return () => {
      isCancelled = true;
    };
  }, [page]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <>
      <Card data={data} />
      <Pagination setPage={setPage} page={page} />
    </>
  );
};

export default Post;
