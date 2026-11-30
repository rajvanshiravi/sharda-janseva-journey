export interface NewsItem {
  id: string;
  slug: string;
  category: string;
  status: string;
  language: string;
  author: string;
  featured_image: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  title_en: string;
  title_hi: string;
  excerpt_en: string;
  excerpt_hi: string;
  content_en: string;
  content_hi: string;
  seo_title_en: string | null;
  seo_title_hi: string | null;
  seo_description_en: string | null;
  seo_description_hi: string | null;
}

export interface PublicStatementItem {
  id: string;
  published: boolean;
  published_at: string | null;
  updated_at: string;
  title_en: string;
  title_hi: string;
  content_en: string;
  content_hi: string;
}

export interface TimelineItem {
  id: string;
  year: string;
  display_order: number;
  published: boolean;
  image_url: string | null;
  created_at: string;
  updated_at: string;
  title_en: string;
  title_hi: string;
  description_en: string;
  description_hi: string;
}

export interface GalleryItem {
  id: string;
  category: string;
  media_type: string;
  image_url: string | null;
  video_url: string | null;
  alt_text_en: string;
  alt_text_hi: string;
  title_en: string;
  title_hi: string;
  description_en: string;
  description_hi: string;
  event_date: string | null;
  display_order: number;
  published: boolean;
}

export interface EventItem {
  id: string;
  category: string;
  title_en: string;
  title_hi: string;
  description_en: string;
  description_hi: string;
  event_date: string | null;
  featured_image: string | null;
  location: string;
  published: boolean;
}

export interface InitiativeItem {
  id: string;
  title_en: string;
  title_hi: string;
  description_en: string;
  description_hi: string;
  image_url: string | null;
  display_order: number;
  published: boolean;
}

