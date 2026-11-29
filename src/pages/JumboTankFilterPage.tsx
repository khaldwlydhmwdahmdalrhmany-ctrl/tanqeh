import {
  ArrowLeft,
  BadgeCheck,
  Check,
  ChevronDown,
  Droplets,
  MapPin,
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
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 text-white">
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:py-20">
          <div className="order-2 lg:order-1">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold text-blue-50">
              <MapPin className="h-4 w-4" />
              توصيل وتركيب داخل الرياض
            </div>
            <h1 className="max-w-3xl text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              فلتر جامبو ثلاثي
              <span className="mt-2 block text-cyan-200">للخزان العلوي في الرياض</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
              اختر فلتر مياه للخزان العلوي يناسب ميزانيتك: خيار إيطالي بضمان أطول، أو خيار فيتنامي بسعر أقل. السعر يشمل التوصيل والتركيب داخل الرياض.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#options"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 font-extrabold text-blue-950 shadow-lg transition hover:bg-blue-50"
              >
                اختر الفلتر المناسب
                <ArrowLeft className="h-5 w-5" />
              </a>
              <a
                href={whatsappLink(GENERAL_MESSAGE)}
                target="_blank"
                rel="noreferrer"
                id="jumbo-filter-hero-whatsapp"
                data-page-type="product_landing"
                data-service-type="jumbo_tank_filter"
                data-cta-location="hero_help_choose"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3.5 font-bold text-white transition hover:bg-white/15"
              >
                اسألنا عبر واتساب
              </a>
            </div>
            <div className="mt-8 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
              <a href="#italian-option" className="rounded-2xl border border-cyan-200/30 bg-white/10 p-4 transition hover:bg-white/15">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-extrabold">الفلتر الإيطالي</p>
                    <p className="mt-1 text-xs text-blue-100">ضمان ١٠ سنوات</p>
                  </div>
                  <p className="whitespace-nowrap text-2xl font-black sm:text-3xl">١٬٥٠٠ <span className="text-sm">ريال</span></p>
                </div>
                <p className="mt-3 rounded-xl bg-white/10 px-3 py-2 text-xs font-bold text-cyan-100">
                  السعر يشمل التوصيل والتركيب داخل الرياض
                </p>
              </a>
              <a href="#vietnamese-option" className="rounded-2xl border border-emerald-200/30 bg-white/10 p-4 transition hover:bg-white/15">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-extrabold">الفلتر الفيتنامي</p>
                    <p className="mt-1 text-xs text-blue-100">ضمان سنتين</p>
                  </div>
                  <p className="whitespace-nowrap text-2xl font-black sm:text-3xl">٩٠٠ <span className="text-sm">ريال</span></p>
                </div>
                <p className="mt-3 rounded-xl bg-white/10 px-3 py-2 text-xs font-bold text-cyan-100">
                  السعر يشمل التوصيل والتركيب داخل الرياض
                </p>
              </a>
            </div>
          </div>

          <div className="order-1 mx-auto w-full max-w-xl lg:order-2">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/50 bg-white p-4 shadow-2xl shadow-blue-950/30 sm:p-7">
              <div className="absolute right-6 top-6 z-10 inline-flex items-center gap-2 rounded-full bg-blue-950 px-3 py-2 text-xs font-bold text-white shadow">
                <Droplets className="h-4 w-4 text-cyan-300" />
                ثلاث مراحل للخزان العلوي
              </div>
              <img
                src={italianFilterImage}
                alt="فلتر جامبو ثلاثي إيطالي للخزان العلوي من نثال الحياة"
                className="mx-auto aspect-square w-full max-w-[520px] object-contain"
                fetchPriority="high"
              />
            </div>
            <p className="mt-3 text-center text-sm text-blue-100">
              صورة فلتر الجامبو الإيطالي
            </p>
          </div>
        </div>
      </section>

      <section id="options" className="scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-extrabold text-blue-700">خيارات فلتر الماء الجامبو</p>
            <h2 className="mt-3 text-2xl font-black leading-tight text-slate-950 sm:text-3xl">
              اختر فلتر الخزان العلوي المناسب لك
            </h2>
            <p className="mt-4 leading-8 text-slate-600">
              المواصفات الأساسية واحدة؛ الفرق في بلد الصنع والسعر ومدة الضمان. التوصيل والتركيب داخل الرياض مشمولان في الخيارين.
            </p>
          </div>

          <div className="mt-9 grid gap-6 lg:grid-cols-2">
            <article id="italian-option" className="relative scroll-mt-24 overflow-hidden rounded-3xl border border-blue-200 bg-white shadow-lg shadow-blue-950/5">
              <div className="absolute right-5 top-5 z-10 rounded-full bg-blue-950 px-3 py-1.5 text-xs font-extrabold text-white">
                ضمان أطول
              </div>
              <div className="bg-slate-50 p-5 sm:p-8">
                <img
                  src={italianFilterImage}
                  alt="فلتر جامبو ثلاثي إيطالي بثلاث شمعات للخزان العلوي"
                  className="mx-auto aspect-[4/3] w-full max-w-md object-contain mix-blend-multiply"
                  loading="lazy"
                />
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-sm font-bold text-blue-700">صنع في إيطاليا</p>
                <h3 className="mt-1 text-xl font-black text-slate-950 sm:text-2xl">
                  فلتر جامبو ثلاثي إيطالي للخزان العلوي
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  خيار إيطالي لفلتر ماء جامبو ثلاثي على الخزان العلوي، لمن يفضل ضماناً أطول. السعر ١٬٥٠٠ ريال، ويشمل التوصيل والتركيب داخل الرياض.
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto]">
                  <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
                    <p className="text-xs font-bold text-blue-800">السعر شامل التوصيل والتركيب في الرياض</p>
                    <p className="mt-1 text-3xl font-black leading-tight text-blue-950 sm:text-4xl">١٬٥٠٠ <span className="text-base">ريال</span></p>
                  </div>
                  <div className="flex min-w-32 flex-col justify-center rounded-2xl bg-slate-50 px-5 py-4">
                    <p className="text-xs font-bold text-slate-500">مدة الضمان</p>
                    <p className="mt-1 text-xl font-black text-slate-950">١٠ سنوات</p>
                  </div>
                </div>
                <ul className="mt-5 grid gap-2 text-sm leading-6 text-slate-700 sm:grid-cols-2">
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0 text-emerald-600" /><span>ثلاث مراحل للترشيح</span></li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0 text-emerald-600" /><span>مخصص للخزان العلوي</span></li>
                </ul>
                <a
                  href={whatsappLink(ITALIAN_MESSAGE)}
                  target="_blank"
                  rel="noreferrer"
                  id="jumbo-filter-italian-order"
                  data-product-id="jumbo-filter-italian"
                  data-product-name="فلتر جامبو ثلاثي إيطالي للخزان العلوي"
                  data-service-type="jumbo_tank_filter"
                  data-page-type="product_landing"
                  data-cta-location="product_card_italian"
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-4 font-extrabold text-white shadow-md transition hover:bg-emerald-700"
                >
                  اطلب الإيطالي عبر واتساب
                  <ArrowLeft className="h-5 w-5" />
                </a>
              </div>
            </article>

            <article id="vietnamese-option" className="relative scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-blue-950/5">
              <div className="absolute right-5 top-5 z-10 rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-extrabold text-emerald-800">
                سعر أقل
              </div>
              <div className="bg-slate-50 p-5 sm:p-8">
                <img
                  src={vietnameseFilterImage}
                  alt="فلتر جامبو ثلاثي فيتنامي للخزان العلوي"
                  className="mx-auto aspect-[4/3] w-full max-w-md object-contain mix-blend-multiply"
                  loading="lazy"
                />
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-sm font-bold text-blue-700">صنع في فيتنام</p>
                <h3 className="mt-1 text-xl font-black text-slate-950 sm:text-2xl">
                  فلتر جامبو ثلاثي فيتنامي للخزان العلوي
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  خيار فيتنامي بسعر أقل، لفلتر مياه جامبو ثلاثي مخصص للخزان العلوي. السعر ٩٠٠ ريال، ويشمل التوصيل والتركيب داخل الرياض.
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto]">
                  <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
                    <p className="text-xs font-bold text-emerald-800">السعر شامل التوصيل والتركيب في الرياض</p>
                    <p className="mt-1 text-3xl font-black leading-tight text-emerald-950 sm:text-4xl">٩٠٠ <span className="text-base">ريال</span></p>
                  </div>
                  <div className="flex min-w-32 flex-col justify-center rounded-2xl bg-slate-50 px-5 py-4">
                    <p className="text-xs font-bold text-slate-500">مدة الضمان</p>
                    <p className="mt-1 text-xl font-black text-slate-950">سنتان</p>
                  </div>
                </div>
                <ul className="mt-5 grid gap-2 text-sm leading-6 text-slate-700 sm:grid-cols-2">
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0 text-emerald-600" /><span>ثلاث مراحل للترشيح</span></li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0 text-emerald-600" /><span>مخصص للخزان العلوي</span></li>
                </ul>
                <a
                  href={whatsappLink(VIETNAMESE_MESSAGE)}
                  target="_blank"
                  rel="noreferrer"
                  id="jumbo-filter-vietnamese-order"
                  data-product-id="jumbo-filter-vietnamese"
                  data-product-name="فلتر جامبو ثلاثي فيتنامي للخزان العلوي"
                  data-service-type="jumbo_tank_filter"
                  data-page-type="product_landing"
                  data-cta-location="product_card_vietnamese"
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-4 font-extrabold text-white shadow-md transition hover:bg-emerald-700"
                >
                  اطلب الفيتنامي عبر واتساب
                  <ArrowLeft className="h-5 w-5" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-sm font-extrabold text-blue-700">مقارنة واضحة قبل الطلب</p>
            <h2 className="mt-3 text-2xl font-black text-slate-950 sm:text-3xl">
              قارن بين فلاتر المياه للخزانات
            </h2>
          </div>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[620px] text-right text-sm">
              <thead className="bg-blue-950 text-white">
                <tr>
                  <th className="px-5 py-4 font-bold">التفاصيل</th>
                  <th className="px-5 py-4 font-bold">الجامبو الإيطالي</th>
                  <th className="px-5 py-4 font-bold">الجامبو الفيتنامي</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <th className="px-5 py-4 font-bold text-slate-900">السعر</th>
                  <td className="px-5 py-4">١٬٥٠٠ ريال</td>
                  <td className="px-5 py-4">٩٠٠ ريال</td>
                </tr>
                <tr>
                  <th className="px-5 py-4 font-bold text-slate-900">الضمان</th>
                  <td className="px-5 py-4">١٠ سنوات</td>
                  <td className="px-5 py-4">سنتان</td>
                </tr>
                <tr>
                  <th className="px-5 py-4 font-bold text-slate-900">التركيب</th>
                  <td className="px-5 py-4">مشمول داخل الرياض</td>
                  <td className="px-5 py-4">مشمول داخل الرياض</td>
                </tr>
                <tr>
                  <th className="px-5 py-4 font-bold text-slate-900">بلد الصنع</th>
                  <td className="px-5 py-4">إيطاليا</td>
                  <td className="px-5 py-4">فيتنام</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-6 text-slate-500">
            السعر يشمل التوصيل والتركيب داخل مدينة الرياض. تُطبق شروط الضمان المعتمدة على كل خيار.
          </p>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-extrabold text-blue-700">فلتر ماء للخزان العلوي</p>
            <h2 className="mt-3 text-2xl font-black leading-tight text-slate-950 sm:text-3xl">
              فلتر جامبو ثلاثي لمياه الخزان المنزلي
            </h2>
            <p className="mt-4 leading-8 text-slate-600">
              يمر الماء عبر ثلاث مراحل ترشيح للمساعدة على الحد من الشوائب والرواسب قبل وصوله إلى نقاط الاستخدام في المنزل. اختر بلد الصنع والسعر المناسب، ثم نسّق معنا تفاصيل موقع الخزان والتركيب في الرياض.
            </p>
            <div className="mt-6 space-y-4">
              <div className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700"><Droplets className="h-5 w-5" /></div>
                <div><h3 className="font-extrabold text-slate-900">ثلاث مراحل للترشيح</h3><p className="mt-1 text-sm leading-6 text-slate-600">نظام فلتر جامبو ثلاثي مصمم ليركب على خط مياه الخزان العلوي.</p></div>
              </div>
              <div className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700"><Wrench className="h-5 w-5" /></div>
                <div><h3 className="font-extrabold text-slate-900">تنسيق التركيب داخل الرياض</h3><p className="mt-1 text-sm leading-6 text-slate-600">أرسل موقعك للفريق، وتأكد من تفاصيل مكان التركيب قبل تحديد الموعد.</p></div>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-8">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white p-5 shadow-sm">
                <BadgeCheck className="h-7 w-7 text-blue-700" />
                <p className="mt-4 text-lg font-black text-slate-950">خياران واضحان</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">إيطالي أو فيتنامي بالسعر والضمان المعلن.</p>
              </div>
              <div className="rounded-2xl bg-white p-5 shadow-sm">
                <ShieldCheck className="h-7 w-7 text-blue-700" />
                <p className="mt-4 text-lg font-black text-slate-950">ضمان معلن</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">١٠ سنوات للإيطالي وسنتان للفيتنامي.</p>
              </div>
              <div className="col-span-2 rounded-2xl bg-blue-950 p-5 text-white">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-cyan-300" />
                  <div>
                    <p className="font-extrabold">الخدمة في الرياض</p>
                    <p className="mt-1 text-sm leading-6 text-blue-100">التوصيل والتركيب مشمولان في السعر داخل مدينة الرياض.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-blue-50/70 px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-extrabold text-blue-700">طلبك بخطوات بسيطة</p>
            <h2 className="mt-3 text-2xl font-black text-slate-950 sm:text-3xl">
              كيف تطلب فلتر جامبو في الرياض؟
            </h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ['١', 'اختر بلد الصنع', 'حدد الإيطالي أو الفيتنامي حسب السعر والضمان المناسب لك.'],
              ['٢', 'راسلنا على واتساب', 'تفتح لك رسالة جاهزة بالخيار الذي تريده، وأرسل موقعك داخل الرياض.'],
              ['٣', 'نسّق موعد التركيب', 'يؤكد الفريق تفاصيل الطلب وموقع تركيب فلتر الخزان العلوي معك.'],
            ].map(([number, title, description]) => (
              <div key={number} className="rounded-2xl border border-blue-100 bg-white p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 font-black text-white">{number}</span>
                <h3 className="mt-4 font-black text-slate-950">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="text-sm font-extrabold text-blue-700">أسئلة قبل الشراء</p>
            <h2 className="mt-3 text-2xl font-black text-slate-950 sm:text-3xl">
              أسئلة شائعة عن فلتر الجامبو للخزان
            </h2>
          </div>
          <div className="mt-8 space-y-3">
            {FAQS.map((item) => (
              <details key={item.question} className="group rounded-2xl border border-slate-200 bg-white p-5 open:border-blue-200 open:bg-blue-50/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-extrabold text-slate-900">
                  {item.question}
                  <ChevronDown className="h-5 w-5 shrink-0 text-blue-700" />
                </summary>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 text-white sm:px-6 lg:px-8 lg:pb-20">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 rounded-3xl bg-gradient-to-br from-blue-950 to-blue-700 p-7 text-center text-white sm:p-10 md:flex-row md:text-right">
          <div>
            <h2 className="text-2xl font-black sm:text-3xl">تحتاج مساعدة في اختيار الفلتر؟</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-blue-100">
              اسألنا عن فلتر ماء جامبو للخزان العلوي، والسعر والضمان، وتفاصيل التوصيل والتركيب في الرياض.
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
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-4 font-extrabold text-white transition hover:bg-emerald-600"
          >
            تواصل عبر واتساب
            <ArrowLeft className="h-5 w-5" />
          </a>
        </div>
      </section>
    </div>
  );
}
