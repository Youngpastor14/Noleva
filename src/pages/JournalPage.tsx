import { ArrowLeft, ArrowRight } from 'lucide-react';
import { JOURNAL_ARTICLES, JournalArticle, getArticleBySlug } from '../data/journal';
import { ResilientImage } from '../components/ResilientImage';

interface JournalPageProps {
  selectedSlug?: string;
  onNavigate: (path: string) => void;
}

export function JournalPage({ selectedSlug, onNavigate }: JournalPageProps) {
  const article: JournalArticle | undefined = selectedSlug
    ? getArticleBySlug(selectedSlug)
    : undefined;

  if (article) {
    const otherArticles = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug);

    return (
      <div className="bg-[#F8F6F2] min-h-screen">
        <div className="border-b border-[#30242B]/10 bg-[#F1E9E0]/55">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-4">
            <button
              type="button"
              onClick={() => onNavigate('/journal')}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#30242B] hover:text-[#725835] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Journal Archive</span>
            </button>
          </div>
        </div>

        <article className="max-w-[780px] mx-auto px-5 sm:px-8 py-14 lg:py-20 space-y-10">
          <header className="space-y-4 border-b border-[#30242B]/12 pb-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#725835] font-medium">
              <span>{article.publishedLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl text-[#30242B] leading-[1.12] text-balance">
              {article.title}
            </h1>
            <p className="text-base sm:text-lg text-[#393438]/85 leading-relaxed">
              {article.excerpt}
            </p>
          </header>

          <div className="aspect-[16/10] w-full overflow-hidden border border-[#30242B]/12 bg-[#30242B]">
            <ResilientImage
              src={article.image}
              alt={article.imageAlt}
              fallbackTitle={article.title}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-8 text-base sm:text-[17px] text-[#393438] leading-[1.8] max-w-prose">
            <p className="first-letter:text-5xl first-letter:font-display first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#30242B]">
              {article.leadParagraph}
            </p>

            {article.sections.map((sec, idx) => (
              <section key={idx} className="space-y-4 pt-2">
                <h2 className="font-display text-2xl sm:text-3xl text-[#30242B]">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </section>
            ))}

            <div className="py-6 border-y border-[#30242B]/15">
              <p className="font-display italic text-xl sm:text-2xl text-[#30242B] leading-relaxed">
                “{article.closingNote}”
              </p>
            </div>
          </div>
        </article>

        <section className="bg-[#F1E9E0]/60 border-t border-[#30242B]/10 py-14 lg:py-20">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-8">
            <h2 className="font-display text-3xl text-[#30242B]">More from the Journal</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {otherArticles.map((other) => (
                <article
                  key={other.slug}
                  className="bg-[#F8F6F2] border border-[#30242B]/12 p-7 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="text-xs text-[#393438]/70">
                      {other.category} · {other.readTime}
                    </div>
                    <h3 className="font-display text-2xl text-[#30242B]">{other.title}</h3>
                    <p className="text-sm text-[#393438]/85 leading-relaxed">{other.excerpt}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/journal/${other.slug}`)}
                    className="self-start text-sm font-medium text-[#30242B] hover:text-[#725835] cursor-pointer"
                  >
                    Read article →
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F6F2] min-h-screen">
      <section className="bg-[#F1E9E0] border-b border-[#30242B]/10 py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-4">
          <span className="text-xs uppercase tracking-[0.18em] text-[#725835] font-medium">
            The NŌLEVA Journal
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-[#30242B]">
            Notes from somewhere beautiful.
          </h1>
          <p className="text-base text-[#393438]/85 max-w-2xl leading-relaxed">
            Reflections on thoughtful architecture, Lagos rhythms, and the quiet craft of
            contemporary hospitality.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {JOURNAL_ARTICLES.map((item) => (
            <article
              key={item.slug}
              className="bg-[#F8F6F2] border border-[#30242B]/12 flex flex-col justify-between group"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate(`/journal/${item.slug}`)}
                  className="w-full aspect-[16/10] overflow-hidden border-b border-[#30242B]/10 block cursor-pointer bg-[#30242B]"
                  aria-label={`Read ${item.title}`}
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.03]"
                  />
                </button>
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#393438]/70">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.readTime}</span>
                  </div>
                  <h2 className="font-display text-2xl text-[#30242B] leading-snug">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/journal/${item.slug}`)}
                      className="text-left hover:text-[#725835] transition-colors cursor-pointer"
                    >
                      {item.title}
                    </button>
                  </h2>
                  <p className="text-sm text-[#393438]/85 leading-relaxed">{item.excerpt}</p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => onNavigate(`/journal/${item.slug}`)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#30242B] hover:text-[#725835] transition-colors cursor-pointer"
                >
                  <span>Read article</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
