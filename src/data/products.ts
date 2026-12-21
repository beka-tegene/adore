import type { StaticImageData } from "next/image";

import amber from "@/assets/amber.jpg";
import amberDetail from "@/assets/amber-detail.jpg";
import frankincense from "@/assets/frankincense.jpg";
import frankincenseDetail from "@/assets/frankincense-detail.jpg";
import oud from "@/assets/oud.jpg";
import oudDetail from "@/assets/oud-detail.jpg";
import rose from "@/assets/rose.jpg";
import roseDetail from "@/assets/rose-detail.jpg";
import type { Locale } from "@/i18n/config";

/**
 * Single source of truth for every product on the site, in every language.
 *
 * The four entries are PROPOSED CONCEPTS from the brief, not confirmed products.
 * When a real product is confirmed:
 *   1. replace its text in all six languages, and its images in src/assets,
 *   2. set `size`,
 *   3. flip the matching `placeholder` flags to false. The labels disappear.
 */

export type ProductCategory = "incense" | "perfume";

interface ProductText {
  /** One line, used on cards */
  summary: string;
  description: string;
  /** The brief lists three notes per scent; their top/heart/base order is proposed */
  notes: { top: string; heart: string; base: string };
  imageAlt: string;
  detailAlt: string;
}

interface ProductRecord {
  slug: string;
  /** The brand name stays the same in every language, as on the label */
  name: string;
  category: ProductCategory;
  /** null until confirmed; shown as "To be confirmed" */
  size: string | null;
  image: StaticImageData;
  detailImage: StaticImageData;
  /** true shows a label on the pictures / beside the description */
  placeholder: { images: boolean; description: boolean };
  text: Record<Locale, ProductText>;
}

export interface ProductImage {
  src: StaticImageData;
  alt: string;
  placeholder: boolean;
}

/** A product in one language, ready to render. */
export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  size: string | null;
  summary: string;
  description: string;
  descriptionPlaceholder: boolean;
  notes: ProductText["notes"];
  howToUse: string[];
  image: ProductImage;
  detailImage: ProductImage;
}

