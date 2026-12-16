import { Link } from "react-router";

const NotFound = () => {
  return (
    <div className="text-center my-20 px-4">
      <h1 className="text-6xl font-bold text-primary">404</h1>
      <p className="mt-4 text-lg">This page could not be found.</p>
      <Link to="/" className="btn btn-primary mt-6">
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
