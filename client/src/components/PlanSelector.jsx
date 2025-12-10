import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle, Star, Zap, Shield, Globe, 
  Users, Database, Clock, Award, Headphones,
  CreditCard, TrendingUp, BadgeCheck, Sparkles,
  ArrowRight, Crown, Gift, Target, Lock
} from 'lucide-react';
import toast from 'react-hot-toast';

const PlanSelector = () => {
  const [selectedPlan, setSelectedPlan] = useState('pro');
  const [billingCycle, setBillingCycle] = useState('yearly'); // 'monthly' or 'yearly'

  const plans = [
    {
      id: 'free',
      name: 'Starter',
      tagline: 'Perfect for beginners',
      monthlyPrice: 0,
      yearlyPrice: 0,
      color: 'from-gray-400 to-gray-600',
      bgColor: 'from-gray-50 to-gray-100',
      features: [
        { text: '2 GB Storage', included: true },
        { text: '3 Albums', included: true },
        { text: 'Basic Templates', included: true },
        { text: 'Community Support', included: true },
        { text: 'Watermark on Export', included: true },
        { text: 'Priority Support', included: false },
        { text: 'AI Features', included: false },
        { text: 'Custom Templates', included: false },
      ],
      cta: 'Get Started Free',
      popular: false,
      badge: 'Free Forever'
    },
    {
      id: 'pro',
      name: 'Professional',
      tagline: 'Most popular choice',
      monthlyPrice: 29,
      yearlyPrice: 299, // 2 months free
      color: 'from-[#FF4D00] to-orange-600',
      bgColor: 'from-[#FF4D00]/5 to-orange-600/5',
      features: [
        { text: '10 GB Storage', included: true },
        { text: 'Unlimited Albums', included: true },
        { text: 'Premium Templates', included: true },
        { text: 'Priority Support', included: true },
        { text: 'No Watermark', included: true },
        { text: 'AI-Powered Designs', included: true },
        { text: 'Custom Templates', included: true },
        { text: 'Team Collaboration', included: true },
      ],
      cta: 'Upgrade to Pro',
      popular: true,
      badge: 'Best Value',
      savings: 'Save 15%'
    },
    {
      id: 'business',
      name: 'Business',
      tagline: 'For agencies & teams',
      monthlyPrice: 99,
      yearlyPrice: 999, // 2 months free
      color: 'from-purple-500 to-pink-500',
      bgColor: 'from-purple-500/5 to-pink-500/5',
      features: [
        { text: '50 GB Storage', included: true },
        { text: 'Unlimited Albums', included: true },
        { text: 'All Templates', included: true },
        { text: '24/7 Priority Support', included: true },
        { text: 'Advanced AI Features', included: true },
        { text: 'Custom Branding', included: true },
        { text: 'Team Management', included: true },
        { text: 'White Label', included: true },
      ],
      cta: 'Contact Sales',
      popular: false,
      badge: 'Enterprise Ready'
    }
  ];

  const features = [
    { icon: <Database />, label: 'Storage', free: '2 GB', pro: '10 GB', business: '50 GB+' },
    { icon: <Globe />, label: 'Albums', free: '3', pro: 'Unlimited', business: 'Unlimited' },
    { icon: <Award />, label: 'Templates', free: 'Basic', pro: 'Premium', business: 'All + Custom' },
    { icon: <Users />, label: 'Team Members', free: '1', pro: '5', business: 'Unlimited' },
    { icon: <Headphones />, label: 'Support', free: 'Community', pro: 'Priority', business: '24/7 VIP' },
    { icon: <Shield />, label: 'Security', free: 'Basic', pro: 'Advanced', business: 'Enterprise' },
  ];

  const handlePlanSelect = (planId) => {
    setSelectedPlan(planId);
    const plan = plans.find(p => p.id === planId);
    toast.success(`🎉 ${plan.name} plan selected!`);
  };

  const currentPlan = plans.find(p => p.id === selectedPlan);
  const price = billingCycle === 'yearly' ? currentPlan.yearlyPrice : currentPlan.monthlyPrice;
  const yearlySavings = currentPlan.monthlyPrice * 12 - currentPlan.yearlyPrice;

  return (
    <div className="overflow-hidden bg-gradient-to-b from-gray-50 to-white">
      {/* Animated Background */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-[#FF4D00]/10 to-orange-400/10 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-purple-400/10 to-pink-400/10 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float-slow" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#FF4D00]/10 to-orange-500/10 border border-[#FF4D00]/20 px-4 py-2 rounded-full mb-4"
          >
            <Crown className="w-4 h-4 text-[#FF4D00]" />
            <span className="text-sm font-medium text-[#FF4D00]">CHOOSE YOUR PLAN</span>
          </motion.div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-gray-800">
            Choose The <span className="bg-gradient-to-r from-[#FF4D00] to-orange-600 bg-clip-text text-transparent">Perfect Plan</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Start free, upgrade as you grow. All plans include our core features with no hidden fees.
          </p>
        </motion.div>

        {/* Billing Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center justify-center mb-8"
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-1 border border-gray-200 shadow-soft inline-flex">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-3 rounded-xl font-medium transition-all cursor-pointer ${billingCycle === 'monthly' ? 'bg-gradient-to-r from-[#FF4D00] to-orange-600 text-white shadow-lg' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-3 rounded-xl font-medium transition-all cursor-pointer ${billingCycle === 'yearly' ? 'bg-gradient-to-r from-[#FF4D00] to-orange-600 text-white shadow-lg' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Yearly Billing
              <span className="ml-2 px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                Save 15%
              </span>
            </button>
          </div>
        </motion.div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              onClick={() => handlePlanSelect(plan.id)}
              className={`
                relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-300
                ${selectedPlan === plan.id 
                  ? 'border-2 border-[#FF4D00] shadow-2xl shadow-[#FF4D00]/20' 
                  : 'border border-gray-200 hover:border-[#FF4D00]/50 hover:shadow-xl'
                }
                bg-white/90 backdrop-blur-sm
              `}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="relative top-0  left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className=" absolute ml-20 bg-gradient-to-r from-[#FF4D00] to-orange-600 text-white px-6 py-2 rounded-full shadow-lg">
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="font-bold">MOST POPULAR</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Plan Badge */}
              {plan.badge && (
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${plan.id === 'pro' ? 'bg-gradient-to-r from-[#FF4D00]/20 to-orange-600/20 text-[#FF4D00]' : 'bg-gray-100 text-gray-700'}`}>
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Plan Header */}
              <div className={`p-8 bg-gradient-to-br  ${plan.bgColor}`}>
                <div className="flex items-center justify-between mb-4 ">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mt-4">{plan.name}</h3>
                    <p className="text-gray-800">{plan.tagline}</p>
                  </div>
                  {plan.id !== 'free' && (
                    <div className="text-right">
                      <div className="text-3xl font-bold text-gray-500">
                        ₹{billingCycle === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice}
                        <span className="text-lg text-gray-500">/{billingCycle === 'yearly' ? 'year' : 'mo'}</span>
                      </div>
                      {billingCycle === 'yearly' && plan.savings && (
                        <div className="text-sm text-green-600 font-medium">{plan.savings}</div>
                      )}
                    </div>
                  )}
                </div>

                {/* Free Plan Special */}
                {plan.id === 'free' && (
                  <div className="text-center py-4">
                    <div className="text-5xl font-bold text-gray-900">₹0</div>
                    <div className="text-gray-600">Free forever</div>
                  </div>
                )}
              </div>

              {/* Features List */}
              <div className="p-8">
                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center">
                      {feature.included ? (
                        <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      ) : (
                        <div className="w-5 h-5 border-2 border-gray-300 rounded-full mr-3 flex-shrink-0" />
                      )}
                      <span className={feature.included ? 'text-gray-900' : 'text-gray-400'}>{feature.text}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`
                    w-full py-4 rounded-xl font-bold text-lg transition-all
                    ${selectedPlan === plan.id 
                      ? `bg-gradient-to-r ${plan.color} text-white shadow-lg hover:shadow-xl` 
                      : 'border-2 border-gray-300 text-gray-700 hover:border-[#FF4D00] hover:text-[#FF4D00]'
                    }
                  `}
                >
                  {plan.cta}
                  {selectedPlan === plan.id && <ArrowRight className="inline-block ml-2 w-5 h-5" />}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Features Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-soft border border-white/20 p-8 mb-12 m"
        >
          <h2 className="text-2xl font-bold text-center mb-8 text-gray-800">Compare All Features</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Features</th>
                  <th className="text-center py-4 px-6 font-semibold text-gray-900">Starter</th>
                  <th className="text-center py-4 px-6 font-semibold text-gray-900">Professional</th>
                  <th className="text-center py-4 px-6 font-semibold text-gray-900">Business</th>
                </tr>
              </thead>
              <tbody>
                {features.map((feature, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50/50">
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-gray-100 rounded-lg">
                          <div className="text-gray-600">{feature.icon}</div>
                        </div>
                        <span className="font-medium text-gray-800">{feature.label}</span>
                      </div>
                    </td>
                    <td className="text-center py-4 px-6">
                      <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-800">{feature.free}</span>
                    </td>
                    <td className="text-center py-4 px-6">
                      <span className="px-3 py-1 bg-gradient-to-r from-[#FF4D00]/10 to-orange-600/10 text-[#FF4D00] rounded-full text-sm font-medium">{feature.pro}</span>
                    </td>
                    <td className="text-center py-4 px-6">
                      <span className="px-3 py-1 bg-gradient-to-r from-purple-500/10 to-pink-500/10 text-purple-600 rounded-full text-sm font-medium">{feature.business}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Current Plan Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-r from-[#FF4D00] to-orange-600 text-white rounded-3xl p-8 mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <BadgeCheck className="w-6 h-6" />
                <h3 className="text-2xl font-bold">Selected: {currentPlan.name} Plan</h3>
              </div>
              <p className="opacity-90">
                {billingCycle === 'yearly' 
                  ? `Billed annually at ₹${currentPlan.yearlyPrice}/year` 
                  : `Billed monthly at ₹${currentPlan.monthlyPrice}/month`
                }
                {billingCycle === 'yearly' && yearlySavings > 0 && (
                  <span className="ml-2 px-2 py-1 bg-white/20 rounded-full text-sm">
                    Save ₹{yearlySavings}/year
                  </span>
                )}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="px-8 py-3 bg-white text-[#FF4D00] rounded-xl font-bold hover:bg-opacity-90 transition-all flex items-center justify-center space-x-2">
                <CreditCard className="w-5 h-5" />
                <span>Proceed to Payment</span>
              </button>
              <button className="px-8 py-3 bg-white/20 text-white rounded-xl font-bold hover:bg-white/30 transition-all">
                Contact Sales
              </button>
            </div>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold mb-6  text-gray-800">Frequently Asked Questions</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                q: 'Can I switch plans later?',
                a: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.'
              },
              {
                q: 'Is there a free trial?',
                a: 'All paid plans come with a 14-day free trial. No credit card required for the Starter plan.'
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept all major credit cards, PayPal, and bank transfers for annual plans.'
              },
              {
                q: 'Can I cancel anytime?',
                a: 'Absolutely. Cancel your subscription anytime, no questions asked.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-100 hover:border-[#FF4D00]/30 transition-all">
                <h4 className="font-bold text-gray-900 mb-2">{faq.q}</h4>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-8 text-gray-500"
        >
          <div className="flex items-center space-x-2">
            <Lock className="w-5 h-5 text-green-500" />
            <span>Secure Payment</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="w-5 h-5 text-blue-500" />
            <span>30-Day Money Back</span>
          </div>
          <div className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-purple-500" />
            <span>GDPR Compliant</span>
          </div>
          <div className="flex items-center space-x-2">
            <Headphones className="w-5 h-5 text-orange-500" />
            <span>24/7 Support</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PlanSelector;