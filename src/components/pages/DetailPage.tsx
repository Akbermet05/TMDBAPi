import { useParams } from "react-router-dom";
import { useGetDetails } from "../../api/details";
import { usePerson } from "../../api/person";
import Similar from "./home/sections/Similar";

const DetailPage = ({ media }: { media: "movie" | "tv" }) => {
  // const navigate = useNavigate();
  const { id } = useParams();
  const { data, isLoading, error } = useGetDetails(media, id!);
  // const { data: datalist } = usePerson();
  // console.log(datalist);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  return (
    <div>
      <div
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original${data.backdrop_path})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "40px",
          color: "#fff",
          height: "100vh",
        }}
      >
        <div style={{ display: "flex", gap: "30px" }}>
          <img
            src={`https://image.tmdb.org/t/p/w342${data.poster_path}`}
            alt={data || data.name}
            style={{ borderRadius: "10px" }}
          />
          <div
            style={{ display: "flex", flexDirection: "column", gap: "15px" }}
          >
            <h1 style={{ fontSize: "55px" }}>{data.title || data.name}</h1>
            <p style={{ fontSize: "18px", width: "520px" }}>{data.overview}</p>
            <p>
              <b>Rating:</b> {data.vote_average.toFixed(1)}
            </p>
            <p>
              <b>Genres:</b> {data?.genres?.map((g: any) => g.name).join(", ")}
            </p>
            <p>
              <b>Release:</b> {data.release_date || data.first_air_date}
            </p>
          </div>
        </div>
      </div>

      <h2 style={{ marginTop: "40px", paddingLeft: "30px", fontSize: "40px" }}>
        Cast
      </h2>
      <div
        className="container"
        style={{
          display: "flex",
          gap: "110px",
          overflow: "scroll",
          paddingInline: "20px",
        }}
      >
        {data.credits?.cast?.slice(0, 10).map((actor: any) => (
          <div key={actor.id} style={{ width: "150px" }}>
            <img
              // onClick={() => navigate(`/person/${data.id}`)}
              src={
                actor.profile_path
                  ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
                  : "https://via.placeholder.com/150x225?text=No+Image"
              }
              alt={actor.name}
              style={{
                width: "230px",
                height: "310px",
                borderRadius: "10px",
                objectFit: "cover",
                overflow: "hidden",
              }}
            />
            <p>{actor.name}</p>
            <small>{actor.character}</small>
          </div>
        ))}
      </div>
      {data.videos?.results.length > 0 && (
        <div className="container" style={{ marginTop: "40px" }}>
          <h2>Trailer</h2>
          <iframe
            width="560"
            height="315"
            src={`https://www.youtube.com/embed/${
              data.videos.results.find((v: any) => v.type === "Trailer").key
            }`}
            title="Trailer"
            allowFullScreen
          />
        </div>
      )}
      <Similar />
    </div>
  );
};

export default DetailPage;