const howToUse: Record<ProductCategory, Record<Locale, string[]>> = {
  incense: {
    en: [
      "Set a heat-safe burner on a stable surface, away from curtains and drafts.",
      "Warm a small amount first. You can always add more.",
      "Let the smoke rise slowly, and keep a window slightly open.",
      "Never leave burning incense unattended. Let the burner cool fully before moving it.",
    ],
    am: [
      "ሙቀት የሚችል ማጨሻ ከመጋረጃ እና ከነፋስ ራቅ ባለ የተረጋጋ ቦታ ላይ ያስቀምጡ።",
      "መጀመሪያ ትንሽ መጠን ያሙቁ። በኋላ መጨመር ይችላሉ።",
      "ጭሱ ቀስ ብሎ እንዲወጣ ያድርጉ፤ መስኮትም በትንሹ ክፍት ይተዉ።",
      "እየነደደ ያለ ዕጣን ያለ ጠባቂ አይተዉ። ማጨሻውን ከማንቀሳቀስዎ በፊት ሙሉ በሙሉ እስኪቀዘቅዝ ይጠብቁ።",
    ],
    ti: [
      "ሙቀት ዝጻወር መትከኺ፣ ካብ መጋረጃን ንፋስን ርሕቕ ኣብ ዝበለ ርጉእ ቦታ ኣቐምጡ።",
      "ፈለማ ንእሽቶ መጠን ኣሙቑ። ድሓር ክትውስኹ ትኽእሉ።",
      "እቲ ትኪ ቀስ ኢሉ ክወጽእ ግደፉ፤ መስኮት ድማ ቁሩብ ክፉት ይኹን።",
      "ዝነድድ ዘሎ ዕጣን ብዘይ ሓላዊ ኣይትግደፉ። መትከኺ ቅድሚ ምንቅስቓስኩም ምሉእ ብምሉእ ክሳብ ዝዝሕል ተጸበዩ።",
    ],
    om: [
      "Girgiraa ho’a danda’u bakka tasgabbaa’aa, golgaa fi qilleensa irraa fagoo ta’e irra kaa’aa.",
      "Jalqaba xiqqoo ho’isaa. Booda itti dabaluu dandeessu.",
      "Aarri suuta akka ol ka’u godhaa; foddaas xiqqoo banaa dhiisaa.",
      "Ixaana boba’aa jiru kophaatti hin dhiisinaa. Girgiraa sochoosuun dura guutummaatti haa qabbanaa’u.",
    ],
    so: [
      "Dabqaad kulka u adkaysta dul dhig meel deggan, kana fog daahyada iyo dabaysha.",
      "Marka hore wax yar kululee. Mar walba waad ku dari kartaa.",
      "Qiiqa si tartiib ah ha u kaco, daaqadna wax yar fur.",
      "Ha ka tegin foox shidan iyada oo aan cidi ilaalinayn. Dabqaadka ha si buuxda u qaboobo ka hor intaadan dhaqaajin.",
    ],
    fr: [
      "Posez un brûleur résistant à la chaleur sur une surface stable, loin des rideaux et des courants d’air.",
      "Chauffez d’abord une petite quantité. Vous pourrez toujours en ajouter.",
      "Laissez la fumée monter lentement et gardez une fenêtre entrouverte.",
      "Ne laissez jamais l’encens brûler sans surveillance. Laissez le brûleur refroidir complètement avant de le déplacer.",
    ],
  },
  perfume: {
    en: [
      "Apply to pulse points: wrists, the sides of the neck, inside the elbows.",
      "Let it settle on the skin without rubbing.",
      "Give it a few minutes. The heart and base notes arrive after the first impression.",
      "Store the bottle upright, away from heat and direct sunlight.",
    ],
    am: [
      "የደም ምት በሚሰማባቸው ቦታዎች ላይ ይቀቡ፦ የእጅ አንጓ፣ የአንገት ጎኖች፣ የክርን ውስጠኛ ክፍል።",
      "ሳያሹ በቆዳ ላይ እንዲረጋጋ ይተዉት።",
      "ጥቂት ደቂቃዎች ይስጡት። የመካከለኛው እና የመሠረቱ መዓዛ ከመጀመሪያው በኋላ ይመጣሉ።",
      "ጠርሙሱን ቀጥ አድርገው ከሙቀት እና ከቀጥተኛ ፀሐይ ርቆ ያስቀምጡ።",
    ],
    ti: [
      "ህርመት ደም ኣብ ዝስምዓሉ ቦታታት ልኸዩ፦ ኣንጓ ኢድ፣ ጎድኒ ክሳድ፣ ውሽጣዊ ክፋል ኵርናዕ ኢድ።",
      "ከይፋሕፋሕኩም ኣብ ቆርበት ክረግእ ግደፍዎ።",
      "ቁሩብ ደቓይቕ ሃቡዎ። ማእከላይን መሰረታውን መዓዛ ድሕሪ እቲ ናይ መጀመርታ ይመጹ።",
      "እቲ ጥርሙዝ ቀጥ ኣቢልኩም ካብ ሙቀትን ቀጥታዊ ጸሓይን ኣርሒቕኩም ኣቐምጡ።",
    ],
    om: [
      "Bakka dhahannaan dhiigaa itti dhaga’amu dibadhaa: morma harkaa, cinaacha mormaa, keessa ciqilee.",
      "Osoo hin sukkuumin gogaa irratti akka tasgabbaa’u dhiisaa.",
      "Daqiiqaa muraasa kennaafii. Urgaan giddu-galaa fi bu’uuraa miira jalqabaa booda dhufu.",
      "Bilqaaxa dhaabbataa godhaatii ho’aa fi aduu kallattii irraa fageessaa kaa’aa.",
    ],
    so: [
      "Mari meelaha garaaca wadnaha laga dareemo: curcurrada, dhinacyada qoorta, xusulka gudihiisa.",
      "Ha ku dego maqaarka adigoon xoqin.",
      "Sii dhowr daqiiqo. Udgoonka dhexe iyo kan hoose waxay yimaadaan dareenka hore ka dib.",
      "Dhalada si toosan u dhig, kana fogee kulka iyo qorraxda tooska ah.",
    ],
    fr: [
      "Appliquez sur les points de pulsation : poignets, côtés du cou, creux des coudes.",
      "Laissez le parfum se poser sur la peau, sans frotter.",
      "Accordez-lui quelques minutes. Les notes de cœur et de fond arrivent après la première impression.",
      "Conservez le flacon debout, à l’abri de la chaleur et de la lumière directe du soleil.",
    ],
  },
};

