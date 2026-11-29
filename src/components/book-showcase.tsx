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

const BOOK_COVER_SRC = "/assets/aistudio/______________________________a7b3b0be.png";

const bookThemes = [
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
];

const fullEssayParagraphs = [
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
];

export function BookShowcase() {
  const { locale } = useLocale();
  const isHindi = locale === "hi";
  const [open, setOpen] = useState(false);

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
      <div className="mx-auto w-full max-w-sm lg:mx-0">
        <div className="border border-border bg-card p-3 shadow-sm">
          <img
            src={BOOK_COVER_SRC}
            alt={textFor(
              locale,
              "अंतःसलिला: सामाजिक न्याय से PDA तक — शारदा राज की पुस्तक का आवरण",
              "Book cover of Antah Salila: Samajik Nyay Se PDA Tak by Sharda Raj",
            )}
            loading="lazy"
            className="aspect-[2/3] w-full object-cover"
          />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          {textFor(locale, "शारदा राज द्वारा लिखित पुस्तक", "Authored by Sharda Raj")}
        </p>
      </div>

      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          {textFor(locale, "पुस्तक परिचय", "Featured Book")}
        </p>
        <h2
          className={`text-3xl font-bold leading-tight sm:text-4xl ${isHindi ? "font-hindi" : ""}`}
        >
          {textFor(
            locale,
            "अंतःसलिला: सामाजिक न्याय से PDA तक",
            "Antah Salila: Samajik Nyay Se PDA Tak",
          )}
        </h2>
        <p className="mt-2 text-base font-medium text-muted-foreground sm:text-lg">
          {textFor(
            locale,
            "जाति, सत्ता और बराबरी वाले भारत की तलाश",
            "In Search of an India of Caste, Power and Equality",
          )}
        </p>

        <blockquote className="mt-7 border-l-2 border-primary pl-5">
          <p className={`text-lg font-semibold leading-8 ${isHindi ? "font-hindi" : ""}`}>
            {textFor(
              locale,
              "क्या राजनीतिक समानता वास्तव में सामाजिक समानता में बदल पाई है? लोकतंत्र में हर नागरिक का वोट बराबर है, लेकिन क्या हर नागरिक की आवाज भी उतनी ही प्रभावशाली है?",
              "Has political equality truly translated into social equality? In a democracy, every citizen's vote is equal—but is every citizen's voice equally influential?",
            )}
          </p>
        </blockquote>

        <p className="mt-6 text-base leading-7 text-muted-foreground">
          {textFor(
            locale,
            "यह पुस्तक भारतीय समाज और राजनीति के भीतर बहने वाली उन अदृश्य धाराओं को समझने का प्रयास है, जो जाति, वर्ग, पहचान, अवसर, वंचना, सम्मान और सत्ता से मिलकर बनती हैं। यह किसी एक राजनीतिक दल तक सीमित नहीं रहती, बल्कि राजनीति को समानता, प्रतिनिधित्व और जवाबदेही के सवालों पर परखती है।",
            "This book traces the unseen currents flowing beneath Indian society and politics—currents shaped by caste, class, identity, opportunity, deprivation, dignity and power. Rather than confining itself to any single party or ideology, it examines politics through the lens of equality, representation and accountability.",
          )}
        </p>

        <div className="mt-8 grid gap-5 border-t border-border pt-6 sm:grid-cols-3">
          {bookThemes.map((theme, index) => (
            <div key={theme.enTitle} className="space-y-2">
              <span className="text-xs font-semibold tabular-nums text-primary">0{index + 1}</span>
              <h3 className={`text-base font-bold ${isHindi ? "font-hindi" : ""}`}>
                {textFor(locale, theme.hiTitle, theme.enTitle)}
              </h3>
              <p className="text-sm leading-6 text-muted-foreground">
                {textFor(locale, theme.hiBody, theme.enBody)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-5 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className={`text-sm font-semibold text-foreground ${isHindi ? "font-hindi" : ""}`}>
            {textFor(
              locale,
              "“बराबरी अभी बाकी है। और जब तक बराबरी बाकी है, सामाजिक न्याय की यात्रा भी जारी रहेगी।”",
              "“Equality is still unfinished. And as long as equality remains unfinished, the journey of social justice will continue.”",
            )}
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={() => setOpen(true)}
            className="w-fit shrink-0 gap-2"
          >
            <BookOpen aria-hidden="true" className="size-4" />
            {textFor(locale, "पूरा पुस्तक परिचय पढ़ें", "Read Full Book Note")}
          </Button>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle className={isHindi ? "font-hindi text-2xl" : "text-2xl"}>
              {textFor(
                locale,
                "अंतःसलिला: सामाजिक न्याय से PDA तक",
                "Antah Salila: Samajik Nyay Se PDA Tak",
              )}
            </DialogTitle>
            <DialogDescription>
              {textFor(
                locale,
                "जाति, सत्ता और बराबरी वाले भारत की तलाश — शारदा राज",
                "In Search of an India of Caste, Power and Equality — by Sharda Raj",
              )}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 text-sm leading-7 text-foreground/90">
            {fullEssayParagraphs.map((para, idx) => (
              <p key={idx} className={isHindi ? "font-hindi text-base leading-7" : ""}>
                {textFor(locale, para.hi, para.en)}
              </p>
            ))}
            <p className="border-l-2 border-primary pl-4 font-semibold text-foreground">
              {textFor(
                locale,
                "बराबरी अभी बाकी है। और जब तक बराबरी बाकी है, सामाजिक न्याय की यात्रा भी जारी रहेगी।",
                "Equality is still unfinished. And as long as equality remains unfinished, the journey of social justice will continue.",
              )}
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
