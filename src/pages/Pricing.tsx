import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Zap, Crown, Users } from 'lucide-react';
import Header from '@/components/layout/Header';

export default function Pricing() {
  const plans = [
    {
      name: 'Free Trial',
      price: '₹0',
      period: '7 days',
      description: 'Perfect for exploring SkillCircuit',
      badge: 'Try Free',
      badgeColor: 'secondary',
      icon: Users,
      features: [
        'Access to basic learning tracks',
        '2 AI mock interviews',
        'Basic progress tracking',
        'Community access',
        'Resume builder (basic templates)'
      ],
      limitations: [
        'Limited to 1 device',
        'No advanced analytics',
        'Standard support'
      ]
    },
    {
      name: 'Premium',
      price: '₹500',
      period: 'per month',
      description: 'Complete platform access with all features',
      badge: 'Most Popular',
      badgeColor: 'default',
      icon: Crown,
      popular: true,
      features: [
        'Unlimited access to all skill tracks',
        'Unlimited AI mock interviews (web & phone)',
        'Advanced progress analytics',
        'Multi-platform sync (GitHub, LeetCode, etc.)',
        'Premium resume templates & ATS optimization',
        'Automated job applications',
        'Priority community support',
        'Target company preparation',
        'Advanced learning roadmaps',
        'Performance insights & recommendations'
      ],
      limitations: [
        'Up to 3 devices per account'
      ]
    },
    {
      name: 'Team',
      price: 'Custom',
      period: 'per team',
      description: 'For organizations and teams',
      badge: 'Enterprise',
      badgeColor: 'outline',
      icon: Zap,
      features: [
        'Everything in Premium',
        'Team analytics dashboard',
        'Custom learning tracks',
        'Bulk user management',
        'Advanced reporting',
        'Dedicated support',
        'Custom integrations',
        'White-label options'
      ],
      limitations: []
    }
  ];

  const faqs = [
    {
      question: 'Can I switch between plans?',
      answer: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.'
    },
    {
      question: 'What happens after my free trial?',
      answer: 'After 7 days, you can choose to upgrade to Premium or continue with limited free access.'
    },
    {
      question: 'Do you offer refunds?',
      answer: 'We offer a 30-day money-back guarantee for all paid plans. No questions asked.'
    },
    {
      question: 'How many devices can I use?',
      answer: 'Free trial allows 1 device, Premium allows up to 3 devices, and Team plans have no device limits.'
    },
    {
      question: 'Is there a student discount?',
      answer: 'Yes! Students get 50% off Premium plans with valid student ID verification.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-16 space-y-16">
        {/* Hero Section */}
        <section className="text-center space-y-6">
          <div className="space-y-4">
            <h1 className="text-4xl lg:text-6xl font-bold">
              Choose Your
              <span className="bg-gradient-cyber bg-clip-text text-transparent"> Learning Path</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Start with our free trial, then unlock your full potential with Premium features. 
              No commitments, cancel anytime.
            </p>
          </div>

          <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-400" />
              <span>7-day free trial</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-400" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-400" />
              <span>30-day money back guarantee</span>
            </div>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative cyber-border ${plan.popular ? 'ring-2 ring-primary shadow-glow' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-gradient-cyber text-white px-4 py-1">
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center space-y-4">
                <div className="mx-auto p-3 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 w-fit">
                  <plan.icon className="h-8 w-8 text-primary" />
                </div>
                
                <div>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <CardDescription className="mt-2">{plan.description}</CardDescription>
                </div>

                <div className="space-y-2">
                  <div className="text-4xl font-bold">
                    {plan.price}
                    {plan.price !== 'Custom' && (
                      <span className="text-lg font-normal text-muted-foreground">
                        /{plan.period}
                      </span>
                    )}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
                    What's Included
                  </h4>
                  <ul className="space-y-2">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <CheckCircle className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {plan.limitations.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
                      Limitations
                    </h4>
                    <ul className="space-y-2">
                      {plan.limitations.map((limitation, limitIndex) => (
                        <li key={limitIndex} className="flex items-start space-x-3">
                          <div className="h-4 w-4 mt-0.5 flex-shrink-0 rounded-full bg-muted" />
                          <span className="text-sm text-muted-foreground">{limitation}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-4">
                  {plan.name === 'Team' ? (
                    <Button variant="outline" className="w-full" size="lg">
                      Contact Sales
                    </Button>
                  ) : (
                    <Link to={plan.name === 'Free Trial' ? '/signup' : '/signup?plan=premium'}>
                      <Button 
                        variant={plan.popular ? 'hero' : 'cyber'} 
                        className="w-full" 
                        size="lg"
                      >
                        {plan.name === 'Free Trial' ? 'Start Free Trial' : 'Get Premium'}
                      </Button>
                    </Link>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </section>

        {/* FAQ Section */}
        <section className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-3xl lg:text-4xl font-bold">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground">
              Everything you need to know about SkillCircuit pricing
            </p>
          </div>

          <div className="grid gap-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="glass">
                <CardHeader>
                  <CardTitle className="text-lg">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center space-y-8 py-16">
          <div className="space-y-4">
            <h2 className="text-3xl lg:text-4xl font-bold">
              Ready to Transform Your
              <span className="bg-gradient-cyber bg-clip-text text-transparent"> Career?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join thousands of developers who have accelerated their tech careers with SkillCircuit
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/signup">
              <Button variant="hero" size="xl">
                Start Free Trial
              </Button>
            </Link>
            <Link to="/demo">
              <Button variant="neon" size="xl">
                Watch Demo
              </Button>
            </Link>
          </div>

          <p className="text-sm text-muted-foreground">
            Questions? <Link to="/contact" className="text-primary hover:underline">Contact our team</Link> for personalized guidance.
          </p>
        </section>
      </main>
    </div>
  );
}