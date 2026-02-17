import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Is this mastermind live or recorded?",
    answer: "This is a 100% LIVE session. You will be able to interact, ask questions, and get real-time feedback. There will be no replay sent to non-attendees to ensure commitment."
  },
  {
    question: "Who is this for?",
    answer: "This is specifically designed for busy professionals aged 25-40 who have struggled with sustainable weight loss. If you're looking for a quick fix or magic pill, this is not for you."
  },
  {
    question: "What if I cannot attend live?",
    answer: "We highly recommend clearing your schedule as this information is transformative. However, if you absolutely cannot make it, register anyway to get notified of future dates."
  },
  {
    question: "Is this really free?",
    answer: "Yes, the mastermind is completely free. My goal is to add immense value first. There will be an opportunity to work with me further for those who want personalized coaching, but there is no obligation."
  },
  {
    question: "How do I join after registering?",
    answer: "Once you register, you will receive an email with the Zoom link and a calendar invite. We will also send a reminder on WhatsApp 15 minutes before we start."
  }
];

export function FAQ() {
  return (
    <section className="py-20 px-6 md:px-12 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
          Frequently Asked Questions
        </h2>
        
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="bg-white px-6 rounded-lg border border-gray-200 shadow-sm">
              <AccordionTrigger className="text-left text-lg font-medium text-gray-900 py-6 hover:no-underline hover:text-primary transition-colors">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed pb-6 text-base">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}