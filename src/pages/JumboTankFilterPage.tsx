import {
  ArrowLeft,
  BadgeCheck,
  Check,
  ChevronDown,
  Droplets,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { breadcrumb, SITE_URL, useSeo } from '../lib/seo';
import { PHONE } from '../lib/schema';
import italianFilterImage from '../assets/products/filters/jumbo-italian-filter.webp';
import vietnameseFilterImage from '../assets/products/filters/jumbo-vietnamese-filter.webp';

const PAGE_PATH = '/jumbo-water-filter-riyadh';
const PAGE_TITLE = 'فلتر جامبو ثلاثي للخزان العلوي في الرياض | نثال الحياة';
const PAGE_DESCRIPTION =
  'فلتر جامبو ثلاثي للخزان العلوي في الرياض. الإيطالي ١٬٥٠٠ ريال بضمان ١٠ سنوات أو الفيتنامي ٩٠٠ ريال بضمان سنتين، شامل التوصيل والتركيب. اطلب عبر واتساب.';
const WHATSAPP_NUMBER = PHONE.replace(/\D/g, '');

const ITALIAN_MESSAGE =
  'السلام عليكم، أرغب بطلب فلتر الجامبو الإيطالي ثلاثي للخزان العلوي بسعر ١٬٥٠٠ ريال شامل التوصيل والتركيب في الرياض. فضلاً نسقوا معي موعد التركيب.';
const VIETNAMESE_MESSAGE =
  'السلام عليكم، أرغب بطلب فلتر الجامبو الفيتنامي ثلاثي للخزان العلوي بسعر ٩٠٠ ريال شامل التوصيل والتركيب في الرياض. فضلاً نسقوا معي موعد التركيب.';
const GENERAL_MESSAGE =
  'السلام عليكم، أرغب في معرفة الخيار الأنسب من فلاتر الجامبو الثلاثية للخزان العلوي في الرياض.';

const FAQS = [
  {
    question: 'ما الفرق بين فلتر الجامبو الإيطالي والفيتنامي؟',
    answer:
      'كلاهما فلتر جامبو ثلاثي للخزان العلوي، والاختلاف في بلد الصنع والسعر ومدة الضمان: الإيطالي بسعر ١٬٥٠٠ ريال وضمان ١٠ سنوات، والفيتنامي بسعر ٩٠٠ ريال وضمان سنتين.',
  },
  {
    question: 'هل التوصيل والتركيب مشمولان في السعر؟',
    answer:
      'نعم، السعر يشمل التوصيل والتركيب داخل مدينة الرياض للخيارين. أرسل موقعك عبر واتساب ليتأكد الفريق من تفاصيل الخدمة قبل تحديد الموعد.',
  },
  {
    question: 'هل هذا الفلتر مناسب للخزان العلوي؟',
    answer:
      'نعم، هذه الخيارات مخصصة لتركيب فلتر مياه جامبو على الخزان العلوي. يراجع الفريق موقع التركيب وتفاصيله معك قبل تأكيد الطلب.',
  },
  {
    question: 'هل هو جهاز تحلية لمياه الشرب أو نظام RO؟',
    answer:
      'لا، المنتج المعروض فلتر ثلاثي للخزان العلوي للمساعدة على ترشيح مياه الخزان، وليس جهاز تناضح عكسي RO لتحلية مياه الشرب.',
  },
  {
    question: 'ما مدة الضمان؟',
    answer:
      'ضمان الفلتر الإيطالي ١٠ سنوات، وضمان الفلتر الفيتنامي سنتان. اسألنا عبر واتساب عن تفاصيل وشروط الضمان المعتمدة قبل إتمام الطلب.',
  },
  {
    question: 'هل التوصيل والتركيب متاحان خارج الرياض؟',
    answer:
      'هذا العرض يشمل التوصيل والتركيب داخل مدينة الرياض. راسلنا عبر واتساب وأرسل موقعك للتأكد من نطاق الخدمة.',
  },
];

function whatsappLink(message: string) {
  return (
    'https://wa.me/' +
    WHATSAPP_NUMBER +
    '?text=' +
    encodeURIComponent(message)
  );
}

export default function JumboTankFilterPage() {
  useSeo({
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    path: PAGE_PATH,
    image: italianFilterImage,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          name: PAGE_TITLE,
          description: PAGE_DESCRIPTION,
          url: SITE_URL + PAGE_PATH,
          inLanguage: 'ar-SA',
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: italianFilterImage.startsWith('http')
              ? italianFilterImage
              : SITE_URL + italianFilterImage,
          },
        },
        {
          '@type': 'Product',
          name: 'فلتر جامبو ثلاثي إيطالي للخزان العلوي',
          image: italianFilterImage.startsWith('http')
            ? italianFilterImage
            : SITE_URL + italianFilterImage,
          description:
            'فلتر مياه جامبو ثلاثي للخزان العلوي. السعر ١٬٥٠٠ ريال شامل التوصيل والتركيب في الرياض، مع ضمان ١٠ سنوات.',
          brand: { '@type': 'Brand', name: 'نثال الحياة' },
          countryOfOrigin: { '@type': 'Country', name: 'إيطاليا' },
          offers: {
            '@type': 'Offer',
            priceCurrency: 'SAR',
            price: '1500',
            eligibleRegion: { '@type': 'City', name: 'الرياض' },
            seller: { '@type': 'Organization', name: 'نثال الحياة' },
          },
        },
        {
          '@type': 'Product',
          name: 'فلتر جامبو ثلاثي فيتنامي للخزان العلوي',
          image: vietnameseFilterImage.startsWith('http')
            ? vietnameseFilterImage
            : SITE_URL + vietnameseFilterImage,
          description:
            'فلتر مياه جامبو ثلاثي للخزان العلوي. السعر ٩٠٠ ريال شامل التوصيل والتركيب في الرياض، مع ضمان سنتين.',
          brand: { '@type': 'Brand', name: 'نثال الحياة' },
          countryOfOrigin: { '@type': 'Country', name: 'فيتنام' },
          offers: {
            '@type': 'Offer',
            priceCurrency: 'SAR',
            price: '900',
            eligibleRegion: { '@type': 'City', name: 'الرياض' },
            seller: { '@type': 'Organization', name: 'نثال الحياة' },
          },
        },
        {
          '@type': 'FAQPage',
          mainEntity: FAQS.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        },
        breadcrumb([
          { name: 'الرئيسية', path: '/' },
          { name: 'فلتر جامبو للخزان العلوي', path: PAGE_PATH },
        ]),
      ],
    },
  });

  return (
    <div className="bg-white">
      <section id="options" className="relative scroll-mt-24 overflow-hidden border-b border-slate-200 bg-gradient-to-b from-blue-50 via-white to-white px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="pointer-events-none absolute -right-28 -top-24 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-cyan-100/60 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-extrabold text-blue-900 shadow-sm">
              <MapPin className="h-4 w-4 text-blue-700" />
              التوصيل والتركيب داخل الرياض
            </span>
            <h1 className="mt-5 text-3xl font-black leading-tight text-slate-950 sm:text-4xl lg:text-5xl">
              فلتر جامبو ثلاثي للخزان العلوي في الرياض
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-700 sm:text-lg">
              اختر فلتر الجامبو الإيطالي أو الفيتنامي حسب السعر ومدة الضمان. الخياران مخصصان للخزان العلوي، والسعر يشمل التوصيل والتركيب داخل الرياض.
            </p>
          </div>

          <div className="mx-auto mt-8 grid max-w-5xl gap-5 md:grid-cols-2 md:gap-6">
            <article id="italian-option" className="scroll-mt-24 overflow-hidden rounded-3xl border-2 border-blue-200 bg-white p-5 shadow-xl shadow-blue-950/5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-extrabold text-blue-700">صنع في إيطاليا</p>
                  <h2 className="mt-1 text-xl font-black text-slate-950 sm:text-2xl">فلتر جامبو إيطالي</h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-2 text-sm font-extrabold text-blue-900">
                  <ShieldCheck className="h-4 w-4" />
                  ضمان ١٠ سنوات
                </span>
              </div>
              <div className="mt-5 flex flex-wrap items-end justify-between gap-2 rounded-2xl bg-blue-50 px-4 py-4 sm:px-5">
                <div>
                  <p className="text-sm font-bold text-blue-900">السعر شامل التوصيل والتركيب في الرياض</p>
                  <p className="mt-1 text-4xl font-black leading-none text-blue-950 sm:text-5xl">
                    ١٬٥٠٠ <span className="text-base font-extrabold sm:text-lg">ريال</span>
                  </p>
                </div>
                <span className="rounded-xl bg-white px-3 py-2 text-xs font-bold text-blue-900">للخزان العلوي</span>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-700">
                خيار إيطالي بفلتر جامبو ثلاثي للخزان العلوي، مع ضمان ١٠ سنوات. أرسل طلبك عبر واتساب ليتواصل معك الفريق وينسق موعد التركيب.
              </p>
              <a
                href={whatsappLink(ITALIAN_MESSAGE)}
                target="_blank"
                rel="noreferrer"
                id="jumbo-filter-hero-italian"
                data-product-id="jumbo-filter-italian"
                data-product-name="فلتر جامبو إيطالي للخزان العلوي"
                data-service-type="jumbo_tank_filter"
                data-page-type="product_landing"
                data-cta-location="hero_option_italian"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-4 font-extrabold text-white shadow-md transition hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                اطلب الإيطالي عبر واتساب
                <ArrowLeft className="h-5 w-5" />
              </a>
            </article>

            <article id="vietnamese-option" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-blue-950/5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-extrabold text-blue-700">صنع في فيتنام</p>
                  <h2 className="mt-1 text-xl font-black text-slate-950 sm:text-2xl">فلتر جامبو فيتنامي</h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-2 text-sm font-extrabold text-emerald-800">
                  <ShieldCheck className="h-4 w-4" />
                  ضمان سنتين
                </span>
              </div>
              <div className="mt-5 flex flex-wrap items-end justify-between gap-2 rounded-2xl bg-slate-50 px-4 py-4 sm:px-5">
                <div>
                  <p className="text-sm font-bold text-slate-700">السعر شامل التوصيل والتركيب في الرياض</p>
                  <p className="mt-1 text-4xl font-black leading-none text-slate-950 sm:text-5xl">
                    ٩٠٠ <span className="text-base font-extrabold sm:text-lg">ريال</span>
                  </p>
                </div>
                <span className="rounded-xl bg-white px-3 py-2 text-xs font-bold text-slate-700">للخزان العلوي</span>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-700">
                خيار فيتنامي لفلتر جامبو ثلاثي للخزان العلوي بسعر ٩٠٠ ريال وضمان سنتين. التوصيل والتركيب داخل الرياض مشمولان في السعر.
              </p>
              <a
                href={whatsappLink(VIETNAMESE_MESSAGE)}
                target="_blank"
                rel="noreferrer"
                id="jumbo-filter-hero-vietnamese"
                data-product-id="jumbo-filter-vietnamese"
                data-product-name="فلتر جامبو فيتنامي للخزان العلوي"
                data-service-type="jumbo_tank_filter"
                data-page-type="product_landing"
                data-cta-location="hero_option_vietnamese"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-4 font-extrabold text-white shadow-md transition hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                اطلب الفيتنامي عبر واتساب
                <ArrowLeft className="h-5 w-5" />
              </a>
            </article>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-bold text-slate-700">
            <a href="#stages" className="inline-flex items-center gap-2 underline decoration-blue-300 underline-offset-4 hover:text-blue-800">
              تعرّف على مراحل الفلترة
              <ArrowLeft className="h-4 w-4" />
            </a>
            <a
              href={whatsappLink(GENERAL_MESSAGE)}
              target="_blank"
              rel="noreferrer"
              id="jumbo-filter-hero-help"
              data-page-type="product_landing"
              data-service-type="jumbo_tank_filter"
              data-cta-location="hero_help_choose"
              className="inline-flex items-center gap-2 underline decoration-blue-300 underline-offset-4 hover:text-blue-800"
            >
              محتار بين الخيارين؟ اسألنا عبر واتساب
            </a>
          </div>
        </div>
      </section>

      <section id="stages" className="scroll-mt-24 border-b border-slate-200 px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-extrabold text-blue-700">مراحل الفلترة</p>
            <h2 className="mt-2 text-2xl font-black leading-tight text-slate-950 sm:text-3xl">
              فلتر جامبو للخزان بثلاث مراحل
            </h2>
            <p className="mt-3 leading-8 text-slate-700">
              يمر الماء عبر ثلاث مراحل ترشيح للمساعدة على تقليل الرواسب والجزيئات وبعض المؤثرات على الطعم والرائحة، وفق مواصفات المنتج. هذا فلتر للخزان العلوي وليس جهاز تحلية RO لمياه الشرب.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
            {[
              ['١', 'ترشيح أولي للرواسب', 'تساعد المرحلة الأولى على الحد من الرواسب مثل الرمل والغبار والصدأ.'],
              ['٢', 'مرحلة الكربون النشط', 'تساعد على تقليل الكلور وبعض الروائح والطعم غير المرغوب في الماء.'],
              ['٣', 'ترشيح أدق للجزيئات', 'المرحلة الأخيرة لاستكمال ترشيح الجزيئات العالقة الأدق.'],
            ].map(([number, title, description], index) => (
              <article key={number} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:border-blue-200 hover:bg-white hover:shadow-lg sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className={'flex h-12 w-12 items-center justify-center rounded-2xl font-black text-white ' + (index === 0 ? 'bg-blue-950' : index === 1 ? 'bg-cyan-600' : 'bg-blue-600')}>
                    {number}
                  </span>
                  <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600">المرحلة {number}</span>
                </div>
                <h3 className="mt-5 font-black text-slate-950">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="comparison" className="scroll-mt-24 bg-slate-50 px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-extrabold text-blue-700">مقارنة قبل الشراء</p>
            <h2 className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">اختر فلتر الجامبو المناسب لك</h2>
            <p className="mt-3 leading-8 text-slate-700">
              الاستخدام والمواصفات الأساسية واحدة، والاختلاف في بلد الصنع والسعر ومدة الضمان. السعران يشملان التوصيل والتركيب داخل الرياض.
            </p>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full table-fixed border-collapse text-right text-xs sm:text-sm">
              <thead className="bg-blue-950 text-white">
                <tr>
                  <th className="w-[27%] px-2 py-4 font-extrabold sm:px-5">التفاصيل</th>
                  <th className="w-[36.5%] px-2 py-4 font-extrabold sm:px-5">الجامبو الإيطالي</th>
                  <th className="w-[36.5%] px-2 py-4 font-extrabold sm:px-5">الجامبو الفيتنامي</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <th className="px-2 py-3 font-bold text-slate-900 sm:px-5 sm:py-4">السعر</th>
                  <td className="px-2 py-3 font-black text-blue-900 sm:px-5 sm:py-4">١٬٥٠٠ ريال</td>
                  <td className="px-2 py-3 font-black text-slate-900 sm:px-5 sm:py-4">٩٠٠ ريال</td>
                </tr>
                <tr>
                  <th className="px-2 py-3 font-bold text-slate-900 sm:px-5 sm:py-4">الضمان</th>
                  <td className="px-2 py-3 sm:px-5 sm:py-4">١٠ سنوات</td>
                  <td className="px-2 py-3 sm:px-5 sm:py-4">سنتان</td>
                </tr>
                <tr>
                  <th className="px-2 py-3 font-bold text-slate-900 sm:px-5 sm:py-4">بلد الصنع</th>
                  <td className="px-2 py-3 sm:px-5 sm:py-4">إيطاليا</td>
                  <td className="px-2 py-3 sm:px-5 sm:py-4">فيتنام</td>
                </tr>
                <tr>
                  <th className="px-2 py-3 font-bold text-slate-900 sm:px-5 sm:py-4">الخدمة</th>
                  <td className="px-2 py-3 leading-6 sm:px-5 sm:py-4">توصيل وتركيب في الرياض</td>
                  <td className="px-2 py-3 leading-6 sm:px-5 sm:py-4">توصيل وتركيب في الرياض</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-center text-xs leading-6 text-slate-600">
            تُطبق شروط الضمان المعتمدة على كل خيار؛ راسلنا عبر واتساب لمعرفة التفاصيل قبل الطلب.
          </p>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={whatsappLink(ITALIAN_MESSAGE)}
              target="_blank"
              rel="noreferrer"
              id="jumbo-filter-comparison-italian"
              data-product-id="jumbo-filter-italian"
              data-product-name="فلتر جامبو إيطالي للخزان العلوي"
              data-service-type="jumbo_tank_filter"
              data-page-type="product_landing"
              data-cta-location="comparison_italian"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3.5 font-extrabold text-white shadow-sm transition hover:bg-blue-800"
            >
              اطلب الإيطالي · ١٬٥٠٠ ريال
              <ArrowLeft className="h-4 w-4" />
            </a>
            <a
              href={whatsappLink(VIETNAMESE_MESSAGE)}
              target="_blank"
              rel="noreferrer"
              id="jumbo-filter-comparison-vietnamese"
              data-product-id="jumbo-filter-vietnamese"
              data-product-name="فلتر جامبو فيتنامي للخزان العلوي"
              data-service-type="jumbo_tank_filter"
              data-page-type="product_landing"
              data-cta-location="comparison_vietnamese"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 font-extrabold text-white shadow-sm transition hover:bg-emerald-700"
            >
              اطلب الفيتنامي · ٩٠٠ ريال
              <ArrowLeft className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section id="products-detail" className="scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-8 max-w-3xl text-center">
            <p className="text-sm font-extrabold text-blue-700">تفاصيل المنتج</p>
            <h2 className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">
              اختر بلد الصنع والسعر والضمان المناسب لك
            </h2>
            <p className="mt-3 leading-8 text-slate-700">
              كلا الخيارين فلتر جامبو ثلاثي للخزان العلوي، مع التوصيل والتركيب داخل الرياض.
            </p>
          </div>

          <div className="space-y-6 sm:space-y-8">
            <article id="italian-detail" className="scroll-mt-24 grid items-center gap-5 rounded-3xl border border-blue-100 bg-slate-50 p-4 shadow-sm sm:gap-8 sm:p-7 lg:grid-cols-[.85fr_1.15fr] lg:p-9">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
                <img
                  src={italianFilterImage}
                  alt="فلتر جامبو إيطالي ثلاثي للخزان العلوي"
                  className="mx-auto aspect-[4/3] w-full max-w-sm object-contain"
                  loading="lazy"
                />
              </div>
              <div>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-extrabold text-blue-800">إيطالي</span>
                  <span className="rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-extrabold text-blue-800">ضمان ١٠ سنوات</span>
                </div>
                <h3 className="mt-3 text-xl font-black text-slate-950 sm:text-2xl">فلتر جامبو إيطالي للخزان العلوي</h3>
                <p className="mt-3 leading-8 text-slate-700">
                  فلتر مياه جامبو ثلاثي يُركب على خط الخزان العلوي للمساعدة على ترشيح مياه الخزان قبل توزيعها في المنزل. السعر ١٬٥٠٠ ريال ويشمل التوصيل والتركيب في الرياض.
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-blue-100 bg-white p-4">
                    <p className="text-xs font-bold text-slate-600">السعر شامل التوصيل والتركيب في الرياض</p>
                    <p className="mt-1 text-3xl font-black text-blue-950 sm:text-4xl">١٬٥٠٠ <span className="text-sm">ريال</span></p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <p className="text-xs font-bold text-slate-600">مدة الضمان</p>
                    <p className="mt-1 text-xl font-black text-slate-950">١٠ سنوات</p>
                  </div>
                </div>
                <a
                  href={whatsappLink(ITALIAN_MESSAGE)}
                  target="_blank"
                  rel="noreferrer"
                  id="jumbo-filter-detail-italian-order"
                  data-product-id="jumbo-filter-italian"
                  data-product-name="فلتر جامبو إيطالي للخزان العلوي"
                  data-service-type="jumbo_tank_filter"
                  data-page-type="product_landing"
                  data-cta-location="product_detail_italian"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 font-extrabold text-white transition hover:bg-emerald-700 sm:w-auto sm:min-w-64"
                >
                  اطلب الإيطالي عبر واتساب
                  <ArrowLeft className="h-5 w-5" />
                </a>
              </div>
            </article>

            <article id="vietnamese-detail" className="scroll-mt-24 grid items-center gap-5 rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:gap-8 sm:p-7 lg:grid-cols-[1.15fr_.85fr] lg:p-9">
              <div className="lg:order-2 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
                <img
                  src={vietnameseFilterImage}
                  alt="فلتر جامبو فيتنامي ثلاثي للخزان العلوي"
                  className="mx-auto aspect-[4/3] w-full max-w-sm object-contain"
                  loading="lazy"
                />
              </div>
              <div className="lg:order-1">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-extrabold text-slate-700">فيتنامي</span>
                  <span className="rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-xs font-extrabold text-emerald-800">ضمان سنتين</span>
                </div>
                <h3 className="mt-3 text-xl font-black text-slate-950 sm:text-2xl">فلتر جامبو فيتنامي للخزان العلوي</h3>
                <p className="mt-3 leading-8 text-slate-700">
                  فلتر مياه جامبو ثلاثي للخزان العلوي، بخيار فيتنامي بسعر ٩٠٠ ريال وضمان سنتين. السعر يشمل التوصيل والتركيب داخل الرياض.
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-emerald-100 bg-white p-4">
                    <p className="text-xs font-bold text-slate-600">السعر شامل التوصيل والتركيب في الرياض</p>
                    <p className="mt-1 text-3xl font-black text-emerald-950 sm:text-4xl">٩٠٠ <span className="text-sm">ريال</span></p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <p className="text-xs font-bold text-slate-600">مدة الضمان</p>
                    <p className="mt-1 text-xl font-black text-slate-950">سنتان</p>
                  </div>
                </div>
                <a
                  href={whatsappLink(VIETNAMESE_MESSAGE)}
                  target="_blank"
                  rel="noreferrer"
                  id="jumbo-filter-detail-vietnamese-order"
                  data-product-id="jumbo-filter-vietnamese"
                  data-product-name="فلتر جامبو فيتنامي للخزان العلوي"
                  data-service-type="jumbo_tank_filter"
                  data-page-type="product_landing"
                  data-cta-location="product_detail_vietnamese"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 font-extrabold text-white transition hover:bg-emerald-700 sm:w-auto sm:min-w-64"
                >
                  اطلب الفيتنامي عبر واتساب
                  <ArrowLeft className="h-5 w-5" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="delivery" className="scroll-mt-24 bg-blue-50/70 px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-extrabold text-blue-700">خدمة الرياض</p>
            <h2 className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">
              التوصيل والتركيب مشمولان داخل الرياض
            </h2>
            <p className="mt-3 leading-8 text-slate-700">
              أرسل طلبك وموقعك عبر واتساب، وننسق معك موعد التوصيل والتركيب لفلتر الخزان العلوي. السعر المعروض يشمل الخدمة داخل مدينة الرياض.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3 sm:gap-5">
            {[
              ['١', 'اختر الخيار وأرسل عبر واتساب', 'حدد الإيطالي أو الفيتنامي، وسيفتح واتساب برسالة جاهزة بالخيار الذي تريده.'],
              ['٢', 'نسق الموعد والموقع', 'أرسل موقع التركيب داخل الرياض ليتأكد الفريق من التفاصيل والموعد المناسب.'],
              ['٣', 'التوصيل والتركيب', 'يتم تنسيق تركيب فلتر الجامبو على خط مياه الخزان العلوي.'],
            ].map(([number, title, description]) => (
              <article key={number} className="rounded-2xl border border-blue-100 bg-white p-5 sm:p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-700 font-black text-white">{number}</span>
                <h3 className="mt-4 font-black text-slate-950">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-700">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="text-sm font-extrabold text-blue-700">قبل الشراء</p>
            <h2 className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">
              أسئلة شائعة عن فلتر الجامبو للخزان
            </h2>
          </div>
          <div className="mt-8 space-y-3">
            {FAQS.map((item) => (
              <details key={item.question} className="group rounded-2xl border border-slate-200 bg-white p-5 open:border-blue-200 open:bg-blue-50/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-extrabold text-slate-900">
                  {item.question}
                  <ChevronDown className="h-5 w-5 shrink-0 text-blue-700 transition group-open:rotate-180" />
                </summary>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-700">{item.answer}</p>
              </details>
            ))}
          </div>

          <div className="mt-8 rounded-3xl border border-blue-100 bg-blue-50 p-6 text-center sm:p-8">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-blue-700 shadow-sm">
              <Droplets className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-black text-slate-950 sm:text-xl">تحتاج مساعدة في الاختيار بين الإيطالي والفيتنامي؟</h3>
            <p className="mx-auto mt-2 max-w-2xl text-sm leading-7 text-slate-700">
              اسألنا عن السعر والضمان وملاءمة موقع التركيب في الرياض، ونساعدك على معرفة الخيار الأنسب.
            </p>
            <a
              href={whatsappLink(GENERAL_MESSAGE)}
              target="_blank"
              rel="noreferrer"
              id="jumbo-filter-faq-help"
              data-page-type="product_landing"
              data-service-type="jumbo_tank_filter"
              data-cta-location="faq_help_choose"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3.5 font-extrabold text-white transition hover:bg-blue-800"
            >
              اسألنا عبر واتساب
              <ArrowLeft className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      <section className="px-4 pb-14 text-white sm:px-6 lg:px-8 lg:pb-18">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 rounded-3xl bg-gradient-to-br from-blue-950 to-blue-700 p-7 text-center text-white shadow-xl shadow-blue-950/15 sm:p-10 md:flex-row md:text-right">
          <div>
            <p className="mb-2 text-sm font-extrabold text-cyan-200">نثال الحياة · فلاتر مياه منزلية</p>
            <h2 className="text-2xl font-black sm:text-3xl">جاهز تختار فلتر الخزان العلوي؟</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-blue-100">
              ارسل لنا سؤالك عن الفلتر الإيطالي أو الفيتنامي، والسعر والضمان، وننسق معك التوصيل والتركيب في الرياض.
            </p>
          </div>
          <a
            href={whatsappLink(GENERAL_MESSAGE)}
            target="_blank"
            rel="noreferrer"
            id="jumbo-filter-final-whatsapp"
            data-page-type="product_landing"
            data-service-type="jumbo_tank_filter"
            data-cta-location="final_help_choose"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-4 font-extrabold text-white shadow-md transition hover:bg-emerald-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            تواصل عبر واتساب
            <ArrowLeft className="h-5 w-5" />
          </a>
        </div>
      </section>

      <nav aria-label="خيارات طلب فلتر الجامبو" className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-6px_24px_rgba(15,23,42,0.08)] backdrop-blur md:hidden">
        <div className="mx-auto flex max-w-lg items-center gap-2">
          <a
            href="#options"
            className="flex min-h-11 flex-1 items-center justify-center rounded-xl bg-blue-950 px-3 text-center text-xs font-extrabold text-white"
          >
            الأسعار والخيارات
          </a>
          <a
            href={`tel:${PHONE}`}
            id="jumbo-filter-mobile-call"
            aria-label="اتصل للاستفسار عن فلتر الجامبو"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
          <a
            href={whatsappLink(GENERAL_MESSAGE)}
            target="_blank"
            rel="noreferrer"
            id="jumbo-filter-mobile-whatsapp"
            data-page-type="product_landing"
            data-service-type="jumbo_tank_filter"
            data-cta-location="sticky_mobile_help"
            aria-label="اسأل نثال الحياة عبر واتساب"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white"
          >
            <MessageSquare className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </nav>
    </div>
  );
}
