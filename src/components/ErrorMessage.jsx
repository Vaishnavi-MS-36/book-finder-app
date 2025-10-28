const ErrorMessage = ({ message }) => {
  return (
    <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg max-w-2xl mx-auto">
      <p className="font-medium">⚠️ {message}</p>
    </div>
  );
};

export default ErrorMessage;