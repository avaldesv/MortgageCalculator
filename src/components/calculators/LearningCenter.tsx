import { BookOpen, Clock } from 'lucide-react'
import { Card, Button } from '../ui/InputField'
import { articles } from '../../data/articles'

export function LearningCenter() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <header className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-navy-900 mb-2">Learning Center</h2>
        <p className="text-navy-600">Expert guides on mortgages, homebuying, and personal finance for U.S. buyers.</p>
      </header>

      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </section>

      <Card className="mt-10 text-center bg-gradient-to-r from-brand-50 to-white">
        <BookOpen className="w-10 h-10 text-brand-600 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-navy-900 mb-2">Ready to calculate?</h3>
        <p className="text-navy-600 mb-4">Use our mortgage calculator to estimate your monthly payment now.</p>
        <Button>Go to Calculator</Button>
      </Card>
    </section>
  )
}

function ArticleCard({ article }: { article: (typeof articles)[0] }) {
  return (
    <article className="rounded-2xl border border-navy-100 bg-white p-6 card-shadow hover:shadow-lg transition-shadow flex flex-col">
      <span className="text-xs font-semibold text-brand-600 uppercase tracking-wide mb-2">{article.category}</span>
      <h3 className="text-lg font-bold text-navy-900 mb-2">{article.title}</h3>
      <p className="text-sm text-navy-600 mb-4 flex-1">{article.description}</p>
      <footer className="flex items-center justify-between">
        <span className="flex items-center gap-1 text-xs text-navy-400">
          <Clock className="w-3.5 h-3.5" /> {article.readingTime} min read
        </span>
        <Button variant="outline" size="sm">Read More</Button>
      </footer>
    </article>
  )
}
