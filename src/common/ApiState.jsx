import ApiError from "./ApiError";

const ApiState = ({ error, onRetry, children }) => {
  if (error) {
    return <ApiError message={error} onRetry={onRetry} />;
  }

  return children;
};

export default ApiState;
