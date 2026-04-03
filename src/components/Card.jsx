const Card = ({ title, children, className = '' }) => {
  return (
    <div className={`rounded-3xl bg-white p-6 ${className}`}>
      {title ? (
        <h2 className="mb-4 border-b border-slate-200 pb-4 text-xl font-bold text-slate-900">
          {title}
        </h2>
      ) : null}
      {children}
    </div>
  );
};

export default Card;