export const SEEDED_NEWS_ITEMS: NewsItem[] = [
  {
    id: "pr-00-the-pasi-book-release",
    slug: "official-press-release-the-pasi-book-by-sharda-raj",
    category: "press-releases",
    status: "published",
    language: "bilingual",
    author: "Office of Sharda Raj",
    featured_image: null,
    published_at: "2026-11-30T10:00:00.000Z",
    created_at: "2026-11-30T10:00:00.000Z",
    updated_at: "2026-11-30T10:00:00.000Z",
    title_en:
      "Press Release: Sharda Raj Announces New Book 'The Pasi: An Anthropological Journey of an Indigenous Community in India'",
    title_hi:
      "प्रेस विज्ञप्ति: शारदा राज की नई पुस्तक 'द पासी: भारत के एक मूलनिवासी समुदाय की मानवशास्त्रीय यात्रा' का आधिकारिक परिचय",
    excerpt_en:
      "Social worker, writer and former UP SC/ST Commission Member Sharda Raj presents her new book 'The Pasi' (English translation by Ravi Rajvanshi), dedicated to preserving community history, cultural heritage and historical representation in India.",
    excerpt_hi:
      "समाजसेवी, लेखिका और उत्तर प्रदेश अनुसूचित जाति एवं जनजाति आयोग की पूर्व सदस्य शारदा राज की नई पुस्तक 'द पासी' (अंग्रेजी अनुवाद: रवि राजवंशी) सामुदायिक इतिहास के संरक्षण, सांस्कृतिक विरासत और ऐतिहासिक प्रतिनिधित्व को समर्पित है।",
    content_en: `Shahjahanpur, Uttar Pradesh — Social worker, writer and public figure Sharda Raj has announced her new book, "The Pasi: An Anthropological Journey of an Indigenous Community in India", with English translation by Ravi Rajvanshi. Following her earlier work "Antah Salila: Samajik Nyay Se PDA Tak", this new book marks a significant addition to her writing on social history, cultural heritage and historical representation in India.

A former Member of the Uttar Pradesh Scheduled Castes and Scheduled Tribes Commission, Sharda Raj has long been associated with social justice, community development and the advancement of historically marginalized sections of Indian society. Viewing historical documentation as a vital instrument of social awareness and intellectual empowerment, she brings a grounded perspective shaped by the rich and complex social history of Uttar Pradesh.

"THE PASI" reflects her commitment to preserving community history, examining questions of identity and social transformation, and encouraging informed public discourse and future research on communities whose lived experiences, traditions and contributions have often received limited attention in mainstream historical narratives.

Exploring the community's historical journey, cultural traditions, social transformations and enduring place within the broader framework of Indian civilization, the book approaches its subject with dignity, historical awareness, balanced interpretation and respect for diverse perspectives.

Readers, scholars, media representatives and institutions wishing to connect regarding the book or share correspondence may write to contact@shardaraj.in or send mail to Village Baniyani, P.O. Jewan, Powayan, Shahjahanpur, Uttar Pradesh 242401.`,
    content_hi: `शाहजहाँपुर, उत्तर प्रदेश — समाजसेवी, लेखिका एवं सार्वजनिक व्यक्तित्व शारदा राज ने अपनी नई पुस्तक "द पासी: भारत के एक मूलनिवासी समुदाय की मानवशास्त्रीय यात्रा" (अंग्रेजी अनुवाद: रवि राजवंशी) के प्रकाशन और उद्देश्य पर आधिकारिक प्रेस विज्ञप्ति जारी की है। उनकी पूर्व पुस्तक "अंतःसलिला: सामाजिक न्याय से PDA तक" के बाद यह कृति भारत के सामाजिक इतिहास, सांस्कृतिक विरासत और ऐतिहासिक प्रतिनिधित्व पर उनके लेखन का एक महत्वपूर्ण विस्तार है।

उत्तर प्रदेश अनुसूचित जाति एवं जनजाति आयोग की पूर्व सदस्य रहीं शारदा राज का कार्य लंबे समय से सामाजिक न्याय, सामुदायिक विकास और भारतीय समाज के ऐतिहासिक रूप से वंचित वर्गों के उत्थान से जुड़ा रहा है। वे ऐतिहासिक प्रलेखन को सामाजिक जागरूकता और बौद्धिक सशक्तिकरण का एक आवश्यक माध्यम मानती हैं।

समृद्ध और जटिल सामाजिक इतिहास वाले प्रदेश उत्तर प्रदेश से आने के कारण, उनके लेखन में उन समुदायों के जीवित अनुभवों, परंपराओं और आकांक्षाओं की गहरी जमीनी समझ झलकती है जिनके योगदान को मुख्यधारा के ऐतिहासिक आख्यानों में प्रायः सीमित स्थान मिला है।

"द पासी" सामुदायिक इतिहास को सहेजने, पहचान और सामाजिक रूपांतरण के प्रश्नों की पड़ताल करने तथा भारतीय सभ्यता के व्यापक ढाँचे में समुदाय की ऐतिहासिक यात्रा और सांस्कृतिक परंपराओं को गरिमा, संतुलित व्याख्या और विविध दृष्टिकोणों के सम्मान के साथ सामने रखने का प्रयास है। इसका उद्देश्य प्रबुद्ध जनसंवाद और भावी शोध को प्रोत्साहित करना है।

पुस्तक से जुड़े संवाद, मीडिया संपर्क और पत्राचार के लिए पाठक, शोधकर्ता एवं संस्थान आधिकारिक ईमेल contact@shardaraj.in अथवा ग्राम बनियानी, पो. जेवां, पुवायाँ, शाहजहाँपुर, उत्तर प्रदेश 242401 पते पर संपर्क कर सकते हैं।`,
    seo_title_en:
      "Press Release: Sharda Raj Announces New Book 'The Pasi: An Anthropological Journey of an Indigenous Community in India'",
    seo_title_hi:
      "प्रेस विज्ञप्ति: शारदा राज की नई पुस्तक 'द पासी' — सामुदायिक इतिहास और सांस्कृतिक विरासत पर लेखन",
    seo_description_en:
      "Official press release announcing Sharda Raj's new book The Pasi: An Anthropological Journey of an Indigenous Community in India (English translation by Ravi Rajvanshi).",
    seo_description_hi:
      "शारदा राज की नई पुस्तक 'द पासी' (अंग्रेजी अनुवाद: रवि राजवंशी) के प्रकाशन पर आधिकारिक प्रेस विज्ञप्ति।",
  },
  {
    id: "pr-01-antah-salila-release",
    slug: "official-release-note-antah-salila-samajik-nyay-se-pda-tak",
    category: "press-releases",
    status: "published",
    language: "bilingual",
    author: "Office of Sharda Raj",
    featured_image: null,
    published_at: "2026-11-26T10:00:00.000Z",
    created_at: "2026-11-26T10:00:00.000Z",
    updated_at: "2026-11-26T10:00:00.000Z",
    title_en:
      "Press Release: Official Note on Sharda Raj's Book 'Antah Salila: Samajik Nyay Se PDA Tak'",
    title_hi:
      "प्रेस विज्ञप्ति: शारदा राज की पुस्तक 'अंतःसलिला: सामाजिक न्याय से PDA तक' पर आधिकारिक विज्ञप्ति",
    excerpt_en:
      "Sharda Raj's book examines the unseen currents of caste, class, identity, dignity and power in Indian democracy—inviting a grounded national dialogue toward equality by 2047.",
    excerpt_hi:
      "शारदा राज की पुस्तक भारतीय लोकतंत्र में जाति, वर्ग, पहचान, सम्मान और सत्ता की अदृश्य धाराओं की पड़ताल करती है और 2047 तक बराबरी के भारत के लिए गंभीर संवाद का आह्वान करती है।",
    content_en: `Shahjahanpur, Uttar Pradesh — Author and public leader Sharda Raj has shared an official thematic note on her book, "Antah Salila: Samajik Nyay Se PDA Tak" (In Search of an India of Caste, Power and Equality), inviting readers, educators, students and civic participants to engage with questions of constitutional equality and substantive representation.

While the Constitution of India guarantees every citizen equality, liberty and justice, the book asks a foundational democratic question: has political equality truly translated into social equality, and is every citizen's voice equally heard in public decision-making?

Opening with the constitutional promise of equality and the necessity of reservation and representation, Antah Salila examines the evolving nature of caste, social relations from villages to metropolises, access to education and employment, and the emergence of the Dalit middle class.

The book further studies the journey of Dalit politics, the gap between political symbols and actual institutional power, unequal access to law, commissions and administration, and the struggles of Adivasi communities over land, forests, displacement and representation. Framing PDA—Backward Classes, Dalits and Minorities—not merely as an electoral idea but as a broader democratic principle of participation and dignity, the closing chapters reflect on women's political leadership, social security, digital equality and social justice toward 2047.

Readers, media representatives and institutions may send correspondence to the official office email at contact@shardaraj.in or write to Village Baniyani, P.O. Jewan, Powayan, Shahjahanpur, Uttar Pradesh 242401.`,
    content_hi: `शाहजहाँपुर, उत्तर प्रदेश — लेखिका और सार्वजनिक नेतृत्व से जुड़ी शारदा राज ने अपनी पुस्तक "अंतःसलिला: सामाजिक न्याय से PDA तक" (जाति, सत्ता और बराबरी वाले भारत की तलाश) के विषय-वस्तु और उद्देश्य पर आधिकारिक प्रेस विज्ञप्ति जारी कर पाठकों, विद्यार्थियों, शोधकर्ताओं और नागरिकों से संवैधानिक समानता तथा वास्तविक प्रतिनिधित्व पर सार्थक संवाद में जुड़ने का आग्रह किया है।

भारत का संविधान प्रत्येक नागरिक को समानता, स्वतंत्रता और न्याय का अधिकार देता है। इसके बावजूद पुस्तक एक बुनियादी प्रश्न सामने रखती है: क्या राजनीतिक समानता वास्तव में सामाजिक समानता में बदल पाई है, और क्या लोकतंत्र में हर नागरिक की आवाज उतनी ही प्रभावशाली हो सकी है?

संविधान के समानता के वादे और आरक्षण तथा प्रतिनिधित्व की आवश्यकता से शुरू होकर अंतःसलिला जाति के बदलते स्वरूप, गांव से महानगर तक सामाजिक संबंधों, शिक्षा, रोजगार और दलित मध्यवर्ग के उभार जैसे विषयों का विश्लेषण करती है।

पुस्तक दलित राजनीति के विकास, राजनीतिक प्रतीकों व वास्तविक सत्ता के अंतर, कानून व प्रशासन तक पहुँच की असमानता तथा आदिवासी समुदायों के सामने मौजूद जमीन, जंगल, विस्थापन और प्रतिनिधित्व के प्रश्नों को भी समझती है। PDA—पिछड़ा, दलित और अल्पसंख्यक—को केवल चुनावी अवधारणा नहीं बल्कि लोकतांत्रिक हिस्सेदारी और निर्णय लेने की शक्ति के रूप में देखते हुए अंतिम अध्याय महिलाओं की राजनीतिक भागीदारी, सामाजिक सुरक्षा, डिजिटल समानता और 2047 के भारत में सामाजिक न्याय की संभावनाओं पर विचार करते हैं।

पाठक, मीडिया प्रतिनिधि और संस्थान पत्राचार के लिए आधिकारिक ईमेल contact@shardaraj.in अथवा ग्राम बनियानी, पो. जेवां, पुवायाँ, शाहजहाँपुर, उत्तर प्रदेश 242401 पते पर संपर्क कर सकते हैं।`,
    seo_title_en: "Official Press Release: Antah Salila: Samajik Nyay Se PDA Tak by Sharda Raj",
    seo_title_hi: "प्रेस विज्ञप्ति: अंतःसलिला: सामाजिक न्याय से PDA तक — शारदा राज",
    seo_description_en:
      "Official press release introducing Sharda Raj's book Antah Salila: Samajik Nyay Se PDA Tak and its themes of constitutional equality and social justice.",
    seo_description_hi:
      "शारदा राज की पुस्तक अंतःसलिला: सामाजिक न्याय से PDA तक पर आधिकारिक प्रेस विज्ञप्ति।",
  },
  {
    id: "ps-01-political-equality-dignity",
    slug: "statement-political-equality-and-everyday-social-dignity",
    category: "public-statements",
    status: "published",
    language: "bilingual",
    author: "Sharda Raj",
    featured_image: null,
    published_at: "2026-11-24T09:30:00.000Z",
    created_at: "2026-11-24T09:30:00.000Z",
    updated_at: "2026-11-24T09:30:00.000Z",
    title_en: "Public Statement: Political Equality Must Translate into Everyday Social Dignity",
    title_hi: "सार्वजनिक वक्तव्य: राजनीतिक समानता को दैनिक सामाजिक सम्मान में बदलना आवश्यक है",
    excerpt_en:
      "Democracy succeeds not solely when governments change, but when every person lives with dignity, shares in opportunity and has a voice in decisions shaping their future.",
    excerpt_hi:
      "लोकतंत्र केवल सत्ता बदलने का नाम नहीं है; उसकी वास्तविक सफलता तब है जब समाज का हर व्यक्ति सम्मान के साथ जी सके और अपने भविष्य से जुड़े फैसलों में भागीदार बने।",
    content_en: `In a constitutional democracy, every citizen's vote carries equal weight. That promise is one of the greatest achievements of our republic. Yet an honest engagement with Indian society requires us to ask whether every citizen's voice carries equal dignity and influence in everyday social and institutional life.

Democracy cannot be reduced solely to electoral arithmetic or the changing of governments. Its true measure lies in whether families across villages and cities can access quality education, fair employment, responsive administration and respectful treatment without facing barriers of caste or discrimination.

Public life must be anchored in accountability rather than empty symbolism. When we listen directly to citizens—especially those who have remained on the margins of decision-making—we strengthen both social harmony and constitutional governance.`,
    content_hi: `संवैधानिक लोकतंत्र में प्रत्येक नागरिक का मत समान मूल्य रखता है, और यह हमारे गणतंत्र की सबसे बड़ी उपलब्धियों में से एक है। लेकिन समाज के साथ ईमानदार संवाद यह प्रश्न भी मांगता है कि क्या दैनिक सामाजिक और संस्थागत जीवन में हर नागरिक की आवाज को उतना ही सम्मान और प्रभाव मिल पा रहा है?

लोकतंत्र केवल चुनाव या सत्ता बदलने तक सीमित नहीं है। उसकी वास्तविक परीक्षा इस बात में है कि गाँव से लेकर शहर तक हर परिवार बिना किसी जातिगत भेदभाव या वंचना के अच्छी शिक्षा, न्यायसंगत रोजगार, संवेदनशील प्रशासन और सम्मानजनक जीवन प्राप्त कर सके।

सार्वजनिक जीवन की सार्थकता केवल प्रतीकों में नहीं, बल्कि जवाबदेही में निहित है। जब हम उन नागरिकों की बात सुनते हैं जो लंबे समय तक निर्णय प्रक्रिया के हाशिए पर रहे हैं, तब हम सामाजिक सद्भाव और संवैधानिक शासन दोनों को मजबूत करते हैं।`,
    seo_title_en: "Public Statement on Political Equality and Social Dignity | Sharda Raj",
    seo_title_hi: "राजनीतिक समानता और सामाजिक सम्मान पर सार्वजनिक वक्तव्य | शारदा राज",
    seo_description_en:
      "Public statement by Sharda Raj on translating constitutional voting equality into everyday social dignity and opportunity.",
    seo_description_hi:
      "शारदा राज का सार्वजनिक वक्तव्य: संवैधानिक समानता को सामाजिक सम्मान और अवसर में बदलना।",
  },
  {
    id: "pr-02-education-employment-dialogue",
    slug: "press-release-education-employment-rural-urban-dialogue",
    category: "press-releases",
    status: "published",
    language: "bilingual",
    author: "Office of Sharda Raj",
    featured_image: null,
    published_at: "2026-11-20T11:00:00.000Z",
    created_at: "2026-11-20T11:00:00.000Z",
    updated_at: "2026-11-20T11:00:00.000Z",
    title_en:
      "Press Release: Expanding Rural-to-Urban Dialogue on Education, Youth Opportunity and Equal Access",
    title_hi: "प्रेस विज्ञप्ति: शिक्षा, युवा अवसर और समान पहुँच पर ग्रामीण से शहरी संवाद का विस्तार",
    excerpt_en:
      "Reiterating the need to bridge educational and employment disparities between rural regions and metropolitan centres through community feedback and constructive public engagement.",
    excerpt_hi:
      "ग्रामीण क्षेत्रों और महानगरों के बीच शिक्षा तथा रोजगार के अवसरों की खाई को पाटने के लिए जनसंवाद और रचनात्मक भागीदारी की आवश्यकता पर बल।",
    content_en: `Powayan, Shahjahanpur — Highlighting the everyday challenges faced by students and young job-seekers from rural and semi-urban areas, Sharda Raj's office emphasized the urgent need to strengthen public dialogue around foundational education, skill readiness and fair access to employment.

Across Uttar Pradesh and the country, aspiring youth from villages carry immense talent, yet frequently encounter unequal school infrastructure, costly coaching dependencies and information gaps regarding higher education and public recruitment.

"Real social justice begins in the classroom and extends to dignified livelihood," noted the release. "Bridging the gap between rural communities and urban centres requires attentive listening to students, teachers and parents so public policy reflects ground realities rather than distant assumptions."

Citizens and educators wishing to share observations or suggestions on local educational and youth welfare issues may submit inputs through the website's Public Dialogue form or email contact@shardaraj.in.`,
    content_hi: `पुवायाँ, शाहजहाँपुर — ग्रामीण और अर्ध-शहरी क्षेत्रों के विद्यार्थियों एवं युवाओं के सामने आने वाली व्यावहारिक चुनौतियों को रेखांकित करते हुए शारदा राज के कार्यालय ने बुनियादी शिक्षा, कौशल विकास और न्यायसंगत रोजगार अवसरों पर जनसंवाद को सशक्त बनाने की आवश्यकता पर जोर दिया है।

उत्तर प्रदेश सहित देश के ग्रामीण क्षेत्रों के युवाओं में अपार प्रतिभा है, परंतु अनेक बार उन्हें असमान विद्यालयी संसाधनों, महंगी तैयारी प्रणाली और उच्च शिक्षा व भर्ती प्रक्रियाओं से जुड़ी जानकारी के अभाव का सामना करना पड़ता है।

विज्ञप्ति में कहा गया कि वास्तविक सामाजिक न्याय कक्षा से शुरू होकर सम्मानजनक आजीविका तक जाता है। गाँव और महानगर के बीच की दूरी कम करने के लिए विद्यार्थियों, शिक्षकों और अभिभावकों की बात को गंभीरता से सुनना आवश्यक है, ताकि जननीतियाँ जमीनी वास्तविकताओं पर आधारित हों।

स्थानीय शिक्षा और युवा कल्याण से जुड़े सुझाव नागरिक वेबसाइट के जनसंवाद पृष्ठ अथवा contact@shardaraj.in पर भेज सकते हैं।`,
    seo_title_en: "Press Release: Education and Youth Opportunity Dialogue | Sharda Raj",
    seo_title_hi: "प्रेस विज्ञप्ति: शिक्षा और युवा अवसर संवाद | शारदा राज",
    seo_description_en:
      "Press release highlighting educational equity and rural-to-urban employment dialogue from Sharda Raj's office.",
    seo_description_hi:
      "शिक्षा में समानता और ग्रामीण से शहरी रोजगार संवाद पर शारदा राज कार्यालय की प्रेस विज्ञप्ति।",
  },
  {
    id: "ps-02-constitutional-representation",
    slug: "statement-constitutional-morality-reservation-representation",
    category: "public-statements",
    status: "published",
    language: "bilingual",
    author: "Sharda Raj",
    featured_image: null,
    published_at: "2026-11-16T10:00:00.000Z",
    created_at: "2026-11-16T10:00:00.000Z",
    updated_at: "2026-11-16T10:00:00.000Z",
    title_en:
      "Public Statement: On Constitutional Morality, Reservation and Substantive Representation",
    title_hi: "सार्वजनिक वक्तव्य: संवैधानिक नैतिकता, आरक्षण और वास्तविक प्रतिनिधित्व पर वक्तव्य",
    excerpt_en:
      "Reservation and affirmative representation remain vital constitutional instruments to correct historical exclusion and ensure diverse communities share in institutional governance.",
    excerpt_hi:
      "ऐतिहासिक वंचना को दूर करने और संस्थागत व्यवस्था में सभी वर्गों की वास्तविक हिस्सेदारी सुनिश्चित करने के लिए आरक्षण व प्रतिनिधित्व आज भी आवश्यक संवैधानिक माध्यम हैं।",
    content_en: `Constitutional morality calls on every institution to uphold equality not merely on paper, but in lived access and representation. For decades, reservation and affirmative provisions have served not as charity, but as essential constitutional safeguards enabling historically excluded communities to enter classrooms, public administration and decision-making spaces.

At the same time, public discourse must honestly evaluate how representation functions in practice. Symbolic presence alone cannot substitute for genuine voice, fair evaluation and timely access to commissions, courts and public services.

Every political tradition and public institution should be measured by a consistent civic standard: does it widen equality, strengthen accountability and protect the constitutional rights of the most vulnerable citizen?`,
    content_hi: `संवैधानिक नैतिकता हर संस्था से यह अपेक्षा करती है कि वह समानता को केवल कागजों तक सीमित न रखे, बल्कि व्यवहार और प्रतिनिधित्व में भी लागू करे। दशकों से आरक्षण और सकारात्मक प्रावधान किसी कृपा के रूप में नहीं, बल्कि ऐतिहासिक रूप से वंचित समुदायों को शिक्षा, प्रशासन और निर्णय लेने की संस्थाओं तक पहुँचाने के आवश्यक संवैधानिक माध्यम रहे हैं।

इसके साथ ही सार्वजनिक विमर्श को यह भी ईमानदारी से परखना होगा कि व्यवहार में प्रतिनिधित्व किस प्रकार काम कर रहा है। केवल प्रतीकात्मक उपस्थिति वास्तविक आवाज, निष्पक्ष अवसर तथा आयोगों, प्रशासन और न्याय तक समयबद्ध पहुँच का स्थान नहीं ले सकती।

हर राजनीतिक धारा और सार्वजनिक संस्था को एक समान नागरिक कसौटी पर परखा जाना चाहिए: क्या वह समानता का दायरा बढ़ाती है, जवाबदेही सुनिश्चित करती है और समाज के अंतिम व्यक्ति के संवैधानिक अधिकारों की रक्षा करती है?`,
    seo_title_en: "Public Statement on Constitutional Morality and Representation | Sharda Raj",
    seo_title_hi: "संवैधानिक नैतिकता और प्रतिनिधित्व पर सार्वजनिक वक्तव्य | शारदा राज",
    seo_description_en:
      "Sharda Raj's public statement on constitutional equality, reservation and accountable representation.",
    seo_description_hi:
      "संवैधानिक समानता, आरक्षण और जवाबदेह प्रतिनिधित्व पर शारदा राज का सार्वजनिक वक्तव्य।",
  },
  {
    id: "pr-03-womens-leadership-reform",
    slug: "press-release-womens-political-participation-grassroots-leadership",
    category: "press-releases",
    status: "published",
    language: "bilingual",
    author: "Office of Sharda Raj",
    featured_image: null,
    published_at: "2026-11-12T10:30:00.000Z",
    created_at: "2026-11-12T10:30:00.000Z",
    updated_at: "2026-11-12T10:30:00.000Z",
    title_en:
      "Press Release: Placing Women's Political Participation and Social Security at the Heart of Public Reform",
    title_hi: "प्रेस विज्ञप्ति: सार्वजनिक सुधार के केंद्र में महिलाओं की राजनीतिक भागीदारी और सामाजिक सुरक्षा",
    excerpt_en:
      "Call for genuine decision-making roles for women from rural and marginalized communities alongside accessible health, safety and livelihood protections.",
    excerpt_hi:
      "ग्रामीण और वंचित समुदायों की महिलाओं के लिए वास्तविक निर्णयकारी भूमिकाओं तथा स्वास्थ्य, सुरक्षा और आजीविका संरक्षण की आवश्यकता पर जोर।",
    content_en: `Shahjahanpur, Uttar Pradesh — Reaffirming her long-standing focus on women's empowerment, Sharda Raj emphasized that democratic progress remains incomplete unless women from rural, Dalit, backward and minority households participate independently in leadership and policy decisions.

While women consistently strengthen community life, household resilience and democratic voter turnout, structural barriers—from unequal educational continuity to lack of social security and institutional support—continue to restrict their presence in higher decision-making spaces.

True empowerment demands safe public environments, reliable maternal and community healthcare, economic independence and respect for women's own agency in local governance and public leadership.`,
    content_hi: `शाहजहाँपुर, उत्तर प्रदेश — महिला सशक्तिकरण के प्रति अपनी प्रतिबद्धता दोहराते हुए शारदा राज ने कहा कि जब तक ग्रामीण, दलित, पिछड़े और अल्पसंख्यक परिवारों की महिलाएं नेतृत्व और नीति-निर्माण में स्वतंत्र रूप से भागीदार नहीं बनतीं, तब तक लोकतांत्रिक प्रगति अधूरी है।

महिलाएं सामुदायिक जीवन, परिवार की सुदृढ़ता और लोकतांत्रिक मतदान को निरंतर मजबूत करती हैं, लेकिन शिक्षा की निरंतरता में बाधा, सामाजिक सुरक्षा की कमी और संस्थागत सहयोग का अभाव उन्हें बड़े निर्णयकारी मंचों से दूर रखता है।

वास्तविक सशक्तिकरण के लिए सुरक्षित सार्वजनिक वातावरण, सुलभ स्वास्थ्य सेवाएँ, आर्थिक आत्मनिर्भरता और स्थानीय शासन से लेकर सार्वजनिक नेतृत्व तक महिलाओं की स्वतंत्र निर्णय-क्षमता का सम्मान अनिवार्य है।`,
    seo_title_en: "Press Release: Women's Political Participation and Social Security | Sharda Raj",
    seo_title_hi: "प्रेस विज्ञप्ति: महिलाओं की राजनीतिक भागीदारी और सामाजिक सुरक्षा | शारदा राज",
    seo_description_en:
      "Press release on advancing women's political participation, safety and social security.",
    seo_description_hi:
      "महिलाओं की राजनीतिक भागीदारी, सुरक्षा और सामाजिक सुरक्षा पर शारदा राज कार्यालय की प्रेस विज्ञप्ति।",
  },
  {
    id: "ps-03-adivasi-rights-displacement",
    slug: "statement-adivasi-communities-land-forests-representation",
    category: "public-statements",
    status: "published",
    language: "bilingual",
    author: "Sharda Raj",
    featured_image: null,
    published_at: "2026-11-08T10:00:00.000Z",
    created_at: "2026-11-08T10:00:00.000Z",
    updated_at: "2026-11-08T10:00:00.000Z",
    title_en:
      "Public Statement: Adivasi Communities, Land and Forest Rights Must Never Be Sidelined in Development",
    title_hi:
      "सार्वजनिक वक्तव्य: विकास की प्रक्रिया में आदिवासी समुदायों के जल, जंगल, जमीन और प्रतिनिधित्व की अनदेखी नहीं होनी चाहिए",
    excerpt_en:
      "Balanced national progress requires protecting Adivasi land, forest livelihoods and community consent alongside equal access to justice and administration.",
    excerpt_hi:
      "संतुलित राष्ट्रीय प्रगति के लिए आदिवासी समुदायों की जमीन, वन आजीविका, सामुदायिक सहमति तथा न्याय व प्रशासन तक समान पहुँच की रक्षा आवश्यक है।",
    content_en: `Any vision of social justice in India must stand alongside Adivasi communities and recognize their constitutional rights over land, forests, local resources and self-respect. Too often, models of development have produced displacement without adequate rehabilitation, weakening livelihoods while leaving affected communities distant from administrative redress.

Justice cannot remain a privilege determined by geography or resources. Equal access to law, responsive commissions, transparent governance and respected political representation for Adivasi citizens are essential obligations of a democratic republic.`,
    content_hi: `भारत में सामाजिक न्याय की कोई भी परिकल्पना आदिवासी समुदायों की जमीन, जंगल, संसाधनों और आत्मसम्मान से जुड़े संवैधानिक अधिकारों को साथ लिए बिना पूरी नहीं हो सकती। अनेक बार विकास की प्रक्रियाओं ने पर्याप्त पुनर्वास के बिना विस्थापन को जन्म दिया है, जिससे आजीविका कमजोर हुई और प्रभावित समुदाय प्रशासनिक सुनवाई से दूर रह गए।

न्याय तक पहुँच क्षेत्र या संसाधनों पर निर्भर विशेषाधिकार नहीं हो सकती। कानून की समान सुरक्षा, संवेदनशील आयोग, पारदर्शी प्रशासन और आदिवासी नागरिकों के लिए सम्मानजनक राजनीतिक प्रतिनिधित्व एक लोकतांत्रिक गणराज्य के बुनियादी दायित्व हैं।`,
    seo_title_en: "Public Statement on Adivasi Rights, Land and Representation | Sharda Raj",
    seo_title_hi: "आदिवासी अधिकार, जमीन और प्रतिनिधित्व पर सार्वजनिक वक्तव्य | शारदा राज",
    seo_description_en:
      "Public statement by Sharda Raj on Adivasi land and forest rights, displacement and equal access to justice.",
    seo_description_hi:
      "आदिवासी समुदायों के जल, जंगल, जमीन और न्याय तक पहुँच पर शारदा राज का सार्वजनिक वक्तव्य।",
  },
  {
    id: "pr-04-digital-equality-2047",
    slug: "press-release-digital-equality-institutional-access-india-2047",
    category: "press-releases",
    status: "published",
    language: "bilingual",
    author: "Office of Sharda Raj",
    featured_image: null,
    published_at: "2026-11-04T09:45:00.000Z",
    created_at: "2026-11-04T09:45:00.000Z",
    updated_at: "2026-11-04T09:45:00.000Z",
    title_en:
      "Press Release: Digital Equality and Accessible Public Institutions Key to Social Justice by 2047",
    title_hi: "प्रेस विज्ञप्ति: 2047 तक सामाजिक न्याय के लिए डिजिटल समानता और सुलभ सार्वजनिक संस्थाएँ अनिवार्य",
    excerpt_en:
      "Addressing the emerging digital divide so technology, welfare delivery and civic information empower every rural and marginalized household equally.",
    excerpt_hi:
      "बढ़ती डिजिटल खाई को पाटने का आह्वान, ताकि तकनीक, जनकल्याण सेवाएँ और नागरिक सूचना प्रत्येक ग्रामीण व वंचित परिवार तक समान रूप से पहुँच सकें।",
    content_en: `Shahjahanpur, Uttar Pradesh — Highlighting themes from the concluding chapters of "Antah Salila: Samajik Nyay Se PDA Tak", Sharda Raj's office underscored that digital equality will be a decisive frontier of social justice as India moves toward 2047.

As education, public welfare, banking and administrative grievances rapidly shift online, disparities in reliable connectivity, digital literacy and device access risk creating new forms of social exclusion for rural families, first-generation learners and elderly citizens.

"Technology should narrow historical gaps, never widen them," the statement noted. "Public institutions must preserve accessible offline support alongside transparent, citizen-friendly digital services in local languages."`,
    content_hi: `शाहजहाँपुर, उत्तर प्रदेश — पुस्तक "अंतःसलिला: सामाजिक न्याय से PDA तक" के अंतिम अध्यायों के प्रमुख विचारों को साझा करते हुए शारदा राज के कार्यालय ने कहा है कि 2047 की ओर बढ़ते भारत में डिजिटल समानता सामाजिक न्याय का एक निर्णायक आधार होगी।

जैसे-जैसे शिक्षा, जनकल्याण योजनाएँ, बैंकिंग और प्रशासनिक शिकायत निवारण तेजी से ऑनलाइन माध्यमों पर निर्भर होते जा रहे हैं, वैसे-वैसे इंटरनेट सुविधा, डिजिटल साक्षरता और उपकरणों की असमानता ग्रामीण परिवारों, पहली पीढ़ी के विद्यार्थियों तथा वरिष्ठ नागरिकों के लिए नई वंचना पैदा कर सकती है।

विज्ञप्ति में कहा गया कि तकनीक को ऐतिहासिक दूरियाँ कम करनी चाहिए, न कि नई खाई बनानी चाहिए। स्थानीय भाषाओं में सरल डिजिटल सेवाओं के साथ-साथ सार्वजनिक संस्थाओं में सुलभ प्रत्यक्ष सहायता भी बनी रहनी चाहिए।`,
    seo_title_en: "Press Release: Digital Equality for Social Justice Toward 2047 | Sharda Raj",
    seo_title_hi: "प्रेस विज्ञप्ति: 2047 की ओर डिजिटल समानता और सामाजिक न्याय | शारदा राज",
    seo_description_en:
      "Press release on bridging the digital divide and maintaining accessible public institutions toward 2047.",
    seo_description_hi:
      "डिजिटल खाई पाटने और सुलभ सार्वजनिक संस्थाओं पर शारदा राज कार्यालय की प्रेस विज्ञप्ति।",
  },
  {
    id: "ps-04-pda-democratic-participation",
    slug: "statement-pda-democratic-participation-and-shared-power",
    category: "public-statements",
    status: "published",
    language: "bilingual",
    author: "Sharda Raj",
    featured_image: null,
    published_at: "2026-10-30T10:00:00.000Z",
    created_at: "2026-10-30T10:00:00.000Z",
    updated_at: "2026-10-30T10:00:00.000Z",
    title_en:
      "Public Statement: PDA as a Framework of Democratic Participation, Dignity and Accountability",
    title_hi:
      "सार्वजनिक वक्तव्य: PDA केवल चुनावी विचार नहीं, लोकतांत्रिक भागीदारी, सम्मान और जवाबदेही की दृष्टि है",
    excerpt_en:
      "Backward Classes, Dalits and Minorities represent a collective democratic aspiration for fair participation in society, institutions and decision-making.",
    excerpt_hi:
      "पिछड़ा, दलित और अल्पसंख्यक विमर्श समाज, संस्थाओं और निर्णय प्रक्रिया में न्यायसंगत भागीदारी की सामूहिक लोकतांत्रिक आकांक्षा को व्यक्त करता है।",
    content_en: `In public debate, PDA—Backward Classes, Dalits and Minorities—is often discussed only through the narrow lens of electoral coalitions. Yet at a deeper social level, it speaks to a much broader constitutional question: how do diverse, historically underrepresented sections of society secure fair participation, respect and decision-making power in democratic institutions?

Social justice cannot thrive on division or short-term slogans. It grows through constructive unity, mutual dignity, transparent governance and an unwavering commitment to constitutional equality for every citizen.`,
    content_hi: `सार्वजनिक चर्चा में अक्सर PDA—पिछड़ा, दलित और अल्पसंख्यक—को केवल चुनावी समीकरणों के सीमित दायरे में देखा जाता है। लेकिन गहरे सामाजिक स्तर पर यह एक व्यापक संवैधानिक प्रश्न को सामने रखता है: समाज के विभिन्न और ऐतिहासिक रूप से कम प्रतिनिधित्व वाले वर्ग लोकतांत्रिक संस्थाओं में न्यायसंगत भागीदारी, सम्मान और निर्णय लेने की शक्ति कैसे प्राप्त करें?

सामाजिक न्याय विभाजन या तात्कालिक नारों से आगे नहीं बढ़ता। यह रचनात्मक एकजुटता, आपसी सम्मान, पारदर्शी शासन और प्रत्येक नागरिक के लिए संवैधानिक समानता के प्रति अटूट प्रतिबद्धता से मजबूत होता है।`,
    seo_title_en: "Public Statement on PDA and Democratic Participation | Sharda Raj",
    seo_title_hi: "PDA और लोकतांत्रिक भागीदारी पर सार्वजनिक वक्तव्य | शारदा राज",
    seo_description_en:
      "Sharda Raj's public statement framing PDA around democratic participation, dignity and institutional accountability.",
    seo_description_hi: "लोकतांत्रिक भागीदारी, सम्मान और जवाबदेही के संदर्भ में PDA पर शारदा राज का वक्तव्य।",
  },
  {
    id: "pr-05-official-bilingual-platform",
    slug: "press-release-launch-official-bilingual-public-platform",
    category: "press-releases",
    status: "published",
    language: "bilingual",
    author: "Office of Sharda Raj",
    featured_image: null,
    published_at: "2026-10-26T09:00:00.000Z",
    created_at: "2026-10-26T09:00:00.000Z",
    updated_at: "2026-10-26T09:00:00.000Z",
    title_en:
      "Press Release: Official Bilingual Website Open for Verified Public Updates and Reader Correspondence",
    title_hi: "प्रेस विज्ञप्ति: सत्यापित जनसूचना और पाठक पत्राचार के लिए आधिकारिक द्विभाषी वेबसाइट प्रारंभ",
    excerpt_en:
      "A single verified hub in Hindi and English for public statements, book details, office correspondence and civic suggestions.",
    excerpt_hi:
      "सार्वजनिक वक्तव्यों, पुस्तक परिचय, कार्यालय संपर्क और नागरिक सुझावों के लिए हिंदी एवं अंग्रेजी में एक विश्वसनीय आधिकारिक मंच।",
    content_en: `Shahjahanpur, Uttar Pradesh — The official bilingual website of author and public leader Sharda Raj is open in both Hindi and English as a verified platform for public updates, press releases, literary notes on "Antah Salila: Samajik Nyay Se PDA Tak" and civic correspondence.

Built around transparency and accuracy, the platform strictly avoids unverified claims and publishes official information clearly for citizens, researchers and media colleagues.

Official contact channels remain:
Email: contact@shardaraj.in
Office Address: Village Baniyani, P.O. Jewan, Powayan, Shahjahanpur, Uttar Pradesh 242401
Facebook: @shardarajpasi | Instagram: @shardarajofficial`,
    content_hi: `शाहजहाँपुर, उत्तर प्रदेश — लेखिका एवं सार्वजनिक नेतृत्व से जुड़ी शारदा राज की आधिकारिक द्विभाषी वेबसाइट हिंदी और अंग्रेजी दोनों भाषाओं में सत्यापित अपडेट, प्रेस विज्ञप्ति, पुस्तक "अंतःसलिला: सामाजिक न्याय से PDA तक" के परिचय तथा नागरिक पत्राचार के लिए प्रारंभ हो गई है।

पारदर्शिता और तथ्यपरकता के सिद्धांत पर आधारित यह मंच बिना किसी अपुष्ट दावे के केवल सत्यापित और आधिकारिक जानकारी नागरिकों, शोधकर्ताओं और मीडिया साथियों के लिए प्रस्तुत करता है।

आधिकारिक संपर्क विवरण:
ईमेल: contact@shardaraj.in
कार्यालय पता: ग्राम बनियानी, पो. जेवां, पुवायाँ, शाहजहाँपुर, उत्तर प्रदेश 242401
फेसबुक: @shardarajpasi | इंस्टाग्राम: @shardarajofficial`,
    seo_title_en: "Press Release: Official Bilingual Platform of Sharda Raj",
    seo_title_hi: "प्रेस विज्ञप्ति: शारदा राज की आधिकारिक द्विभाषी वेबसाइट का शुभारंभ",
    seo_description_en:
      "Official press release announcing Sharda Raj's bilingual public website and contact channels.",
    seo_description_hi: "शारदा राज की आधिकारिक द्विभाषी वेबसाइट और संपर्क विवरण पर प्रेस विज्ञप्ति।",
  },
  {
    id: "ps-05-unfinished-equality-2047",
    slug: "statement-unfinished-equality-and-road-to-india-2047",
    category: "public-statements",
    status: "published",
    language: "bilingual",
    author: "Sharda Raj",
    featured_image: null,
    published_at: "2026-10-18T10:00:00.000Z",
    created_at: "2026-10-18T10:00:00.000Z",
    updated_at: "2026-10-18T10:00:00.000Z",
    title_en:
      "Public Statement: Equality Remains Unfinished, and the Journey of Social Justice Continues",
    title_hi: "सार्वजनिक वक्तव्य: बराबरी अभी बाकी है, और सामाजिक न्याय की यात्रा जारी रहेगी",
    excerpt_en:
      "A reflection on history, the Constitution and our shared civic responsibility as India looks toward the centenary of independence in 2047.",
    excerpt_hi: "इतिहास, संविधान और 2047 की ओर बढ़ते भारत में हमारे साझा नागरिक दायित्व पर एक विचार।",
    content_en: `No book and no single statement can offer effortless conclusions to centuries-old questions of caste, opportunity and power. What we can offer—and what democracy asks of each generation—is honest reflection grounded in the Constitution and lived human experience.

As India approaches the centenary of independence in 2047, our collective task is clear: to ensure social security, dignified work, women's full participation and equal access to knowledge for every family.

Equality is still unfinished. And as long as equality remains unfinished, the journey of social justice will continue.`,
    content_hi: `कोई एक पुस्तक या वक्तव्य जाति, अवसर और सत्ता से जुड़े सदियों पुराने प्रश्नों का आसान या बना-बनाया उत्तर नहीं दे सकता। जो हम कर सकते हैं—और जो लोकतंत्र हर पीढ़ी से अपेक्षा करता है—वह है संविधान और मानवीय अनुभव की रोशनी में ईमानदार चिंतन और निरंतर प्रयास।

2047 में स्वतंत्रता के शताब्दी वर्ष की ओर बढ़ते हुए हमारा सामूहिक दायित्व स्पष्ट है: प्रत्येक परिवार के लिए सामाजिक सुरक्षा, सम्मानजनक कार्य, महिलाओं की पूर्ण भागीदारी और ज्ञान तक समान पहुँच सुनिश्चित करना।

बराबरी अभी बाकी है। और जब तक बराबरी बाकी है, सामाजिक न्याय की यात्रा भी जारी रहेगी।`,
    seo_title_en: "Public Statement: Equality Remains Unfinished Toward 2047 | Sharda Raj",
    seo_title_hi: "सार्वजनिक वक्तव्य: बराबरी अभी बाकी है और सामाजिक न्याय की यात्रा | शारदा राज",
    seo_description_en:
      "Closing reflection by Sharda Raj on constitutional values, shared civic duty and social justice toward 2047.",
    seo_description_hi: "संवैधानिक मूल्यों और 2047 की ओर सामाजिक न्याय की यात्रा पर शारदा राज का वक्तव्य।",
  },
];

