import { Check, X } from "lucide-react";

const FeatureRow = ({ feature, plans }) => {
  const renderFeatureValue = (planFeatures, featureKey) => {
    const value = planFeatures[featureKey];

    if (typeof value === "boolean") {
      return value ? (
        <Check className="w-5 h-5 text-green-600 mx-auto" />
      ) : (
        <X className="w-5 h-5 text-red-500 mx-auto" />
      );
    }

    return (
      <span className="text-gray-900 font-medium text-center block">
        {value}
      </span>
    );
  };

  return (
    <div className="grid grid-cols-4 gap-6 py-4 border-b border-gray-200 last:border-b-0 overflow-auto">
      <div className="col-span-1">
        <h4 className="font-medium text-gray-900">{feature.name}</h4>
        <p className="text-sm text-gray-500 mt-1">{feature.description}</p>
      </div>
      {plans.map((plan) => (
        <div
          key={plan.id}
          className="col-span-1 flex items-center justify-center"
        >
          {renderFeatureValue(plan.features, feature.key)}
        </div>
      ))}
    </div>
  );
};

export default FeatureRow;
