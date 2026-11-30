import { useState } from "react";
import { BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { textFor, useLocale } from "@/components/locale-provider";

type BookId = "the-pasi" | "antah-salila";

interface BookTheme {
  hiTitle: string;
  enTitle: string;
  hiBody: string;
  enBody: string;
}

interface BookParagraph {
  hi: string;
  en: string;
}

interface BookEntry {
  id: BookId;
  coverSrc: string;
  coverAltHi: string;
  coverAltEn: string;
  eyebrowHi: string;
  eyebrowEn: string;
  titleHi: string;
  titleEn: string;
  subtitleHi: string;
  subtitleEn: string;
  creditHi: string;
  creditEn: string;
  quoteHi: string;
  quoteEn: string;
  summaryHi: string;
  summaryEn: string;
  themes: BookTheme[];
  closingHi: string;
  closingEn: string;
  buttonLabelHi: string;
  buttonLabelEn: string;
  dialogSubtitleHi: string;
  dialogSubtitleEn: string;
  fullEssayParagraphs: BookParagraph[];
  dialogClosingHi: string;
  dialogClosingEn: string;
}

const PUBLISHED_BOOKS: BookEntry[] = [
  {
    id: "the-pasi",
    coverSrc: "/assets/aistudio/The_Pasi__An_Indian_Portrait_f9c24d45.png",
    coverAltHi: "द पासी: भारत के एक मूलनिवासी समुदाय की मानवशास्त्रीय यात्रा — शारदा राज की पुस्तक का आवरण",
    coverAltEn:
      "Book cover of The Pasi: An Anthropological Journey of an Indigenous Community in India by Sharda Raj",
    eyebrowHi: "नई प्रकाशित पुस्तक • 2026",
    eyebrowEn: "New Release • 2026",
    titleHi: "द पासी",
    titleEn: "The Pasi",
    subtitleHi: "भारत के एक मूलनिवासी समुदाय की मानवशास्त्रीय यात्रा",
    subtitleEn: "An Anthropological Journey of an Indigenous Community in India",
    creditHi: "लेखिका: शारदा राज • अंग्रेजी अनुवाद: रवि राजवंशी",
    creditEn: "Authored by Sharda Raj • English Translation: Ravi Rajvanshi",
    quoteHi:
      "“इतिहास का प्रलेखन केवल सांस्कृतिक पहचान को सहेजने के लिए ही नहीं, बल्कि प्रबुद्ध जनविमर्श और भावी शोध को प्रोत्साहित करने के लिए भी आवश्यक है।”",
    quoteEn:
      "“Documenting underrepresented community histories is essential not only for preserving cultural identity, but also for encouraging informed public discourse and future research.”",
    summaryHi:
      "‘द पासी’ सामुदायिक इतिहास के संरक्षण, पहचान और सामाजिक रूपांतरण के प्रश्नों की पड़ताल तथा भारत में ऐतिहासिक प्रतिनिधित्व, गरिमा और सामाजिक समानता पर व्यापक विमर्श के प्रति शारदा राज की प्रतिबद्धता का प्रतीक है। यह पुस्तक मुख्यधारा के ऐतिहासिक आख्यानों में कम ध्यान पाने वाले समुदायों के जीवित अनुभवों, परंपराओं और भारतीय सभ्यता में उनके योगदान को सम्मानजनक और संतुलित दृष्टि से प्रस्तुत करती है।",
    summaryEn:
      "THE PASI represents Sharda Raj's commitment to preserving community history, examining questions of identity and social transformation, and contributing to a broader conversation about historical representation, dignity, and social equality in India. Grounded in the rich social history of Uttar Pradesh, it brings attention to lived experiences, traditions, and cultural heritage often overlooked in mainstream historical narratives.",
    themes: [
      {
        hiTitle: "ऐतिहासिक स्मृति और पहचान",
        enTitle: "Historical Memory & Identity",
        hiBody:
          "ऐतिहासिक स्मृति, सामाजिक संरचनाओं, जाति, संस्कृति और समकालीन भारतीय समाज के आपसी संबंधों को संवेदनशील व तथ्यपरक दृष्टि से समझना।",
        enBody:
          "Examining the relationship between historical memory, social structures, caste, culture, and contemporary Indian society through grounded documentation.",
      },
      {
        hiTitle: "सांस्कृतिक विरासत और सामाजिक रूपांतरण",
        enTitle: "Cultural Heritage & Transformation",
        hiBody:
          "समुदाय की ऐतिहासिक यात्रा, सांस्कृतिक परंपराओं, सामाजिक परिवर्तनों तथा भारतीय सभ्यता के व्यापक ढाँचे में उसके स्थान की पड़ताल।",
        enBody:
          "Exploring the community's historical journey, cultural traditions, social transformations, and enduring place within the broader framework of Indian civilization.",
      },
      {
        hiTitle: "गरिमा, प्रतिनिधित्व और भावी शोध",
        enTitle: "Dignity, Representation & Research",
        hiBody:
          "संतुलित व्याख्या, विविध दृष्टिकोणों के सम्मान और कम प्रतिनिधित्व वाले इतिहास की व्यापक स्वीकृति के माध्यम से बौद्धिक सशक्तिकरण को बढ़ावा।",
        enBody:
          "Approaching community history with dignity, balanced interpretation, and respect for diverse perspectives to encourage informed discourse and future scholarship.",
      },
    ],
    closingHi: "“ऐतिहासिक प्रलेखन सामाजिक जागरूकता और बौद्धिक सशक्तिकरण का एक महत्वपूर्ण माध्यम है।”",
    closingEn:
      "“Historical documentation is an important instrument of social awareness and intellectual empowerment.”",
    buttonLabelHi: "पुस्तक एवं लेखिका परिचय पढ़ें",
    buttonLabelEn: "Read Book & Author Note",
    dialogSubtitleHi:
      "भारत के एक मूलनिवासी समुदाय की मानवशास्त्रीय यात्रा — शारदा राज (अंग्रेजी अनुवाद: रवि राजवंशी)",
    dialogSubtitleEn:
      "An Anthropological Journey of an Indigenous Community in India — by Sharda Raj (English Translation: Ravi Rajvanshi)",
    fullEssayParagraphs: [
      {
        hi: "शारदा राज एक समाजसेवी, लेखिका और सार्वजनिक व्यक्तित्व हैं, जिनका कार्य सामाजिक न्याय, सामुदायिक विकास तथा भारतीय समाज के ऐतिहासिक रूप से वंचित वर्गों के उत्थान से गहराई से जुड़ा रहा है। वे उत्तर प्रदेश अनुसूचित जाति एवं जनजाति आयोग की पूर्व सदस्य रही हैं, जहाँ उनकी सार्वजनिक सहभागिता सामाजिक प्रतिनिधित्व, समानता और संवैधानिक मूल्यों के प्रति दीर्घकालिक प्रतिबद्धता को दर्शाती है।",
        en: "Sharda Raj is a social worker, writer, and public figure whose work has been closely associated with social justice, community development, and the advancement of historically marginalized sections of Indian society. She is a former Member of the Uttar Pradesh Scheduled Castes and Scheduled Tribes Commission, where her public engagement reflected a longstanding commitment to social representation, equality, and constitutional values.",
      },
      {
        hi: "वंचित समुदायों के इतिहास, पहचान और सांस्कृतिक विरासत में गहरी रुचि रखने वाली शारदा राज ऐतिहासिक प्रलेखन को सामाजिक जागरूकता और बौद्धिक सशक्तिकरण के एक महत्वपूर्ण माध्यम के रूप में देखती हैं। सामुदायिक मुद्दों से उनके सक्रिय जुड़ाव ने ऐतिहासिक स्मृति, सामाजिक संरचनाओं, जाति, संस्कृति और समकालीन भारतीय समाज के आपसी संबंधों पर उनकी दृष्टि को समृद्ध किया है।",
        en: "With a deep interest in the history, identity, and cultural heritage of marginalized communities, Sharda Raj views historical documentation as an important instrument of social awareness and intellectual empowerment. Her engagement with community issues has shaped her perspective on the relationship between historical memory, social structures, caste, culture, and contemporary Indian society.",
      },
      {
        hi: "समृद्ध और जटिल सामाजिक इतिहास वाले प्रदेश उत्तर प्रदेश से आने के कारण, उनके लेखन में उन समुदायों के जीवित अनुभवों, परंपराओं और आकांक्षाओं की जमीनी समझ दिखाई देती है जिनके योगदान को मुख्यधारा के ऐतिहासिक आख्यानों में प्रायः सीमित स्थान मिला है। उनका मानना है कि ऐसे इतिहास का प्रलेखन न केवल सांस्कृतिक पहचान को सहेजने के लिए, बल्कि प्रबुद्ध जनसंवाद और भावी शोध को प्रोत्साहित करने के लिए भी अत्यंत आवश्यक है।",
        en: "Coming from Uttar Pradesh, a region with a rich and complex social history, she brings a grounded understanding of the lived experiences, traditions, and aspirations of communities whose contributions have often received limited attention in mainstream historical narratives. She believes that documenting these histories is essential not only for preserving cultural identity but also for encouraging informed public discourse and future research.",
      },
      {
        hi: "उनका लेखन समुदायों की ऐतिहासिक यात्रा, उनके सामाजिक रूपांतरण, सांस्कृतिक परंपराओं और भारतीय सभ्यता के व्यापक ढाँचे में उनके स्थान को खोजने की रुचि को प्रतिबिंबित करता है। वे इन विषयों को गरिमा, ऐतिहासिक जागरूकता, संतुलित व्याख्या और विविध दृष्टिकोणों के सम्मान के साथ प्रस्तुत करती हैं।",
        en: "Her writing reflects an interest in exploring the historical journey of communities, their social transformations, cultural traditions, and place within the broader framework of Indian civilization. She approaches these subjects with an emphasis on dignity, historical awareness, balanced interpretation, and respect for diverse perspectives.",
      },
      {
        hi: "अपने कार्य के माध्यम से शारदा राज कम प्रतिनिधित्व वाले इतिहास को अधिक व्यापक पहचान दिलाने और भारत के विविध सामाजिक एवं सांस्कृतिक ताने-बाने की गहरी समझ को बढ़ावा देने का प्रयास करती हैं।",
        en: "Through her work, Sharda Raj seeks to encourage greater recognition of underrepresented histories and promote a deeper understanding of India's diverse social and cultural fabric.",
      },
    ],
    dialogClosingHi:
      "‘द पासी’ सामुदायिक इतिहास के संरक्षण, पहचान व सामाजिक रूपांतरण के प्रश्नों की पड़ताल तथा भारत में ऐतिहासिक प्रतिनिधित्व, गरिमा और सामाजिक समानता पर व्यापक संवाद में योगदान के प्रति उनकी प्रतिबद्धता का प्रतीक है।",
    dialogClosingEn:
      "THE PASI represents her commitment to preserving community history, examining questions of identity and social transformation, and contributing to a broader conversation about historical representation, dignity, and social equality in India.",
  },
  {
    id: "antah-salila",
    coverSrc: "/assets/aistudio/______________________________a7b3b0be.png",
    coverAltHi: "अंतःसलिला: सामाजिक न्याय से PDA तक — शारदा राज की पुस्तक का आवरण",
    coverAltEn: "Book cover of Antah Salila: Samajik Nyay Se PDA Tak by Sharda Raj",
    eyebrowHi: "प्रकाशित पुस्तक • 2026",
    eyebrowEn: "Published Book • 2026",
    titleHi: "अंतःसलिला: सामाजिक न्याय से PDA तक",
    titleEn: "Antah Salila: Samajik Nyay Se PDA Tak",
    subtitleHi: "जाति, सत्ता और बराबरी वाले भारत की तलाश",
    subtitleEn: "In Search of an India of Caste, Power and Equality",
    creditHi: "शारदा राज द्वारा लिखित पुस्तक",
    creditEn: "Authored by Sharda Raj",
    quoteHi:
      "क्या राजनीतिक समानता वास्तव में सामाजिक समानता में बदल पाई है? लोकतंत्र में हर नागरिक का वोट बराबर है, लेकिन क्या हर नागरिक की आवाज भी उतनी ही प्रभावशाली है?",
    quoteEn:
      "Has political equality truly translated into social equality? In a democracy, every citizen's vote is equal—but is every citizen's voice equally influential?",
    summaryHi:
      "यह पुस्तक भारतीय समाज और राजनीति के भीतर बहने वाली उन अदृश्य धाराओं को समझने का प्रयास है, जो जाति, वर्ग, पहचान, अवसर, वंचना, सम्मान और सत्ता से मिलकर बनती हैं। यह किसी एक राजनीतिक दल तक सीमित नहीं रहती, बल्कि राजनीति को समानता, प्रतिनिधित्व और जवाबदेही के सवालों पर परखती है।",
    summaryEn:
      "This book traces the unseen currents flowing beneath Indian society and politics—currents shaped by caste, class, identity, opportunity, deprivation, dignity and power. Rather than confining itself to any single party or ideology, it examines politics through the lens of equality, representation and accountability.",
    themes: [
      {
        hiTitle: "संविधान, आरक्षण और बदलता समाज",
        enTitle: "Constitution, Representation & Changing Society",
        hiBody:
          "संविधान के समानता के वादे और प्रतिनिधित्व की आवश्यकता से शुरू होकर यह पुस्तक जाति के बदलते स्वरूप, गांव से महानगर तक सामाजिक संबंधों, शिक्षा, रोजगार और दलित मध्यवर्ग के उभार को सामने रखती है।",
        enBody:
          "Beginning with the Constitution's promise of equality and the necessity of reservation and representation, the book examines the changing forms of caste, social relations from villages to cities, education, employment and the emergence of the Dalit middle class.",
      },
      {
        hiTitle: "राजनीति, संस्थाएँ और आदिवासी प्रश्न",
        enTitle: "Politics, Institutions & Adivasi Realities",
        hiBody:
          "दलित राजनीति के विकास, प्रतीकों व वास्तविक सत्ता के संबंध और प्रमुख राजनीतिक धाराओं की भूमिका को परखते हुए यह कानून, प्रशासन, न्याय तक पहुंच और आदिवासी समुदायों की जमीन, जंगल व विस्थापन की चुनौतियों को समझती है।",
        enBody:
          "Tracing the evolution of Dalit politics, the gap between political symbols and real power, and the roles of major political traditions, it explores unequal access to law and justice alongside Adivasi struggles over land, forests, displacement and representation.",
      },
      {
        hiTitle: "PDA और 2047 के भारत की दृष्टि",
        enTitle: "PDA & Social Justice Toward 2047",
        hiBody:
          "PDA (पिछड़ा, दलित और अल्पसंख्यक) को केवल चुनावी अवधारणा नहीं, बल्कि सामाजिक भागीदारी और निर्णय लेने की शक्ति के रूप में देखते हुए अंतिम भाग सम्मान, महिला भागीदारी, डिजिटल समानता और 2047 के भारत की संभावनाओं पर विचार करता है।",
        enBody:
          "Approaching PDA (Backward Classes, Dalits and Minorities) not merely as an electoral idea but as a framework for democratic participation and decision-making power, the final part reflects on dignity, women's political participation, digital equality and social justice in India by 2047.",
      },
    ],
    closingHi: "“बराबरी अभी बाकी है। और जब तक बराबरी बाकी है, सामाजिक न्याय की यात्रा भी जारी रहेगी।”",
    closingEn:
      "“Equality is still unfinished. And as long as equality remains unfinished, the journey of social justice will continue.”",
    buttonLabelHi: "पूरा पुस्तक परिचय पढ़ें",
    buttonLabelEn: "Read Full Book Note",
    dialogSubtitleHi: "जाति, सत्ता और बराबरी वाले भारत की तलाश — शारदा राज",
    dialogSubtitleEn: "In Search of an India of Caste, Power and Equality — by Sharda Raj",
    fullEssayParagraphs: [
      {
        hi: "भारत दुनिया का सबसे बड़ा लोकतंत्र है। हमारा संविधान प्रत्येक नागरिक को समानता, स्वतंत्रता और न्याय का अधिकार देता है। फिर भी भारतीय समाज में जाति, सामाजिक भेदभाव, अवसरों की असमानता और सत्ता में हिस्सेदारी के सवाल आज भी प्रासंगिक हैं।",
        en: "India is the world's largest democracy. Our Constitution guarantees every citizen the right to equality, liberty and justice. Yet in Indian society, questions of caste, social discrimination, unequal opportunity and a share in power remain urgent today.",
      },
      {
        hi: "शारदा राज की पुस्तक अंतःसलिला: सामाजिक न्याय से PDA तक इन्हीं सवालों की पड़ताल करती है। यह भारतीय समाज और राजनीति के भीतर बहने वाली उन अदृश्य धाराओं को समझने का प्रयास है, जो जाति, वर्ग, पहचान, अवसर, वंचना, सम्मान और सत्ता से मिलकर बनती हैं।",
        en: "Sharda Raj's book Antah Salila: Samajik Nyay Se PDA Tak examines these very questions. It seeks to understand the unseen currents flowing within Indian society and politics—currents formed by caste, class, identity, opportunity, deprivation, dignity and power.",
      },
      {
        hi: "पुस्तक की शुरुआत संविधान के समानता के वादे और आरक्षण तथा प्रतिनिधित्व की आवश्यकता से होती है। इसके बाद यह जाति के बदलते स्वरूप, गांव से महानगर तक सामाजिक संबंधों, शिक्षा, रोजगार और दलित मध्यवर्ग के उभार जैसे विषयों को सामने रखती है।",
        en: "The book opens with the constitutional promise of equality and the necessity of reservation and representation. It then addresses the changing contours of caste, social relations from villages to metropolises, education, employment and the rise of the Dalit middle class.",
      },
      {
        hi: "आगे पुस्तक दलित राजनीति के विकास, राजनीतिक प्रतीकों और वास्तविक सत्ता के संबंध, तथा भाजपा, समाजवादी राजनीति और कांग्रेस की सामाजिक न्याय संबंधी भूमिकाओं पर विचार करती है। यह किसी एक राजनीतिक दल या विचारधारा तक सीमित नहीं रहती, बल्कि राजनीति को समानता, प्रतिनिधित्व और जवाबदेही के सवालों पर परखने का आग्रह करती है।",
        en: "Further along, the book examines the evolution of Dalit politics, the relationship between political symbols and actual power, and the social-justice roles of the BJP, socialist politics and the Congress. Rather than confining itself to any single party or ideology, it urges that politics be measured against equality, representation and accountability.",
      },
      {
        hi: "कानून, आयोग, प्रशासन और न्याय तक पहुंच की असमानता के साथ-साथ पुस्तक आदिवासी समुदायों के सामने मौजूद जमीन, जंगल, विस्थापन, विकास और राजनीतिक प्रतिनिधित्व की चुनौतियों को भी समझती है।",
        en: "Alongside unequal access to law, commissions, administration and justice, the book engages with the challenges facing Adivasi communities around land, forests, displacement, development and political representation.",
      },
      {
        hi: "PDA — पिछड़ा, दलित और अल्पसंख्यक — इस विमर्श में केवल एक चुनावी अवधारणा नहीं, बल्कि सामाजिक भागीदारी, निर्णय लेने की शक्ति और लोकतांत्रिक हिस्सेदारी से जुड़े व्यापक प्रश्नों का माध्यम बनकर सामने आता है।",
        en: "PDA—Backward Classes, Dalits and Minorities—emerges in this discourse not merely as an electoral concept, but as a lens for broader questions of social participation, decision-making power and democratic share.",
      },
      {
        hi: "पुस्तक का अंतिम हिस्सा भविष्य की ओर देखता है। इसमें केवल प्रतिनिधित्व नहीं, बल्कि सम्मान, सामाजिक सुरक्षा, महिलाओं की राजनीतिक भागीदारी, डिजिटल समानता और 2047 के भारत में सामाजिक न्याय की संभावनाओं पर विचार किया गया है।",
        en: "The closing section looks toward the future—reflecting not just on representation, but on dignity, social security, women's political participation, digital equality and the possibilities for social justice in India by 2047.",
      },
      {
        hi: "अंतःसलिला किसी आसान निष्कर्ष या तैयार राजनीतिक उत्तर का दावा नहीं करती। यह पाठक को इतिहास, संविधान, राजनीति और समाज के बीच संबंधों पर सोचने के लिए आमंत्रित करती है। क्योंकि लोकतंत्र केवल सत्ता बदलने का नाम नहीं है। उसकी वास्तविक सफलता इस बात में है कि समाज का हर व्यक्ति सम्मान के साथ जी सके, अवसरों में भागीदार बने और अपने भविष्य से जुड़े फैसलों में उसकी आवाज सुनी जाए।",
        en: "Antah Salila claims no easy conclusions or ready-made political answers. It invites the reader to think deeply about the links between history, the Constitution, politics and society. For democracy is not merely the changing of power—its true success lies in every person living with dignity, sharing in opportunity and having their voice heard in decisions about their future.",
      },
    ],
    dialogClosingHi:
      "बराबरी अभी बाकी है। और जब तक बराबरी बाकी है, सामाजिक न्याय की यात्रा भी जारी रहेगी।",
    dialogClosingEn:
      "Equality is still unfinished. And as long as equality remains unfinished, the journey of social justice will continue.",
  },
];

export function BookShowcase() {
  const { locale } = useLocale();
  const isHindi = locale === "hi";
  const [activeBookId, setActiveBookId] = useState<BookId | null>(null);
  const activeBook = PUBLISHED_BOOKS.find((book) => book.id === activeBookId) ?? null;

  return (
    <div className="space-y-16 lg:space-y-20">
      <div className="max-w-2xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          {textFor(locale, "प्रकाशित पुस्तकें", "Published Books")}
        </p>
        <h2
          className={`text-3xl font-bold leading-tight sm:text-4xl ${isHindi ? "font-hindi" : ""}`}
        >
          {textFor(
            locale,
            "सामाजिक न्याय, इतिहास और पहचान पर लेखन",
            "Writing on Social Justice, History & Community Identity",
          )}
        </h2>
      </div>

      {PUBLISHED_BOOKS.map((book, bookIndex) => (
        <article
          key={book.id}
          className={`grid items-start gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16 ${
            bookIndex > 0 ? "border-t border-border pt-14 lg:pt-16" : ""
          }`}
        >
          <div className="mx-auto w-full max-w-sm lg:mx-0">
            <div className="border border-border bg-card p-3 shadow-sm">
              <img
                src={book.coverSrc}
                alt={textFor(locale, book.coverAltHi, book.coverAltEn)}
                loading="lazy"
                className="aspect-[2/3] w-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              {textFor(locale, book.creditHi, book.creditEn)}
            </p>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              {textFor(locale, book.eyebrowHi, book.eyebrowEn)}
            </p>
            <h3
              className={`text-3xl font-bold leading-tight sm:text-4xl ${isHindi ? "font-hindi" : ""}`}
            >
              {textFor(locale, book.titleHi, book.titleEn)}
            </h3>
            <p className="mt-2 text-base font-medium text-muted-foreground sm:text-lg">
              {textFor(locale, book.subtitleHi, book.subtitleEn)}
            </p>

            <blockquote className="mt-7 border-l-2 border-primary pl-5">
              <p className={`text-lg font-semibold leading-8 ${isHindi ? "font-hindi" : ""}`}>
                {textFor(locale, book.quoteHi, book.quoteEn)}
              </p>
            </blockquote>

            <p className="mt-6 text-base leading-7 text-muted-foreground">
              {textFor(locale, book.summaryHi, book.summaryEn)}
            </p>

            <div className="mt-8 grid gap-5 border-t border-border pt-6 sm:grid-cols-3">
              {book.themes.map((theme, index) => (
                <div key={theme.enTitle} className="space-y-2">
                  <span className="text-xs font-semibold tabular-nums text-primary">
                    0{index + 1}
                  </span>
                  <h4 className={`text-base font-bold ${isHindi ? "font-hindi" : ""}`}>
                    {textFor(locale, theme.hiTitle, theme.enTitle)}
                  </h4>
                  <p className="text-sm leading-6 text-muted-foreground">
                    {textFor(locale, theme.hiBody, theme.enBody)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-5 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className={`text-sm font-semibold text-foreground ${isHindi ? "font-hindi" : ""}`}>
                {textFor(locale, book.closingHi, book.closingEn)}
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={() => setActiveBookId(book.id)}
                className="w-fit shrink-0 gap-2"
              >
                <BookOpen aria-hidden="true" className="size-4" />
                {textFor(locale, book.buttonLabelHi, book.buttonLabelEn)}
              </Button>
            </div>
          </div>
        </article>
      ))}

      <Dialog open={activeBook !== null} onOpenChange={(open) => !open && setActiveBookId(null)}>
        {activeBook && (
          <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto">
            <DialogHeader>
              <DialogTitle className={isHindi ? "font-hindi text-2xl" : "text-2xl"}>
                {textFor(locale, activeBook.titleHi, activeBook.titleEn)}
              </DialogTitle>
              <DialogDescription>
                {textFor(locale, activeBook.dialogSubtitleHi, activeBook.dialogSubtitleEn)}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 text-sm leading-7 text-foreground/90">
              {activeBook.fullEssayParagraphs.map((para, idx) => (
                <p key={idx} className={isHindi ? "font-hindi text-base leading-7" : ""}>
                  {textFor(locale, para.hi, para.en)}
                </p>
              ))}
              <p className="border-l-2 border-primary pl-4 font-semibold text-foreground">
                {textFor(locale, activeBook.dialogClosingHi, activeBook.dialogClosingEn)}
              </p>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