export const SEEDED_PUBLIC_STATEMENTS: PublicStatementItem[] = [
  {
    id: "stmt-01",
    published: true,
    published_at: "2026-11-24T09:30:00.000Z",
    updated_at: "2026-11-24T09:30:00.000Z",
    title_en: "Sharda Raj — Author of 'The Pasi' & 'Antah Salila'",
    title_hi: "शारदा राज — लेखिका, 'द पासी' एवं 'अंतःसलिला'",
    content_en:
      "Democracy is not merely the changing of power. Its true success lies in every person living with dignity, sharing in opportunity and having their voice heard in decisions about their future.",
    content_hi:
      "लोकतंत्र केवल सत्ता बदलने का नाम नहीं है। उसकी वास्तविक सफलता इस बात में है कि समाज का हर व्यक्ति सम्मान के साथ जी सके, अवसरों में भागीदार बने और अपने भविष्य से जुड़े फैसलों में उसकी आवाज सुनी जाए।",
  },
  {
    id: "stmt-02",
    published: true,
    published_at: "2026-10-18T10:00:00.000Z",
    updated_at: "2026-10-18T10:00:00.000Z",
    title_en: "Sharda Raj — Public Statement on Social Justice",
    title_hi: "शारदा राज — सामाजिक न्याय पर सार्वजनिक वक्तव्य",
    content_en:
      "Equality is still unfinished. And as long as equality remains unfinished, the journey of social justice will continue.",
    content_hi: "बराबरी अभी बाकी है। और जब तक बराबरी बाकी है, सामाजिक न्याय की यात्रा भी जारी रहेगी।",
  },
];