const records: ProductRecord[] = [
  {
    slug: "frankincense",
    name: "Adore Frankincense",
    category: "incense",
    size: null,
    image: frankincense,
    detailImage: frankincenseDetail,
    placeholder: { images: true, description: true },
    text: {
      en: {
        summary: "Ethiopian frankincense over warm resin and earthy woods.",
        description:
          "Pale tears of resin, warmed until they soften. The first smoke is bright, then it deepens into something round and earthy that stays in the room after the burner has cooled.",
        notes: { top: "Ethiopian frankincense", heart: "Warm resin", base: "Earthy woods" },
        imageAlt: "Pale golden frankincense resin heaped in a dark clay dish",
        detailAlt: "Close view of frankincense resin resting in a clay dish",
      },
      am: {
        summary: "የኢትዮጵያ ዕጣን ከሞቃት ሙጫ እና መሬታዊ እንጨት ጋር።",
        description:
          "እስኪለሰልሱ የሚሞቁ ፈዛዛ የሙጫ ጠብታዎች። የመጀመሪያው ጭስ ብሩህ ነው፤ ከዚያም ማጨሻው ከቀዘቀዘ በኋላም በክፍሉ ወደሚቆይ ጥልቅ እና መሬታዊ መዓዛ ይለወጣል።",
        notes: { top: "የኢትዮጵያ ዕጣን", heart: "ሞቃት ሙጫ", base: "መሬታዊ እንጨት" },
        imageAlt: "በጥቁር የሸክላ ሳህን ላይ የተከመረ ወርቃማ ዕጣን",
        detailAlt: "በሸክላ ሳህን ውስጥ ያለ ዕጣን በቅርበት",
      },
      ti: {
        summary: "ናይ ኢትዮጵያ ዕጣን ምስ ውዑይ ሙጫን መሬታዊ ዕንጨይትን።",
        description:
          "ክሳብ ዝልስልሱ ዝሞቑ ሃሳስ ነጠብጣብ ሙጫ። እቲ ናይ መጀመርታ ትኪ ብሩህ እዩ፤ ድሕሪኡ መትከኺ ምስ ዘሓለ እውን ኣብ ክፍሊ ናብ ዝጸንሕ ዓሚቝን መሬታውን መዓዛ ይልወጥ።",
        notes: { top: "ናይ ኢትዮጵያ ዕጣን", heart: "ውዑይ ሙጫ", base: "መሬታዊ ዕንጨይቲ" },
        imageAlt: "ኣብ ጸሊም ሸሓኒ ጭቃ ዝተኸመረ ወርቃዊ ዕጣን",
        detailAlt: "ኣብ ሸሓኒ ጭቃ ዘሎ ዕጣን ብቐረባ",
      },
      om: {
        summary: "Ixaana Itoophiyaa, haphee ho’aa fi muka lafaa waliin.",
        description:
          "Copha haphee halluu ifaa, hanga lallaafutti ho’ifame. Aarri jalqabaa ifaadha; sana booda gara urgaa gadi fagoo fi lafaatti jijjiirama, erga girgiraan qabbanaa’ee booda illee mana keessa tura.",
        notes: { top: "Ixaana Itoophiyaa", heart: "Haphee ho’aa", base: "Muka lafaa" },
        imageAlt: "Haphee ixaanaa halluu warqee, gabatee suphee dukkanaa’aa irratti tuulame",
        detailAlt: "Haphee ixaanaa gabatee suphee keessa jiru dhiyeenyaan",
      },
      so: {
        summary: "Beeyada Itoobiya oo la socota xabag diirran iyo qoryo carro u eg.",
        description:
          "Dhibco xabag ah oo midab khafiif ah leh, la diiriyey ilaa ay jilcaan. Qiiqa hore waa dhalaal, ka dibna wuxuu noqdaa mid qoto dheer oo carro u eg, kaas oo qolka ku haraya xitaa marka dabqaadku qaboobo.",
        notes: { top: "Beeyada Itoobiya", heart: "Xabag diirran", base: "Qoryo carro u eg" },
        imageAlt: "Beeyo midab dahabi ah leh oo ku tuulan saxan dhoobo madow ah",
        detailAlt: "Beeyo ku dhex jirta saxan dhoobo ah oo laga eegay meel dhow",
      },
      fr: {
        summary: "Oliban d’Éthiopie sur résine chaude et bois terreux.",
        description:
          "De pâles larmes de résine, chauffées jusqu’à s’attendrir. La première fumée est vive, puis elle gagne en rondeur et en profondeur, et demeure dans la pièce une fois le brûleur refroidi.",
        notes: { top: "Oliban d’Éthiopie", heart: "Résine chaude", base: "Bois terreux" },
        imageAlt: "Résine d’oliban dorée dans une coupe en argile sombre",
        detailAlt: "Résine d’oliban dans une coupe en argile, vue de près",
      },
    },
  },
  {
    slug: "amber",
    name: "Adore Amber",
    category: "perfume",
    size: null,
    image: amber,
    detailImage: amberDetail,
    placeholder: { images: true, description: true },
    text: {
      en: {
        summary: "Amber and vanilla, held by dry cedarwood.",
        description:
          "Amber with its sweetness kept in check. Vanilla softens the opening, and cedarwood gives the scent a dry, steady finish close to the skin.",
        notes: { top: "Amber", heart: "Vanilla", base: "Cedarwood" },
        imageAlt: "Square amber glass perfume bottle with a wooden cap on a walnut board",
        detailAlt: "Close view of the amber glass bottle beside pieces of golden resin",
      },
      am: {
        summary: "አምበር እና ቫኒላ ከደረቅ የሴዳር እንጨት ጋር።",
        description:
          "ጣፋጭነቱ የተመጠነ አምበር። ቫኒላ አጀማመሩን ያለሰልሳል፤ የሴዳር እንጨት ደግሞ በቆዳ ላይ የሚቆይ ደረቅ እና የተረጋጋ ፍጻሜ ይሰጠዋል።",
        notes: { top: "አምበር", heart: "ቫኒላ", base: "የሴዳር እንጨት" },
        imageAlt: "የእንጨት ክዳን ያለው አራት ማዕዘን ቡናማ የሽቶ ጠርሙስ በእንጨት ሰሌዳ ላይ",
        detailAlt: "ከወርቃማ ሙጫ አጠገብ ያለ ቡናማ የሽቶ ጠርሙስ በቅርበት",
      },
      ti: {
        summary: "ኣምበርን ቫኒላን ምስ ደረቕ ዕንጨይቲ ሴዳር።",
        description:
          "ጥዑምነቱ ዝተመጠነ ኣምበር። ቫኒላ ንመጀመርታኡ የለስልሶ፤ ዕንጨይቲ ሴዳር ድማ ኣብ ቆርበት ዝጸንሕ ደረቕን ርጉእን መወዳእታ ይህቦ።",
        notes: { top: "ኣምበር", heart: "ቫኒላ", base: "ዕንጨይቲ ሴዳር" },
        imageAlt: "ናይ ዕንጨይቲ መኽደኒ ዘለዎ ርቡዕ ቡናዊ ጥርሙዝ ጨና ኣብ ልዕሊ ሰሌዳ ዕንጨይቲ",
        detailAlt: "ኣብ ጎድኒ ወርቃዊ ሙጫ ዘሎ ቡናዊ ጥርሙዝ ጨና ብቐረባ",
      },
      om: {
        summary: "Ambarii fi vaaniilaa, muka seedarii gogaa waliin.",
        description:
          "Ambarii mi’aan isaa madaalame. Vaaniilaan jalqaba isaa lallaafisa; mukni seedarii immoo xumura gogaa fi tasgabbaa’aa gogaa irra turu kenna.",
        notes: { top: "Ambarii", heart: "Vaaniilaa", base: "Muka seedarii" },
        imageAlt: "Bilqaaxa shittoo burcuqqoo magaalaa, qadaada mukaa qabu, gabatee mukaa irratti",
        detailAlt: "Bilqaaxa shittoo magaalaa haphee warqee cinatti, dhiyeenyaan",
      },
      so: {
        summary: "Cambar iyo fanila, oo uu hayo qoriga seedarka ee qallalan.",
        description:
          "Cambar macaankiisu dheellitiran yahay. Fanilku wuxuu jilciyaa bilowga, qoriga seedarkuna wuxuu udgoonka siiyaa dhammaad qallalan oo deggan oo maqaarka u dhow.",
        notes: { top: "Cambar", heart: "Fanila", base: "Qoriga seedarka" },
        imageAlt: "Dhalo barafuun oo laba jibbaaran, midab cambar ah iyo fur qori ah leh, dul saaran loox",
        detailAlt: "Dhalada midabka cambarka leh oo ag taal xabag dahabi ah, laga eegay meel dhow",
      },
      fr: {
        summary: "Ambre et vanille, portés par un cèdre sec.",
        description:
          "Un ambre à la douceur mesurée. La vanille adoucit l’ouverture, et le cèdre apporte une finale sèche et régulière, au plus près de la peau.",
        notes: { top: "Ambre", heart: "Vanille", base: "Bois de cèdre" },
        imageAlt: "Flacon carré en verre ambré avec bouchon en bois, posé sur une planche de noyer",
        detailAlt: "Le flacon en verre ambré près d’éclats de résine dorée, vu de près",
      },
    },
  },
  {
    slug: "rose",
    name: "Adore Rose",
    category: "perfume",
    size: null,
    image: rose,
    detailImage: roseDetail,
    placeholder: { images: true, description: true },
    text: {
      en: {
        summary: "Rose and jasmine, settling into soft musk.",
        description:
          "A rose worn lightly. Jasmine opens it up, and soft musk rounds the edges so the flower feels close and unhurried.",
        notes: { top: "Rose", heart: "Jasmine", base: "Soft musk" },
        imageAlt: "Tall amber glass perfume bottle with an ivory cap among rose petals",
        detailAlt: "Close view of rose petals at the foot of the amber glass bottle",
      },
      am: {
        summary: "ጽጌረዳ እና ጃስሚን በለስላሳ ምስክ ላይ ሲያርፉ።",
        description:
          "ቀለል ብሎ የሚለበስ ጽጌረዳ። ጃስሚን ይከፍተዋል፤ ለስላሳ ምስክ ደግሞ አበባው ቅርብ እና የተረጋጋ እንዲሰማ ያደርገዋል።",
        notes: { top: "ጽጌረዳ", heart: "ጃስሚን", base: "ለስላሳ ምስክ" },
        imageAlt: "በጽጌረዳ ቅጠሎች መካከል ያለ ነጭ ክዳን ያለው ረጅም ቡናማ የሽቶ ጠርሙስ",
        detailAlt: "በጠርሙሱ ግርጌ ያሉ የጽጌረዳ ቅጠሎች በቅርበት",
      },
      ti: {
        summary: "ጽጌረዳን ጃስሚንን ኣብ ልስሉስ ምስክ ክዓርፉ ከለዉ።",
        description:
          "ብፍኹስ ዝበለ ዝኽደን ጽጌረዳ። ጃስሚን ይኸፍቶ፤ ልስሉስ ምስክ ድማ እቲ ዕምባባ ቀረባን ርጉእን ኮይኑ ክስማዕ ይገብሮ።",
        notes: { top: "ጽጌረዳ", heart: "ጃስሚን", base: "ልስሉስ ምስክ" },
        imageAlt: "ኣብ መንጎ ቆጽሊ ጽጌረዳ ዘሎ ጻዕዳ መኽደኒ ዘለዎ ነዊሕ ቡናዊ ጥርሙዝ ጨና",
        detailAlt: "ኣብ እግሪ እቲ ጥርሙዝ ዘሎ ቆጽሊ ጽጌረዳ ብቐረባ",
      },
      om: {
        summary: "Roozii fi jaasmiin, miskii lallaafaa irratti qubatan.",
        description:
          "Roozii salphaatti uffatamu. Jaasmiin ni bana; miskiin lallaafaan immoo abaaboon sun dhiyoo fi tasgabbaa’aa akka ta’ee dhaga’amu godha.",
        notes: { top: "Roozii", heart: "Jaasmiin", base: "Miskii lallaafaa" },
        imageAlt: "Bilqaaxa shittoo dheeraa magaalaa, qadaada adii qabu, baala roozii gidduu",
        detailAlt: "Baala roozii jala bilqaaxaa jiru, dhiyeenyaan",
      },
      so: {
        summary: "Ward iyo yaasmiin, ku degaya misk jilicsan.",
        description:
          "Ward si fudud loo xidho. Yaasmiinku wuu furaa, miskiga jilicsanina wuxuu ka dhigaa ubaxa mid dhow oo aan degdegsanayn.",
        notes: { top: "Ward", heart: "Yaasmiin", base: "Misk jilicsan" },
        imageAlt: "Dhalo barafuun oo dheer, midab cambar ah iyo fur caddaan ah leh, dhex taal caleemo ward ah",
        detailAlt: "Caleemaha wardiga ee dhalada hoosteeda, laga eegay meel dhow",
      },
      fr: {
        summary: "Rose et jasmin, posés sur un musc doux.",
        description:
          "Une rose portée avec légèreté. Le jasmin l’ouvre, et le musc doux en arrondit les contours : la fleur se fait proche et paisible.",
        notes: { top: "Rose", heart: "Jasmin", base: "Musc doux" },
        imageAlt: "Haut flacon en verre ambré à bouchon ivoire, entouré de pétales de rose",
        detailAlt: "Pétales de rose au pied du flacon en verre ambré, vus de près",
      },
    },
  },
  {
    slug: "oud",
    name: "Adore Oud",
    category: "incense",
    size: null,
    image: oud,
    detailImage: oudDetail,
    placeholder: { images: true, description: true },
    text: {
      en: {
        summary: "Oud and sandalwood with a dark, smoky edge.",
        description:
          "The deepest scent of the four. Oud leads, sandalwood smooths it, and smoky woods linger the way a fire does after it has gone out.",
        notes: { top: "Oud", heart: "Sandalwood", base: "Smoky woods" },
        imageAlt: "Stacked pieces of dark, rough-grained aromatic wood",
        detailAlt: "Close view of the grain and split ends of dark aromatic wood",
      },
      am: {
        summary: "ኡድ እና ሰንደል ከጥቁር የጭስ ጠርዝ ጋር።",
        description:
          "ከአራቱ በጣም ጥልቁ መዓዛ። ኡድ ይመራል፣ ሰንደል ያለሰልሰዋል፤ ጭሳማው እንጨት ደግሞ እሳት ከጠፋ በኋላ እንደሚቆይ ሽታ ይቆያል።",
        notes: { top: "ኡድ", heart: "ሰንደል", base: "ጭሳማ እንጨት" },
        imageAlt: "የተደራረቡ ጥቁር እና ሻካራ መዓዛማ እንጨቶች",
        detailAlt: "የጥቁር መዓዛማ እንጨት ገጽታ በቅርበት",
      },
      ti: {
        summary: "ዑድን ሰንደልን ምስ ጸሊም ትኪ ዝመስል ጨና።",
        description:
          "ካብቶም ኣርባዕተ እቲ ዝዓመቘ መዓዛ። ዑድ ይመርሕ፣ ሰንደል የለስልሶ፤ ትኪ ዘለዎ ዕንጨይቲ ድማ ሓዊ ምስ ጠፍአ ከም ዝጸንሕ ጨና ይጸንሕ።",
        notes: { top: "ዑድ", heart: "ሰንደል", base: "ትኪ ዘለዎ ዕንጨይቲ" },
        imageAlt: "ዝተደራረበ ጸሊምን ሓርፋፍን መዓዛ ዘለዎ ዕንጨይቲ",
        detailAlt: "ጸሊም መዓዛ ዘለዎ ዕንጨይቲ ብቐረባ",
      },
      om: {
        summary: "Uudii fi sandalii, urgaa dukkanaa’aa aaraa qabu waliin.",
        description:
          "Urgaa afran keessaa isa gadi fagoo. Uudiin dura jira, sandaliin ni lallaafisa, mukni aaraa qabu immoo akka ibiddi erga dhaamee booda turutti tura.",
        notes: { top: "Uudii", heart: "Sandalii", base: "Muka aaraa qabu" },
        imageAlt: "Muka urgaa qabu dukkanaa’aa, walirra tuulame",
        detailAlt: "Bifa muka urgaa qabu dukkanaa’aa dhiyeenyaan",
      },
      so: {
        summary: "Cuud iyo sandal leh dhinac madow oo qiiq leh.",
        description:
          "Udgoonka ugu qoto dheer afarta. Cuudka ayaa hoggaamiya, sandalku wuu jilciyaa, qoryaha qiiqa lehna waxay u haraan sida dab demay.",
        notes: { top: "Cuud", heart: "Sandal", base: "Qoryo qiiq leh" },
        imageAlt: "Qoryo udgoon oo madow oo la is dul saaray",
        detailAlt: "Qoriga udgoonka ee madow oo laga eegay meel dhow",
      },
      fr: {
        summary: "Oud et santal, avec une facette sombre et fumée.",
        description:
          "La plus profonde des quatre senteurs. L’oud mène, le santal l’assouplit, et les bois fumés s’attardent comme un feu qui vient de s’éteindre.",
        notes: { top: "Oud", heart: "Santal", base: "Bois fumés" },
        imageAlt: "Morceaux de bois aromatique sombre au grain brut, empilés",
        detailAlt: "Le grain et les extrémités fendues d’un bois aromatique sombre, vus de près",
      },
    },
  },
];

export const productSlugs = records.map(({ slug }) => slug);

function localize(record: ProductRecord, locale: Locale): Product {
  const text = record.text[locale];
  return {
    slug: record.slug,
    name: record.name,
    category: record.category,
    size: record.size,
    summary: text.summary,
    description: text.description,
    descriptionPlaceholder: record.placeholder.description,
    notes: text.notes,
    howToUse: howToUse[record.category][locale],
    image: { src: record.image, alt: text.imageAlt, placeholder: record.placeholder.images },
    detailImage: {
      src: record.detailImage,
      alt: text.detailAlt,
      placeholder: record.placeholder.images,
    },
  };
}

export function getProducts(locale: Locale): Product[] {
  return records.map((record) => localize(record, locale));
}

export function getProduct(locale: Locale, slug: string): Product | undefined {
  const record = records.find((item) => item.slug === slug);
  return record && localize(record, locale);
}
