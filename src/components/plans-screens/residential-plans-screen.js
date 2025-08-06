import PlanCard from "./plan-card";
import FeatureRow from "./feature-row";
import plansData from "../../data/residential-plans.json";
import contact from "../../data/contact.json";

const ResidentialPlansScreen = () => {
  const { plans, featuresList } = plansData;

  return (
    <section className="pt-32 pb-16 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Residential Internet Plans
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the perfect internet plan for your home. All plans include
            unlimited data, professional installation, and our reliable network
            coverage.
          </p>
        </div>

        {/* Plan Cards Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>

        {/* Features Comparison Section */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">
            Compare Plan Features
          </h2>

          {/* Plan Headers */}
          <div className="grid grid-cols-4 gap-6 mb-8 pb-4 border-b-2 border-gray-300">
            <div className="col-span-1">
              <h3 className="text-lg font-bold text-gray-900">Features</h3>
            </div>
            {plans.map((plan) => (
              <div key={plan.id} className="col-span-1 text-center">
                <h3 className="text-lg font-bold text-primary">{plan.name}</h3>
                <p className="text-accent font-semibold">{plan.speed}</p>
                <p className="text-gray-600 hidden lg:inline">
                  ₦{plan.monthlyPrice}/month
                </p>
              </div>
            ))}
          </div>

          {/* Feature Rows */}
          <div className="space-y-0">
            {featuresList.map((feature) => (
              <FeatureRow key={feature.key} feature={feature} plans={plans} />
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-primary mb-4">
              Need Help Choosing?
            </h3>
            <p className="text-gray-600 mb-6">
              Our experts are here to help you find the perfect plan for your
              needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                className="bg-accent text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
                href={`tel:${contact.phoneNumber}`}
              >
                Call {contact.phoneNumber}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResidentialPlansScreen;
