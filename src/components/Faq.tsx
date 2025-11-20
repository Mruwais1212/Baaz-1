import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight } from "lucide-react";

const faqs = [
  {
    question: "How do I know if Baaz is right for my startup?",
    answer: "Baaz is designed for startups at all stages. Our AI tools for funding, mentorship, and market analysis provide value whether you're at the idea stage or scaling up.",
  },
  {
    question: "How does the consultant matching work?",
    answer: "Our AI algorithm analyzes your project needs, industry, and goals to match you with a pre-vetted consultant from our network who has the most relevant skills and experience.",
  },
  {
    question: "What kind of feedback can I expect for my pitch deck?",
    answer: "You'll receive a comprehensive report covering slide structure, narrative flow, market positioning, financial projections, and design, with actionable suggestions for improvement.",
  },
];

const Faq = () => {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-work text-brand-blue mb-4 leading-tight">
              Get Quick Answers to Your Concerns
            </h2>
            <p className="text-gray-600 mb-8">
              Gorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus
            </p>
            <a href="#" className="text-brand-blue font-semibold flex items-center">
              Still have any questions? Contact Us <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem value={`item-${index + 1}`} key={index}>
                <AccordionTrigger className="text-lg font-semibold text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-gray-600">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default Faq;