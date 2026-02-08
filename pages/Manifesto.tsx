import React from 'react';
import SectionTitle from '../components/SectionTitle';
import { useLanguage } from '../contexts/LanguageContext';

const Manifesto: React.FC = () => {
  const { language } = useLanguage();

  const translations = {
    EN: {
      title: "Manifesto",
      headline: "Against Gatekeeping",
      lead: "Gyaru culture has always been about rebellion and self-determination. Gatekeeping contradicts that spirit.",
      body: "Our tools exist so that no single person holds the keys to cultural knowledge. When everyone can access magazines, no one can weaponize them. When techniques are documented and taught, no one can claim exclusive authority.",
      problemTitle: "Problems we address",
      items: [
        { q: "\"You can't be gyaru if you don't...\"", a: "→ No one owns the definition." },
        { q: "\"Your research isn't valid because...\"", a: "→ Primary sources speak for themselves." },
        { q: "\"Only Japanese people can...\"", a: "→ Cultural engagement is not race-gated." },
        { q: "\"You need my permission to...\"", a: "→ You don't." },
      ],
      footer: "Use our tools. Do your own research. Form your own conclusions. That's the point."
    },
    JP: {
      title: "マニフェスト",
      headline: "ゲートキーピングに反対する",
      lead: "ギャル文化とは常に反骨精神と自己決定についてのものです。ゲートキーピングはその精神に矛盾します。",
      body: "私たちのツールは、文化的知識の鍵を特定の個人が独占しないために存在します。誰もが雑誌にアクセスできれば、誰もそれを武器にすることはできません。技術が記録され教えられれば、誰も排他的な権威を主張することはできません。",
      problemTitle: "私たちが取り組む問題",
      items: [
        { q: "「〜しないとギャルになれない」", a: "→ 定義は誰のものでもありません。" },
        { q: "「あなたの研究は正しくない、なぜなら…」", a: "→ 一次資料がすべてを語ります。" },
        { q: "「日本人だけが…」", a: "→ 文化的関与は人種で制限されるものではありません。" },
        { q: "「私の許可が必要だ」", a: "→ 必要ありません。" },
      ],
      footer: "私たちのツールを使ってください。自分で研究してください。自分の結論を出してください。それが目的です。"
    },
    ES: {
      title: "Manifiesto",
      headline: "Contra el Gatekeeping",
      lead: "La cultura gyaru siempre se ha tratado de rebelión y autodeterminación. El gatekeeping contradice ese espíritu.",
      body: "Nuestras herramientas existen para que ninguna persona tenga las llaves del conocimiento cultural. Cuando todos pueden acceder a las revistas, nadie puede usarlas como arma. Cuando las técnicas se documentan y enseñan, nadie puede reclamar autoridad exclusiva.",
      problemTitle: "Problemas que abordamos",
      items: [
        { q: "\"No puedes ser gyaru si no...\"", a: "→ Nadie es dueño de la definición." },
        { q: "\"Tu investigación no es válida porque...\"", a: "→ Las fuentes primarias hablan por sí mismas." },
        { q: "\"Solo los japoneses pueden...\"", a: "→ El compromiso cultural no está limitado por la raza." },
        { q: "\"Necesitas mi permiso para...\"", a: "→ No lo necesitas." },
      ],
      footer: "Usa nuestras herramientas. Haz tu propia investigación. Forma tus propias conclusiones. Ese es el punto."
    }
  };

  const t = translations[language];

  return (
    <div className="pt-12 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle english={t.title} centered={true} />
        
        <div className="prose prose-lg prose-stone mx-auto">
          <h3 className="font-serif text-3xl text-center mb-12 italic">
            "{t.headline}"
          </h3>

          <p className="lead text-xl text-gray-800 mb-8 border-l-4 border-gal-pink pl-6 italic">
            {t.lead}
          </p>

          <p className="mb-8">
            {t.body}
          </p>

          <div className="bg-gray-50 p-8 my-12 rounded-sm border border-gray-100">
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-gal-black">{t.problemTitle}</h4>
            <ul className="space-y-6">
              {t.items.map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="text-red-500 font-bold shrink-0">✕</span>
                    <div>
                      <strong className="block text-gray-900">{item.q}</strong>
                      <span className="text-gray-600">{item.a}</span>
                    </div>
                  </li>
              ))}
            </ul>
          </div>

          <p className="text-2xl font-serif text-center mt-12 mb-8">
            {t.footer}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Manifesto;