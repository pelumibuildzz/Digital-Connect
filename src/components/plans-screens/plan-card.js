const PlanCard = ({ plan }) => {
  return (
    <div
      className={`relative bg-white rounded-xl p-6 shadow-lg border-2 transition-all duration-300 hover:shadow-xl ${
        plan.popular ? "border-accent scale-105" : "border-gray-200"
      }`}
    >
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <span className="bg-accent text-[12px] text-white px-4 py-1 rounded-full text-sm font-medium">
            Most Popular
          </span>
        </div>
      )}

      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
        <p className="text-gray-600 mb-4">{plan.description}</p>

        <div className="mb-4">
          <div className="text-4xl font-bold text-primary mb-1">
            ₦{plan.monthlyPrice}
            <span className="text-lg font-normal text-gray-500">/month</span>
          </div>
          <div className="text-sm text-gray-500">
            + ₦{plan.setupFee} setup fee
          </div>
        </div>

        <div className="text-lg font-semibold text-accent mb-6">
          {plan.speed} Download Speed
        </div>
      </div>

      <button
        className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
          plan.popular
            ? "bg-accent text-white hover:bg-orange-600"
            : "bg-gray-100 text-gray-900 hover:bg-gray-200 border border-gray-300"
        }`}
      >
        Choose Plan
      </button>
    </div>
  );
};

export default PlanCard;
