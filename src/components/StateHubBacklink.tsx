export default function StateHubBacklink({ slug, name }: { slug: string; name: string }) {
  return <nav aria-label={`${name} Medicare guide`} className="container py-8 text-center text-slate-700">
    <p>Review all your coverage choices in our <a className="font-semibold text-blue-700 underline underline-offset-4" href={`/medicare-by-state/${slug}/`}>Medicare in {name} guide</a>, including Medicare Advantage, Part D and local assistance.</p>
  </nav>;
}
