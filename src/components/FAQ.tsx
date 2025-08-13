import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How long does delivery take?",
    answer: "Delivery is instant! Once your payment is confirmed, you'll receive your Tibia Coins within 5 minutes. Most deliveries happen within 1-2 minutes of payment confirmation."
  },
  {
    question: "Is it safe to buy coins from you?",
    answer: "Absolutely! We use only official Tibia methods for coin transfers. All transactions are processed through legitimate channels, ensuring your account remains safe and secure."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept credit cards (Visa, Mastercard, American Express), PIX (for Brazilian customers), and various other payment methods depending on your region. All payments are processed securely."
  },
  {
    question: "Can I get a refund if something goes wrong?",
    answer: "Yes, we offer a 100% money-back guarantee. If for any reason we cannot deliver your coins or you experience any issues, we'll provide a full refund within 24 hours."
  },
  {
    question: "Do you offer customer support?",
    answer: "We provide 24/7 customer support through live chat, email, and Discord. Our team is always ready to help you with any questions or concerns you might have."
  },
  {
    question: "Are there any hidden fees?",
    answer: "No hidden fees! The price you see is the price you pay. We're transparent about all costs, and there are no additional charges or surprise fees."
  },
  {
    question: "Can I buy coins for multiple characters?",
    answer: "Yes! You can purchase coins for multiple characters on the same account or different accounts. Just specify the character name during checkout."
  },
  {
    question: "What if I enter the wrong character name?",
    answer: "Don't worry! Contact our support team immediately and we'll help transfer the coins to the correct character. We can usually resolve this within a few hours."
  }
];

const FAQ = () => {
  return (
    <section className="py-24 px-4 bg-card/30">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-yellow-400 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-muted-foreground">
            Got questions? We've got answers. Find everything you need to know about our service.
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="border border-border rounded-lg px-6 bg-card hover:border-primary/50 transition-all duration-300"
            >
              <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pt-2">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Still have questions? Our support team is here to help!
          </p>
          <div className="space-x-4">
            <a 
              href="#" 
              className="inline-flex items-center text-primary hover:text-primary/80 font-medium"
            >
              Contact Support →
            </a>
            <a 
              href="#" 
              className="inline-flex items-center text-primary hover:text-primary/80 font-medium"
            >
              Live Chat →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;