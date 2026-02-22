export default function Home() {
  const topics = [
    {
      title: "Number",
      content: "Fractions: Use common denominators. Indices: Apply index laws. Standard form: a × 10^n. Surds: Simplify roots. Bounds: Use correct rounding."
    },
    {
      title: "Algebra",
      content: "Expand brackets. Factorise quadratics. Use quadratic formula. Solve simultaneous equations. Flip inequality sign when multiplying by negatives."
    },
    {
      title: "Ratio & Proportion",
      content: "Simplify ratios. Direct proportion y=kx. Inverse proportion y=k/x. Compound interest: multiply by (1+rate)^n."
    },
    {
      title: "Geometry",
      content: "Angle rules. Pythagoras a²+b²=c². SOHCAHTOA. Area formulas. Volume = area × length. Similar shapes use scale factors."
    },
    {
      title: "Probability",
      content: "Use tree diagrams. Multiply along branches. Add final outcomes. Adjust totals for conditional probability."
    },
    {
      title: "Statistics",
      content: "Mean = total ÷ frequency. Histograms use frequency density. Cumulative frequency uses upper class boundaries."
    }
  ];

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-4xl font-bold text-center mb-12">
        GCSE Edexcel Maths – Higher Tier Revision
      </h1>

      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {topics.map((topic, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">{topic.title}</h2>
            <p>{topic.content}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