export const SEEDED_TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: "timeline-1972-birth",
    year: "1972",
    display_order: 1,
    published: true,
    image_url: null,
    created_at: "2026-11-28T00:00:00.000Z",
    updated_at: "2026-11-28T00:00:00.000Z",
    title_en: "Birth — 7 January 1972",
    title_hi: "जन्म — 7 जनवरी 1972",
    description_en: "Born on 7 January 1972 in Powayan, Shahjahanpur, Uttar Pradesh.",
    description_hi: "7 जनवरी 1972 को पुवायाँ, शाहजहाँपुर (उत्तर प्रदेश) में जन्म।",
  },
  {
    id: "timeline-2002-graduation",
    year: "2002",
    display_order: 2,
    published: true,
    image_url: null,
    created_at: "2026-11-28T00:00:00.000Z",
    updated_at: "2026-11-28T00:00:00.000Z",
    title_en: "Graduation in Political Science — Rohilkhand University, Bareilly",
    title_hi: "राजनीति विज्ञान में स्नातक — रोहिलखंड विश्वविद्यालय, बरेली",
    description_en: "Graduated in Political Science from Rohilkhand University, Bareilly in 2002.",
    description_hi:
      "वर्ष 2002 में रोहिलखंड विश्वविद्यालय, बरेली से राजनीति विज्ञान में स्नातक की शिक्षा पूर्ण की।",
  },
  {
    id: "timeline-2010-samajwadi-party",
    year: "2010",
    display_order: 3,
    published: true,
    image_url: null,
    created_at: "2026-11-28T00:00:00.000Z",
    updated_at: "2026-11-28T00:00:00.000Z",
    title_en: "Joined Samajwadi Party",
    title_hi: "समाजवादी पार्टी में शामिल",
    description_en:
      "Joined the Samajwadi Party in 2010, beginning active participation in public and political life.",
    description_hi:
      "वर्ष 2010 में समाजवादी पार्टी की सदस्यता ग्रहण कर सक्रिय सार्वजनिक और राजनीतिक जीवन की शुरुआत की।",
  },
  {
    id: "timeline-2011-movement-jail",
    year: "2011",
    display_order: 4,
    published: true,
    image_url: null,
    created_at: "2026-11-28T00:00:00.000Z",
    updated_at: "2026-11-28T00:00:00.000Z",
    title_en: "Samajwadi Party Movement & Imprisonment",
    title_hi: "समाजवादी पार्टी आंदोलन एवं जेल यात्रा",
    description_en:
      "Went to jail on 7, 8 and 9 March 2011 while participating in Samajwadi Party movements.",
    description_hi: "समाजवादी पार्टी के आंदोलनों में सहभागिता के दौरान 7, 8 एवं 9 मार्च 2011 को जेल गईं।",
  },
  {
    id: "timeline-2012-mahila-sabha",
    year: "2012",
    display_order: 5,
    published: true,
    image_url: null,
    created_at: "2026-11-28T00:00:00.000Z",
    updated_at: "2026-11-28T00:00:00.000Z",
    title_en: "National Executive Member, Samajwadi Party Mahila Sabha",
    title_hi: "राष्ट्रीय कार्यकारिणी सदस्य, समाजवादी पार्टी महिला सभा",
    description_en:
      "Became a National Executive Member of the Samajwadi Party Mahila Sabha in July 2012.",
    description_hi: "जुलाई 2012 में समाजवादी पार्टी महिला सभा की राष्ट्रीय कार्यकारिणी सदस्य बनीं।",
  },
  {
    id: "timeline-2014-up-sc-st-commission",
    year: "2014",
    display_order: 6,
    published: true,
    image_url: null,
    created_at: "2026-11-28T00:00:00.000Z",
    updated_at: "2026-11-28T00:00:00.000Z",
    title_en: "Member, Uttar Pradesh SC/ST Commission",
    title_hi: "सदस्य, उत्तर प्रदेश अनुसूचित जाति एवं जनजाति आयोग",
    description_en: "Joined and served as a Member of the Uttar Pradesh SC/ST Commission in 2014.",
    description_hi:
      "वर्ष 2014 में उत्तर प्रदेश अनुसूचित जाति एवं जनजाति (SC/ST) आयोग की सदस्य के रूप में पदभार संभाला।",
  },
  {
    id: "timeline-2016-jila-yojna-samiti",
    year: "2016",
    display_order: 7,
    published: true,
    image_url: null,
    created_at: "2026-11-28T00:00:00.000Z",
    updated_at: "2026-11-28T00:00:00.000Z",
    title_en: "Member, District Planning Committee, Lakhimpur Kheri",
    title_hi: "सदस्य, जिला योजना समिति, लखीमपुर खीरी",
    description_en:
      "Served as a Member of the District Planning Committee (Jila Yojna Samiti), Lakhimpur Kheri in 2016.",
    description_hi: "वर्ष 2016 में जिला योजना समिति, लखीमपुर खीरी की सदस्य रहीं।",
  },
  {
    id: "timeline-lakhimpur-kheri-campaign",
    year: "",
    display_order: 8,
    published: true,
    image_url: null,
    created_at: "2026-11-28T00:00:00.000Z",
    updated_at: "2026-11-28T00:00:00.000Z",
    title_en: "Lok Sabha Campaigning — Lakhimpur Kheri",
    title_hi: "लोकसभा चुनाव प्रचार — लखीमपुर खीरी",
    description_en: "Actively campaigned for the Lok Sabha candidate from Lakhimpur Kheri.",
    description_hi: "लखीमपुर खीरी लोकसभा क्षेत्र के प्रत्याशी के समर्थन में सक्रिय चुनाव प्रचार किया।",
  },
  {
    id: "timeline-2026-first-book",
    year: "2026",
    display_order: 9,
    published: true,
    image_url: null,
    created_at: "2026-11-28T00:00:00.000Z",
    updated_at: "2026-11-28T00:00:00.000Z",
    title_en: "Publication of First Book — Antah Salila",
    title_hi: "प्रथम पुस्तक का प्रकाशन — अंतःसलिला",
    description_en: "Published her first book, Antah Salila: Samajik Nyay Se PDA Tak, in 2026.",
    description_hi: "वर्ष 2026 में अपनी प्रथम पुस्तक ‘अंतःसलिला: सामाजिक न्याय से PDA तक’ का प्रकाशन किया।",
  },
  {
    id: "timeline-2026-the-pasi-book",
    year: "2026",
    display_order: 10,
    published: true,
    image_url: null,
    created_at: "2026-11-30T10:00:00.000Z",
    updated_at: "2026-11-30T10:00:00.000Z",
    title_en: "Publication of Second Book — The Pasi",
    title_hi: "द्वितीय पुस्तक का प्रकाशन — द पासी",
    description_en:
      "Authored 'The Pasi: An Anthropological Journey of an Indigenous Community in India' (English translation by Ravi Rajvanshi), preserving community history, cultural heritage and social representation.",
    description_hi:
      "‘द पासी: भारत के एक मूलनिवासी समुदाय की मानवशास्त्रीय यात्रा’ (अंग्रेजी अनुवाद: रवि राजवंशी) का लेखन किया, जो सामुदायिक इतिहास, सांस्कृतिक विरासत और ऐतिहासिक प्रतिनिधित्व के संरक्षण को समर्पित है।",
  },
];
