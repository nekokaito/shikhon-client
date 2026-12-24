import Link from "next/link";

const questions = [
  {
    question: "Can I preview a course before enrolling?",
    answer:
      "Yes. Open a course and look for lessons marked Preview in the curriculum. Those lessons are available before you enroll.",
  },
  {
    question: "How do I enroll in a course?",
    answer:
      "Sign in to your student account, choose a course, and select Enroll Now. Follow the SSLCommerz checkout steps. The course appears in My Courses once your payment is confirmed.",
  },
  {
    question: "Can I learn at my own pace?",
    answer:
      "Yes. Open My Courses from your student dashboard to return to your lessons. Mark lessons as complete to track your progress.",
  },
  {
    question: "What if my payment is still pending?",
    answer:
      "Open Payments in your student dashboard and select Check status. If the attempt failed or was cancelled, use the retry option when it becomes available.",
  },
];

export default function FrequentlyAskedQuestions() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto max-w-7xl scroll-mt-24 px-6 py-12 sm:py-20"
    >
      <div className="grid gap-8 rounded-[2rem] border border-violet-100 bg-violet-50/60 p-5 sm:p-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12 lg:p-14">
        <div>
          <h2
            id="faq-heading"
            className="font-heading text-4xl leading-tight font-bold sm:text-5xl"
          >
            Frequently{" "}
            <span className="font-script font-normal text-primary">asked</span>
            <br className="hidden lg:block" /> questions
          </h2>
          <Link
            href="/courses"
            className="mt-4 inline-flex rounded text-sm font-semibold text-primary underline underline-offset-4"
          >
            Browse courses
          </Link>
        </div>

        <div className="space-y-3">
          {questions.map(({ question, answer }) => (
            <details
              key={question}
              name="shikhon-faq"
              className="group rounded-[1.75rem] border border-violet-200 bg-white open:border-violet-300"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-[inherit] px-5 py-3 font-heading font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                <span>{question}</span>
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-violet-100 text-xl font-normal text-primary"
                >
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
