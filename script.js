'use strict';

const translations = {
  en: {
    skip:'Skip to content', personName:'Shilan Gholami', personNameUpper:'SHILAN GHOLAMI', artworkName:'SHILAN<br>GHOLAMI', educationMark:'THEATRE<br>&amp; PERFORMANCE',
    navHome:'Home',navAbout:'About',navProjects:'Selected work',navExperience:'Experience',navSkills:'Skills',navContact:'Get in touch',languageLabel:'LANGUAGE',
    heroEyebrow:'THEATRE & PERFORMANCE',heroKicker:'Hello, I’m',heroName:'Shilan<br><span>Gholami</span><i class="hero-period">.</i>',heroRole:'Theatre & Performance Graduate',
    heroDescription:'A performer and creative collaborator interested in the meeting points of acting, movement, music, design and storytelling.',heroPrimary:'Explore selected work',heroSecondary:'A little about me',heroUniversity:'UNIVERSITY OF LEEDS · BA (HONS)',heroFields:'STAGE · SCREEN · DIGITAL PERFORMANCE',
    scrollCue:'SCROLL TO EXPLORE',
    bandLabel:'A POINT OF VIEW',bandText:'For me, performance is about <em>creating connections</em>, sharing perspectives and making people feel or think differently.',
    aboutIndex:'01 — ABOUT ME',aboutHeading:'The person behind<br><em>the performance.</em>',aboutAside:'The ideas, experiences and ambitions that shape the way I approach performance and creative work.',
    artNoteOne:'OBSERVE',artNoteTwo:'INTERPRET',artNoteThree:'EXPRESS',artCaption:'THE ART OF SEEING A STORY',artPortraitLabel:'ARTISTIC PORTRAIT',aboutTag:'A CREATIVE, CURIOUS MIND',aboutSubheading:'Always exploring.<br>Always becoming.',
    aboutParagraphOne:'I am creative, curious and open-minded, with a strong passion for theatre and performance. I enjoy exploring how movement, storytelling, acting and emotion can come together to create something meaningful.',
    aboutParagraphTwo:'I am drawn to physical theatre, improvisation, character development and experimental storytelling. Observing people and everyday experiences often gives me inspiration. I see performance as a way to create connections, express perspectives and invite audiences to feel or think differently.',
    aboutParagraphThree:'My strongest interests are screen acting, musical theatre and developing my directing practice. One of my biggest ambitions is to direct my own films and television series while also acting in them. I am also curious about wider creative roles, from cinematography and stage management to set, costume and stage design, and I want to keep exploring new ways to bring stories to life.',
    aboutFactOne:'Screen<br>acting',aboutFactTwo:'Musical<br>theatre',aboutFactThree:'Creative<br>direction',factLabelOne:'INTIMATE DETAIL',factLabelTwo:'LIVE CONNECTION',factLabelThree:'VISUAL STORIES',
    aboutPurpose:'Coming from a background where women’s ambitions in the arts can be overlooked or restricted by social expectations, pursuing this path has become more than following a passion. I hope to challenge taboos and encourage future generations of women to take their dreams seriously.',aboutApproachLabel:'WHAT I BRING TO MY WORK',aboutApproach:'I value dedication, commitment and making the most of every opportunity. Throughout my university journey, I have looked beyond the boundaries of my course, explored unfamiliar areas and learned through working with different people.',interestStripIndex:'AREAS I LOVE TO EXPLORE',interestStripTitle:'A wide creative curiosity.',
    projectsIndex:'02 — SELECTED WORK',projectsHeading:'Projects, people<br><em>and possibilities.</em>',projectsAside:'A selection of university, collaborative and voluntary projects across theatre, musical theatre, digital performance and community work.',
    projectsCount:'<strong>09</strong> projects · 2023—2026',projectsHint:'Select a project to read about my contribution.',readProject:'Read project',projectRoleLabel:'MY CONTRIBUTION',
    typePerformance:'THEATRE & PERFORMANCE',typeProduction:'PRODUCTION & DESIGN',typeDigital:'DIGITAL PERFORMANCE',typeCommunity:'COMMUNITY PROJECT',typeResearch:'RESEARCH & PERFORMANCE',
    quoteText:'Where you come from should never decide<br><em>how far you can go.</em>',quoteCredit:'A BELIEF THAT GUIDES MY JOURNEY',
    experienceIndex:'03 — EXPERIENCE & LEADERSHIP',experienceHeading:'Learning by doing.<br><em>Contributing together.</em>',experienceAside:'Professional, volunteering and university society experience alongside my creative studies.',experienceTag:'BEYOND THE CLASSROOM',experienceSubheading:'People, places<br>and shared purpose.',experienceIntro:'Alongside my creative work, I have taken on student-facing, theatre operations, volunteering and society leadership responsibilities at the University of Leeds.',
    skillsIndex:'04 — SKILLS & LEARNING',skillsHeading:'A practice that<br><em>keeps expanding.</em>',skillsAside:'Creative, technical and collaborative skills developed through study, practice and project work.',
    skillCreativeTitle:'Performance & creative practice',skillCreativeText:'Acting and character interpretation, voice and narration, physical theatre and movement, creative development, visual design and collaborative performance.',skillDigitalTitle:'Digital & design tools',skillDigitalText:'Practical experience with document creation and visual communication tools.',confidentLevel:'Confident',trainingTitle:'Previous study & training',languageTitle:'Languages',languageNote:'No proficiency level was specified for Sign Language in the supplied information.',developmentLabel:'AREAS I WANT TO DEVELOP',developmentTitle:'What I’m working towards.',developmentIntro:'These are learning goals and areas I want to keep developing through practical experience.',developmentMusicalTitle:'Musical theatre & singing',developmentMusicalText:'Strengthening vocal ability, especially classical singing and opera, and bringing singing, acting and movement together.',developmentScreenTitle:'Screen acting',developmentScreenText:'Exploring camera techniques, subtle emotional expression and adapting performance to different visual storytelling styles.',developmentDirectingTitle:'Directing',developmentDirectingText:'Developing visual storytelling, working with actors and carrying creative ideas through to a finished production.',developmentWritingTitle:'Scriptwriting',developmentWritingText:'Building compelling characters, writing engaging dialogue, structuring stories and creating original scripts.',
    softSkillsLabel:'ALSO BRINGING',softSkills:'Teamwork · Creative thinking · Communication · Adaptability · Research & independent learning · Problem-solving · Time management',
    educationLabel:'ACADEMIC BACKGROUND',educationTitle:'University of Leeds',educationDetail:'BA (Hons) · Theatre & Performance',educationDegree:'BA (Hons)',
    contactIndex:'05 — CONTACT',contactHeading:'Let’s start<br>a conversation.',contactText:'Or just say hello.',contactElsewhere:'FIND ME ELSEWHERE',contactFooterLeft:'THEATRE & PERFORMANCE',instagramLabel:'INSTAGRAM',linkedinLabel:'LINKEDIN',contactThanks:'Thank you for being here.',
    footerCopy:'PERSONAL PORTFOLIO · THEATRE & PERFORMANCE',backTop:'BACK TO TOP',dialogOverview:'Project overview',dialogRole:'My role & contribution',dialogMethods:'Tools & approaches',projectMaterialLabel:'EXPLORE THE PROJECT DOCUMENT',openProjectMaterial:'Open the full project booklet (PDF)',projectMaterialHint:'See the complete project booklet, visual plans and supporting material.',closeDialog:'Close project details',
    experienceCurrent:'Present',dateSepDec2026:'September 2026 – Present',date2023Current:'2023 – Present',date2025_2026:'2025 – 2026',date2024_2025:'2024 – 2025',date2026:'2026 – Present',date2025:'2025 – 2026',
    levelOneTwo:'Level 1 & Level 2',levelThree:'Level 3',native:'Native',beginner:'Beginner',signNoLevel:'Level not specified'
  },
  fa: {
    skip:'رفتن به محتوای اصلی',personName:'شیلان غلامی',personNameUpper:'شیلان غلامی',artworkName:'شیلان<br>غلامی',educationMark:'تئاتر و<br>اجرا',
    navHome:'خانه',navAbout:'دربارهٔ من',navProjects:'نمونه‌کارها',navExperience:'سوابق',navSkills:'مهارت‌ها',navContact:'ارتباط با من',languageLabel:'زبان',
    heroEyebrow:'تئاتر و اجرا',heroKicker:'سلام، من',heroName:'شیلان<br><span>غلامی</span><i class="hero-period">.</i>',heroRole:'دانش‌آموختهٔ تئاتر و اجرا',
    heroDescription:'اجراگر و هنرمندی علاقه‌مند به نقطهٔ تلاقی بازیگری، حرکت، موسیقی، طراحی و داستان‌گویی.',heroPrimary:'دیدن نمونه‌کارها',heroSecondary:'کمی دربارهٔ من',heroUniversity:'دانشگاه لیدز · کارشناسی با درجهٔ ممتاز',heroFields:'صحنه · تصویر · اجرای دیجیتال',
    scrollCue:'برای کشف بیشتر پایین بروید',
    bandLabel:'نگاه من',bandText:'برای من، اجرا راهی برای <em>ساختن ارتباط</em>، به‌اشتراک‌گذاشتن دیدگاه‌ها و برانگیختن احساس یا اندیشه است.',
    aboutIndex:'۰۱ — دربارهٔ من',aboutHeading:'شخصی که پشت<br><em>اجرا ایستاده است.</em>',aboutAside:'ایده‌ها، تجربه‌ها و آرمان‌هایی که نگاه من به اجرا و کار خلاقانه را شکل می‌دهند.',
    artNoteOne:'مشاهده',artNoteTwo:'تفسیر',artNoteThree:'بیان',artCaption:'هنرِ دیدن یک داستان',artPortraitLabel:'پرترهٔ هنری',aboutTag:'ذهنی خلاق و کنجکاو',aboutSubheading:'همیشه در حال کشف؛<br>همیشه در حال رشد.',
    aboutParagraphOne:'خودم را فردی خلاق، کنجکاو و روشن‌فکر می‌دانم که اشتیاق زیادی به تئاتر و اجرا دارد. برایم جذاب است که حرکت، داستان‌گویی، بازیگری و احساس چگونه می‌توانند در کنار هم تجربه‌ای معنادار خلق کنند.',
    aboutParagraphTwo:'به تئاتر فیزیکال، بداهه‌پردازی، شخصیت‌پردازی و شیوه‌های تجربی روایت علاقه دارم. مشاهدهٔ آدم‌ها و تجربه‌های روزمره اغلب برایم الهام‌بخش است. اجرا را راهی برای ایجاد ارتباط، بیان دیدگاه‌ها و دعوت از مخاطب به احساس‌کردن یا متفاوت اندیشیدن می‌بینم.',
    aboutParagraphThree:'بازیگری مقابل دوربین، تئاتر موزیکال و پرورش توانایی‌هایم در کارگردانی از علاقه‌های اصلی من هستند. یکی از بزرگ‌ترین آرزوهایم این است که فیلم‌ها و مجموعه‌های تلویزیونی خودم را کارگردانی کنم و در آن‌ها نیز به‌عنوان بازیگر حضور داشته باشم. به نقش‌های خلاقانهٔ گسترده‌تری از جمله فیلم‌برداری، مدیریت صحنه، طراحی صحنه و دکور و طراحی لباس هم علاقه دارم و می‌خواهم شیوه‌های تازهٔ روایت داستان را همچنان کشف کنم.',
    aboutFactOne:'بازیگری<br>مقابل دوربین',aboutFactTwo:'تئاتر<br>موزیکال',aboutFactThree:'جهت‌دهی<br>خلاقانه',factLabelOne:'جزئیات ظریف',factLabelTwo:'ارتباط زنده',factLabelThree:'روایت تصویری',
    aboutPurpose:'از جایی می‌آیم که در آن گاهی آرزوها و توانایی‌های زنان در هنر زیر سایهٔ انتظارات اجتماعی نادیده گرفته یا محدود می‌شود. به همین دلیل، انتخاب این مسیر برای من فراتر از دنبال‌کردن یک علاقه است. می‌خواهم تابوها را به چالش بکشم و زنان نسل‌های بعد را به جدی‌گرفتن رؤیاهایشان تشویق کنم.',aboutApproachLabel:'چیزی که به کارم می‌آورم',aboutApproach:'برای پشتکار، تعهد و استفاده از هر فرصت ارزش قائلم. در طول مسیر دانشگاه، تلاش کرده‌ام از مرزهای رشته‌ام فراتر بروم، زمینه‌های ناآشنا را تجربه کنم و از همکاری با افراد گوناگون یاد بگیرم.',interestStripIndex:'زمینه‌هایی که به کشف آن‌ها علاقه دارم',interestStripTitle:'کنجکاوی خلاقانه در گستره‌ای وسیع.',
    projectsIndex:'۰۲ — نمونه‌کارهای منتخب',projectsHeading:'پروژه‌ها، آدم‌ها<br>و <em>امکان‌های تازه.</em>',projectsAside:'منتخبی از پروژه‌های دانشگاهی، گروهی و داوطلبانه در حوزهٔ تئاتر، تئاتر موزیکال، اجرای دیجیتال و فعالیت اجتماعی.',
    projectsCount:'<strong>۰۹</strong> پروژه · ۲۰۲۳ تا ۲۰۲۶',projectsHint:'برای خواندن جزئیات و سهم من در هر پروژه، آن را انتخاب کنید.',readProject:'مشاهدهٔ جزئیات پروژه',projectRoleLabel:'نقش و مشارکت من',
    typePerformance:'تئاتر و اجرا',typeProduction:'تولید و طراحی',typeDigital:'اجرای دیجیتال',typeCommunity:'پروژهٔ اجتماعی',typeResearch:'پژوهش و اجرا',
    quoteText:'جایی که از آن آمده‌ای، نباید تعیین کند<br><em>تا کجا می‌توانی پیش بروی.</em>',quoteCredit:'باوری که مسیرم را روشن می‌کند',
    experienceIndex:'۰۳ — سوابق و مسئولیت‌ها',experienceHeading:'یادگیری از مسیر تجربه؛<br><em>همکاری و مشارکت.</em>',experienceAside:'سوابق کاری، داوطلبانه و فعالیت‌های انجمنی در کنار تحصیل و فعالیت‌های خلاقانه.',experienceTag:'فراتر از کلاس درس',experienceSubheading:'آدم‌ها، فضاها<br>و هدفی مشترک.',experienceIntro:'در کنار فعالیت‌های هنری، مسئولیت‌هایی در حوزهٔ خدمات دانشجویی، ادارهٔ فضای تئاتر، فعالیت داوطلبانه و مدیریت انجمن‌های دانشگاه لیدز بر عهده داشته‌ام.',
    skillsIndex:'۰۴ — مهارت‌ها و آموخته‌ها',skillsHeading:'مسیر هنری‌ای که<br><em>همچنان گسترش می‌یابد.</em>',skillsAside:'مهارت‌های خلاقانه، فنی و گروهی که از طریق تحصیل، تمرین و مشارکت در پروژه‌ها پرورش یافته‌اند.',
    skillCreativeTitle:'اجرا و فعالیت خلاقانه',skillCreativeText:'بازیگری و تفسیر شخصیت، صدا و روایت، تئاتر فیزیکال و حرکت، توسعهٔ ایده‌های خلاقانه، طراحی بصری و اجرای گروهی.',skillDigitalTitle:'ابزارهای دیجیتال و طراحی',skillDigitalText:'تجربهٔ عملی در تهیه و تنظیم اسناد و ساخت محتوای بصری و ارتباطی.',confidentLevel:'مسلط',trainingTitle:'تحصیلات و آموزش‌های پیشین',languageTitle:'زبان‌ها',languageNote:'در اطلاعات ارسالی، سطح تسلط به زبان اشاره مشخص نشده است.',developmentLabel:'زمینه‌هایی که می‌خواهم در آن‌ها رشد کنم',developmentTitle:'هدف‌هایی که برایشان تلاش می‌کنم.',developmentIntro:'این موارد هدف‌های یادگیری و زمینه‌هایی هستند که می‌خواهم از طریق تجربهٔ عملی در آن‌ها پیشرفت کنم.',developmentMusicalTitle:'تئاتر موزیکال و آواز',developmentMusicalText:'تقویت توانایی صوتی، به‌ویژه آواز کلاسیک و اپرا، و پیوند دادن آواز، بازیگری و حرکت در یک اجرای کامل.',developmentScreenTitle:'بازیگری مقابل دوربین',developmentScreenText:'شناخت تکنیک‌های دوربین، بیان ظریف احساسات و سازگارکردن اجرا با شیوه‌های گوناگون روایت تصویری.',developmentDirectingTitle:'کارگردانی',developmentDirectingText:'توسعهٔ روایت تصویری، همکاری با بازیگران و رساندن ایده‌های خلاقانه از مرحلهٔ شکل‌گیری تا تولید نهایی.',developmentWritingTitle:'فیلمنامه‌نویسی',developmentWritingText:'ساخت شخصیت‌های جذاب، نوشتن دیالوگ مؤثر، طراحی ساختار داستان و خلق متن‌های مستقل.',
    softSkillsLabel:'توانمندی‌های فردی و گروهی',softSkills:'کار گروهی · تفکر خلاق · ارتباط مؤثر · سازگاری · پژوهش و یادگیری مستقل · حل مسئله · مدیریت زمان',
    educationLabel:'سوابق تحصیلی',educationTitle:'دانشگاه لیدز',educationDetail:'کارشناسی با درجهٔ ممتاز · تئاتر و اجرا',educationDegree:'کارشناسی با درجهٔ ممتاز',
    contactIndex:'۰۵ — تماس',contactHeading:'بیایید گفت‌وگویی<br>را آغاز کنیم.',contactText:'یا فقط سلامی بفرستید.',contactElsewhere:'راه‌های دیگر ارتباط',contactFooterLeft:'تئاتر و اجرا',instagramLabel:'اینستاگرام',linkedinLabel:'لینکدین',contactThanks:'ممنون که اینجا هستید.',
    footerCopy:'پورتفولیوی شخصی · تئاتر و اجرا',backTop:'بازگشت به بالا',dialogOverview:'معرفی پروژه',dialogRole:'نقش و مشارکت من',dialogMethods:'ابزارها و رویکردها',projectMaterialLabel:'دفترچه و مستندات کامل پروژه',openProjectMaterial:'مشاهده و باز کردن فایل کامل پروژه (PDF)',projectMaterialHint:'برای دیدن دفترچه کامل پروژه، طرح‌های تصویری و مستندات تکمیلی اینجا کلیک کنید.',closeDialog:'بستن جزئیات پروژه',
    experienceCurrent:'تاکنون',dateSepDec2026:'سپتامبر ۲۰۲۶ تا اکنون',date2023Current:'۲۰۲۳ تا اکنون',date2025_2026:'۲۰۲۵ تا ۲۰۲۶',date2024_2025:'۲۰۲۴ تا ۲۰۲۵',date2026:'۲۰۲۶ تا اکنون',date2025:'۲۰۲۵ تا ۲۰۲۶',
    levelOneTwo:'سطح ۱ و ۲',levelThree:'سطح ۳',native:'زبان مادری',beginner:'مقدماتی',signNoLevel:'سطح مشخص نشده'
  }
};

const projects = [
  {
    id:'antigone',photoFolder:'antigone',icon:'theater_comedy',art:'art-antigone',word:'CLASSICAL THEATRE',wordFa:'تئاتر کلاسیک',category:'performance',period:'September – December 2023',periodFa:'سپتامبر تا دسامبر ۲۰۲۳',institution:'Leeds Beckett University · Performance Texts — Semester 1',
    en:{title:'Antigone',summary:'A university production of Sophocles’ Greek tragedy, exploring the tension between personal morality, authority and social law.',role:'Tiresias & Greek Chorus performer',overview:'Antigone was an early university theatre production and an introduction to working with classical dramatic texts in a performance environment. The production explored the conflict between individual morality and authority, alongside themes of power, pride, gender inequality, freedom, destiny and social law.',contributions:['Performed Tiresias, the blind prophet of Thebes, exploring the character’s authority, presence and relationship with the other characters.','Performed as part of the Greek Chorus, contributing to the collective voice and the communication of the story’s themes and moral perspectives.','Worked with an existing dramatic text through character interpretation, script analysis, rehearsal and ensemble performance.'],tools:['Classical Greek theatre','Text-based theatre','Character development','Ensemble performance','Chorus work','Voice & speech','Physical expression','Script analysis']},
    fa:{title:'Antigone',summary:'اجرایی دانشگاهی از تراژدی یونانی سوفوکل که تنش میان اخلاق فردی، قدرت و قوانین اجتماعی را بررسی می‌کرد.',role:'بازیگر نقش تیرزیاس و عضو گروه همسرایان یونانی',overview:'Antigone یکی از نخستین تجربه‌های تئاتری دانشگاهی من و فرصتی برای کار با متون کلاسیک در فضای اجرا بود. این اثر تعارض میان اخلاق فردی و قدرت حاکم را در کنار موضوعاتی مانند قدرت، غرور، نابرابری جنسیتی، آزادی، سرنوشت و قانون اجتماعی بررسی می‌کرد.',contributions:['اجرای نقش تیرزیاس، پیشگوی نابینای تبس، با تمرکز بر اقتدار، حضور صحنه‌ای و ارتباط او با دیگر شخصیت‌ها.','حضور در گروه همسرایان یونانی و مشارکت در صدای جمعی اثر و انتقال مضمون‌ها و دیدگاه‌های اخلاقی داستان.','کار با متن نمایشی موجود از طریق تفسیر شخصیت، تحلیل متن، تمرین و اجرای گروهی.'],tools:['تئاتر یونان باستان','تئاتر مبتنی بر متن','شخصیت‌پردازی','اجرای گروهی','کار گروه همسرایان','بیان و صدا','بیان فیزیکی','تحلیل متن']}
  },
  {
    id:'inner-child',photoFolder:'inner-child',artworkPath:'images/project-artwork/inner-child-poster.webp',artworkBackdropPath:'images/project-artwork/inner-child-backdrop.webp',icon:'child_care',art:'art-inner',word:'MOVEMENT & MEMORY',wordFa:'حرکت و حافظه',category:'performance',period:'September 2024 – January 2025',periodFa:'سپتامبر ۲۰۲۴ تا ژانویهٔ ۲۰۲۵',institution:'Leeds Beckett University · Project Lab — Semester 1',
    en:{title:'Inner Child',summary:'An interdisciplinary performance about the relationship between childhood selves and adult identity, combining storytelling, acting and contemporary dance.',role:'Performer · creative development · scriptwriting · directing',overview:'Inner Child was an atmospheric, emotionally engaged theatre project about healing the inner child, self-discovery, memory and reconciliation with the past. The central storyline followed a young woman reconnecting with her younger self through a journal. A second storyline explored two friends encountering reflections of their younger selves. The staging used three areas representing Past, Present and Future in a tarot-inspired visual layout.',contributions:['Performed in the final production and contributed to the development and portrayal of characters.','Participated in the initial concept development, sharing ideas and helping shape the direction of the piece.','Contributed to scriptwriting, narrative development, dialogue and the emotional journey of the characters.','Participated in the directing process and contributed creative ideas to the staging and development of the performance.'],tools:['Acting & character development','Scriptwriting','Collaborative devising','Directing','Contemporary dance','Physical theatre & movement','Music & sound design','Lighting design','Set & stage design','Visual storytelling']},
    fa:{title:'Inner Child',summary:'اجرایی میان‌رشته‌ای دربارهٔ رابطهٔ خودِ کودک و هویت بزرگسالی، با ترکیب داستان‌گویی، بازیگری و رقص معاصر.',role:'اجراگر · توسعهٔ ایدهٔ خلاقانه · نگارش متن · مشارکت در کارگردانی',overview:'Inner Child پروژه‌ای تئاتری با فضاسازی احساسی دربارهٔ التیام کودک درون، خودشناسی، خاطره و آشتی با گذشته بود. خط اصلی داستان دربارهٔ زن جوانی بود که از طریق دفترچهٔ خاطراتش تلاش می‌کرد با خودِ کودکی‌اش ارتباط برقرار کند. خط داستانی دیگری نیز دو دوست را دنبال می‌کرد که بازتابی از گذشتهٔ خود را در رابطه‌شان می‌یافتند. طراحی صحنه با الهام از تاروت، سه محدوده برای گذشته، حال و آینده در نظر گرفته بود.',contributions:['اجرای بخشی از تولید نهایی و مشارکت در شکل‌گیری و پرداخت شخصیت‌ها.','مشارکت در توسعهٔ مفهوم اولیه، ارائهٔ ایده و کمک به شکل‌گیری مسیر کلی اثر.','همکاری در نگارش متن، توسعهٔ روایت، دیالوگ‌ها و مسیر احساسی شخصیت‌ها.','مشارکت در فرایند کارگردانی و ارائهٔ ایده‌های خلاقانه برای شکل‌گیری و اجرای صحنه‌ها.'],tools:['بازیگری و شخصیت‌پردازی','نگارش متن','خلق گروهی اثر','کارگردانی','رقص معاصر','تئاتر فیزیکال و حرکت','طراحی موسیقی و صدا','طراحی نور','طراحی صحنه و دکور','روایت تصویری']}
  },
  {
    id:'after-dinner',photoFolder:'after-dinner-joke',icon:'event_seat',art:'art-after-dinner',word:'STAGECRAFT & DESIGN',wordFa:'فن صحنه و طراحی',category:'production',period:'September – December 2024',periodFa:'سپتامبر تا دسامبر ۲۰۲۴',institution:'Leeds Beckett University · Design in Performing Arts — Semester 1',
    en:{title:'The After-Dinner Joke',summary:'A collaborative production of Caryl Churchill’s play, shaped around the visual atmosphere of an American charity television programme.',role:'Stage management · stagehand · production design',overview:'The production of Caryl Churchill’s The After-Dinner Joke explored the relationship between performance, production design and the technical work behind live theatre. The creative concept drew on the atmosphere and visual identity of an American charity television programme, bringing elements of television entertainment and fundraising culture into a theatrical setting.',contributions:['Contributed to set design and directly participated in constructing a Model Box to explore stage layout, furniture, props and spatial structure.','Took individual responsibility for aspects of props preparation, organisation and coordination.','Contributed to costume and visual design development, considering how visual elements could establish character and concept.','Supported rehearsal and production organisation through stage management responsibilities.','Worked as a Stagehand during the live performance, managing practical onstage tasks and props.'],tools:['Stage management','Stagehand & live performance support','Model Box construction','Set design & spatial planning','Props research & management','Costume research','Visual research & concept development','Rehearsal documentation','Production coordination']},
    fa:{title:'The After-Dinner Joke',summary:'تولیدی گروهی از نمایشنامهٔ کاریل چرچیل با الهام از فضای بصری برنامه‌های تلویزیونی خیریهٔ آمریکایی.',role:'مدیریت صحنه · دستیار اجرایی صحنه · طراحی تولید',overview:'در تولید The After-Dinner Joke اثر کاریل چرچیل، رابطهٔ میان اجرا، طراحی تولید و عناصر فنی پشت صحنه بررسی شد. ایدهٔ بصری گروه از حال‌وهوای برنامه‌های تلویزیونی خیریهٔ آمریکا الهام می‌گرفت و عناصر سرگرمی تلویزیونی و فرهنگ جمع‌آوری کمک مالی را به فضای تئاتر می‌آورد.',contributions:['مشارکت در طراحی صحنه و ساخت مستقیم ماکت Model Box برای بررسی چیدمان صحنه، مبلمان، وسایل و ساختار فضایی.','برعهده‌گرفتن مسئولیت مستقل در بخش‌هایی از آماده‌سازی، سازمان‌دهی و هماهنگی وسایل صحنه.','مشارکت در توسعهٔ طراحی لباس و عناصر بصری برای شکل‌دادن به هویت شخصیت‌ها و مفهوم اجرا.','پشتیبانی از سازمان‌دهی تمرین‌ها و فرایند تولید در قالب مسئولیت‌های مدیریت صحنه.','فعالیت به‌عنوان Stagehand در اجرای زنده و مدیریت کارهای عملی و وسایل روی صحنه.'],tools:['مدیریت صحنه','پشتیبانی اجرای زنده','ساخت ماکت Model Box','طراحی و برنامه‌ریزی فضایی صحنه','پژوهش و مدیریت وسایل صحنه','پژوهش طراحی لباس','پژوهش بصری و توسعهٔ ایده','مستندسازی تمرین‌ها','هماهنگی تولید']}
  },
  {
    id:'musical-theatre',photoFolder:'musical-theatre',artworkPath:'images/project-artwork/musical-theatre-poster-v2.webp',artworkBackdropPath:'images/project-artwork/musical-theatre-backdrop.webp',icon:'music_note',art:'art-musical',word:'VOICE · MOVEMENT · STAGE',wordFa:'صدا · حرکت · صحنه',category:'performance',period:'January – May 2025',periodFa:'ژانویه تا مهٔ ۲۰۲۵',institution:'Leeds Beckett University · Musical Theatre — Semester 2',
    en:{title:'Musical Theatre Performance',summary:'A company production exploring the combination of acting, singing and dance, with both ensemble and solo performance.',role:'Ensemble performer & solo performer — Luisa Del Forno',overview:'This collaborative production explored how acting, singing and movement work together in musical theatre. As part of the ensemble, I contributed to group performances, choreography and musical numbers. I also performed the song My Husband Makes Movies from the musical Nine as Luisa Del Forno.',contributions:['Participated as an ensemble member in group performances, collective choreography and musical numbers.','Performed the solo musical number My Husband Makes Movies from Nine, portraying Luisa Del Forno.','Explored the character’s personality, emotions and relationship with the story through acting, vocal expression and stage presence.'],tools:['Musical theatre performance','Solo singing','Acting through song','Character interpretation','Ensemble performance','Dance & choreography','Movement & physical expression','Vocal technique & musicality','Stage presence','Collaborative rehearsal']},
    fa:{title:'Musical Theatre Performance',summary:'تولیدی گروهی برای تجربهٔ پیوند بازیگری، آواز و رقص؛ با اجراهای گروهی و تک‌نفره.',role:'اجراگر گروهی و تک‌خوان — نقش Luisa Del Forno',overview:'این تولید گروهی به بررسی پیوند بازیگری، آواز و حرکت در تئاتر موزیکال پرداخت. به‌عنوان عضوی از گروه، در اجراهای جمعی، طراحی حرکت و شماره‌های موسیقایی مشارکت داشتم. همچنین قطعهٔ My Husband Makes Movies از موزیکال Nine را در نقش Luisa Del Forno به‌صورت تک‌نفره اجرا کردم.',contributions:['حضور به‌عنوان عضو گروه در اجراهای جمعی، طراحی حرکت گروهی و شماره‌های موسیقایی.','اجرای تک‌نفرهٔ قطعهٔ My Husband Makes Movies از موزیکال Nine در نقش Luisa Del Forno.','پرداخت شخصیت، احساسات و ارتباط او با داستان از طریق بازیگری، بیان صوتی و حضور صحنه‌ای.'],tools:['اجرای تئاتر موزیکال','آواز تک‌نفره','بازیگری از طریق آواز','تفسیر شخصیت','اجرای گروهی','رقص و طراحی حرکت','بیان فیزیکی و حرکت','تکنیک صدا و موسیقی','حضور صحنه‌ای','تمرین گروهی']}
  },
  {
    id:'dead-man-rising',photoFolder:'dead-man-rising',icon:'graphic_eq',art:'art-dead-man',word:'BODY · SOUND · TECHNOLOGY',wordFa:'بدن · صدا · فناوری',category:'digital',period:'September – December 2025',periodFa:'سپتامبر تا دسامبر ۲۰۲۵',institution:'University of Leeds · Digital Performance — Semester 1',
    en:{title:'Dead Man Rising',summary:'A collaborative digital performance exploring the relationship between the body, movement, sound and technology.',role:'Performer in a collaborative group project',overview:'The project explored the creative possibilities of digital performance through the interaction of physical movement, sound and technology. Workshop sessions investigated how everyday actions, body movements and gestures could generate sounds and communicate meaning. The final collaborative practical performance brought together physical expression, sound, movement and digital technology.',contributions:['Worked as a performer in the collaborative group project.','Explored practical relationships between action, sound and narration, including movement, spatial awareness and the use of objects.','Worked with performance scores including Everyday Action – Tying Shoelaces, Dead Man Rising, To the Lighthouse Storytelling, Environments, Here/Now and The Mirror.'],tools:['Echome digital interface & sensors','Sound design & experimentation','Physical movement','Kinesphere & kinesonic phrases','Spatial awareness & proxemics','Sound and movement composition','Props & found objects','Action, narration & sound relationships']},
    fa:{title:'Dead Man Rising',summary:'اجرایی دیجیتال و گروهی برای بررسی رابطهٔ بدن، حرکت، صدا و فناوری.',role:'اجراگر در یک پروژهٔ گروهی',overview:'این پروژه ظرفیت‌های خلاقانهٔ اجرای دیجیتال را از طریق تعامل حرکت فیزیکی، صدا و فناوری بررسی می‌کرد. در کارگاه‌ها تجربه شد که چگونه کنش‌های روزمره، حرکت بدن و ژست‌ها می‌توانند صدا تولید کنند و معنا بسازند. نتیجهٔ نهایی، اجرایی عملی و گروهی بود که بیان فیزیکی، صدا، حرکت و فناوری دیجیتال را کنار هم قرار می‌داد.',contributions:['فعالیت به‌عنوان اجراگر در پروژهٔ گروهی.','کاوش عملی رابطهٔ کنش، صدا و روایت از طریق حرکت، آگاهی فضایی و استفاده از اشیا.','کار با پارتیتورهای اجرایی شامل Everyday Action – Tying Shoelaces، Dead Man Rising، To the Lighthouse Storytelling، Environments، Here/Now و The Mirror.'],tools:['رابط دیجیتال و حسگرهای Echome','طراحی و آزمایش صدا','حرکت فیزیکی','کینسفر و عبارت‌های کینسونیک','آگاهی فضایی و پروکسیمیکس','ترکیب صدا و حرکت','وسایل صحنه و اشیای یافت‌شده','رابطهٔ کنش، روایت و صدا']}
  },
  {
    id:'dream-house',photoFolder:'dream-house',icon:'sensors',art:'art-dream',word:'SOUND & MOVEMENT INTERACTION',wordFa:'تعامل صدا و حرکت',category:'digital',period:'September – December 2025',periodFa:'سپتامبر تا دسامبر ۲۰۲۵',institution:'University of Leeds · Digital Performance (Sound and Movement Interaction) — Semester 1',
    en:{title:'Dream House',summary:'A collaborative digital performance about home, homelessness and belonging, using movement-responsive sound and physical storytelling.',role:'Performer · creative development · movement and sound interaction',overview:'Dream House explored home, homelessness, belonging and the relationship between physical spaces and personal experiences. The process combined physical movement, sound effects and digital technology. An important area of individual research was the Kinesphere: how personal movement space, body awareness and spatial relationships influence performance. Echome and motion-responsive sensors generated sounds in response to performers’ movements.',contributions:['Participated as a performer and active member of the creative development process.','Explored physical movement, body awareness and kinesphere through practical exercises.','Contributed to the development of the performance narrative and its scenes.','Worked with sound and movement interaction through the Echome technology, including assigned sound effects.','Participated in rehearsals, performance planning and refining transitions between scenes.','Adapted performance approaches in response to technical challenges with the Echome system.'],tools:['Echome interface & motion-responsive sensors','Metronome software','Sound design & experimentation','Physical theatre & movement','Kinesphere & kinesonic phrases','Spatial awareness & proxemics','Non-verbal storytelling','Improvisation & collaborative composition','Environmental and musical sound effects']},
    fa:{title:'Dream House',summary:'اجرایی دیجیتال و گروهی دربارهٔ خانه، بی‌خانمانی و حس تعلق با استفاده از صداهای واکنش‌گرا به حرکت و روایت فیزیکی.',role:'اجراگر · توسعهٔ خلاقانه · تعامل حرکت و صدا',overview:'Dream House به موضوع خانه، بی‌خانمانی، حس تعلق و رابطهٔ فضاهای فیزیکی با تجربه‌های شخصی می‌پرداخت. روند خلق اثر، حرکت فیزیکی، افکت‌های صوتی و فناوری دیجیتال را ترکیب می‌کرد. یکی از محورهای پژوهش فردی من مفهوم Kinesphere بود: اینکه فضای حرکتی شخصی، آگاهی بدنی و روابط فضایی چگونه بر اجرا اثر می‌گذارند. سیستم Echome و حسگرهای واکنش‌گرا به حرکت، در پاسخ به حرکات اجراگران صدا تولید می‌کردند.',contributions:['حضور به‌عنوان اجراگر و عضو فعال در فرایند توسعهٔ خلاقانهٔ اثر.','کاوش حرکت فیزیکی، آگاهی بدنی و کینسفر از طریق تمرین‌های عملی.','مشارکت در توسعهٔ روایت اجرا و صحنه‌های آن.','کار با تعامل صدا و حرکت از طریق فناوری Echome، از جمله افکت‌های صوتی تعیین‌شده.','مشارکت در تمرین‌ها، برنامه‌ریزی اجرا و اصلاح گذار میان صحنه‌ها.','سازگارکردن شیوهٔ اجرا در واکنش به چالش‌های فنی سیستم Echome.'],tools:['رابط Echome و حسگرهای واکنش‌گرا به حرکت','نرم‌افزار مترونوم','طراحی و تجربه‌گری صدا','تئاتر فیزیکال و حرکت','کینسفر و عبارت‌های کینسونیک','آگاهی فضایی و پروکسیمیکس','روایت غیرکلامی','بداهه‌پردازی و خلق گروهی','افکت‌های صوتی محیطی و موسیقایی']}
  },
  {
    id:'lady-macbeth',photoFolder:'lady-macbeth',artworkPath:'images/project-artwork/lady-macbeth-poster-v2.webp',artworkBackdropPath:'images/project-artwork/lady-macbeth-backdrop.webp',icon:'flare',art:'art-lady',word:'FEMINIST & INTERCULTURAL THEATRE',wordFa:'تئاتر فمینیستی و بینافرهنگی',category:'performance',period:'September 2025 – January 2026',periodFa:'سپتامبر ۲۰۲۵ تا ژانویهٔ ۲۰۲۶',institution:'University of Leeds · Re-thinking Historic Theatre — Semester 1',
    en:{title:'A Feminist Reimagining of Lady Macbeth',summary:'A collaborative feminist and intercultural reinterpretation of Macbeth, exploring gender, power, identity and resistance.',role:'Research · creative development · performer · literary adaptation',overview:'This collaborative performance reinterpreted Shakespeare’s Macbeth through feminist and intercultural perspectives, focusing on Lady Macbeth and themes of gender expectations, power and patriarchal control. Developed by women from Iranian, Chinese, English and Filipino backgrounds, it explored how women’s experiences of oppression and resistance differ across cultures while sharing common themes.',contributions:['Conducted individual research into feminism in Iranian culture, including women’s rights, social restrictions, bodily autonomy and feminist resistance.','Developed the Iranian cultural section of the performance.','Performed an individual section inspired by Lady Macbeth’s “Unsex Me Here” monologue.','Explored the combination of Shakespeare’s text with Persian feminist literature, particularly poetry by Forough Farrokhzad.','Developed a visual concept using a thin, semi-transparent red scarf as a symbol connected to compulsory hijab, imposed identity, social control and resistance.'],tools:['Feminist & intercultural theatre','Physical theatre & embodied storytelling','Classical text interpretation','Monologue performance','Literary adaptation','Symbolism & visual storytelling','Costume and prop-based performance','Movement, gesture & voice','Collaborative devising']},
    fa:{title:'A Feminist Reimagining of Lady Macbeth',summary:'بازخوانی فمینیستی و میان‌فرهنگی مکبث با تمرکز بر جنسیت، قدرت، هویت و مقاومت.',role:'پژوهش · توسعهٔ ایدهٔ خلاقانه · بازیگری · اقتباس ادبی',overview:'این اجرای گروهی، نمایشنامهٔ Macbeth شکسپیر را از زاویه‌ای فمینیستی و میان‌فرهنگی بازخوانی می‌کرد و بر لیدی مکبث و موضوعاتی مانند انتظارات جنسیتی، قدرت و کنترل مردسالارانه تمرکز داشت. گروهی متشکل از زنان با پیشینه‌های ایرانی، چینی، انگلیسی و فیلیپینی اثر را شکل دادند و تفاوت‌ها و اشتراک‌های تجربهٔ سرکوب و مقاومت زنان در فرهنگ‌های مختلف را بررسی کردند.',contributions:['پژوهش فردی دربارهٔ فمینیسم در فرهنگ ایرانی، از جمله حقوق زنان، محدودیت‌های اجتماعی، اختیار بر بدن و شکل‌های مقاومت فمینیستی.','توسعه و شکل‌دهی بخش فرهنگی ایران در اجرا.','اجرای بخشی مستقل با الهام از مونولوگ مشهور “Unsex Me Here” لیدی مکبث.','بررسی ترکیب متن شکسپیر با ادبیات فمینیستی فارسی، به‌ویژه شعرهای فروغ فرخزاد.','توسعهٔ ایدهٔ بصری شال قرمز نازک و نیمه‌شفاف به‌عنوان نمادی مرتبط با حجاب اجباری، هویت تحمیل‌شده، کنترل اجتماعی و مقاومت.'],tools:['تئاتر فمینیستی و میان‌فرهنگی','تئاتر فیزیکال و روایت بدنی','تفسیر متون کلاسیک','اجرای مونولوگ','اقتباس ادبی','نمادپردازی و روایت تصویری','طراحی لباس و استفاده از اشیا','حرکت، ژست و بیان صوتی','خلق گروهی اثر']}
  },
  {
    id:'otley-lido',photoFolder:'otley-lido',documentPath:'images/projects/otley-lido/project-booklet.pdf',icon:'pool',art:'art-otley',word:'COMMUNITY · VISUAL COMMUNICATION',wordFa:'جامعه · ارتباط بصری',category:'community',period:'January – May 2026',periodFa:'ژانویه تا مهٔ ۲۰۲۶',institution:'University of Leeds · Collaborative Performance Project — Semester 2 · Otley Lido',institutionFa:'دانشگاه لیدز · پروژهٔ اجرای مشارکتی — نیمسال دوم · اوتلی لیدو',
    en:{title:'Imagining Otley Lido',summary:'A collaborative community project imagining a more welcoming and accessible future for Otley Lido through visual materials and public engagement.',role:'Visual design · illustrated maps · flyers · children’s creative materials',overview:'Imagining Otley Lido (also presented as “Otley Lido – Making a Splash”) explored ideas for the redevelopment and future of Otley Lido as a public community space. The project focused on welcoming and accessible design and creative ways to engage local residents, particularly children and younger generations.',contributions:['Created visual plans and illustrated concepts for the Otley Lido site as part of the group’s redevelopment ideas.','Designed illustrated maps showing the site layout and proposed community-space areas.','Contributed to informational flyer design to communicate the project’s ideas.','Designed colouring sheets for children at Westgate Primary School to introduce younger audiences to the project.','Collaborated with group members, shared planning and feedback, and adapted designs based on suggestions.'],tools:['Visual & graphic design','Illustrated site planning','Map and flyer design','Creative illustration','Children’s activity materials','Visual communication','Community-focused design','Collaborative planning & feedback']},
    fa:{title:'Imagining Otley Lido',summary:'پروژه‌ای گروهی و اجتماعی برای تصور آینده‌ای پذیرا و دسترس‌پذیرتر برای Otley Lido از طریق طراحی بصری و مشارکت عمومی.',role:'طراحی بصری · نقشه‌های مصور · بروشور · محتوای خلاقانه برای کودکان',overview:'پروژهٔ Imagining Otley Lido با عنوان فرعی “Otley Lido – Making a Splash” ایده‌هایی برای بازآفرینی و آیندهٔ Otley Lido به‌عنوان فضایی عمومی و اجتماعی بررسی می‌کرد. تمرکز پروژه بر ایجاد محیطی پذیرا و دسترس‌پذیر و یافتن راه‌های خلاقانه برای مشارکت ساکنان محلی، به‌ویژه کودکان و نسل جوان بود.',contributions:['تهیهٔ طرح‌های بصری و ایده‌های مصور برای محوطهٔ Otley Lido در چارچوب پیشنهادهای گروه برای بازآفرینی فضا.','طراحی نقشه‌های مصور برای نمایش چیدمان محوطه و بخش‌های پیشنهادی فضای اجتماعی.','مشارکت در طراحی بروشورهای اطلاع‌رسانی برای انتقال ایده‌های پروژه.','طراحی برگه‌های رنگ‌آمیزی برای کودکان مدرسهٔ Westgate Primary با هدف آشنایی مخاطبان کم‌سن‌تر با پروژه.','همکاری با اعضای گروه، مشارکت در برنامه‌ریزی و بازخوردگیری و اصلاح طرح‌ها بر اساس پیشنهادها.'],tools:['طراحی بصری و گرافیک','برنامه‌ریزی مصور سایت','طراحی نقشه و بروشور','تصویرسازی خلاقانه','محتوای فعالیت کودکان','ارتباط بصری','طراحی با رویکرد اجتماعی','برنامه‌ریزی و بازخورد گروهی']}
  },
  {
    id:'letter-landscape',photoFolder:'letter-to-the-landscape',icon:'graphic_eq',art:'art-landscape',word:'VERBAL CINEMA · SOUND',wordFa:'سینمای کلامی · صدا',category:'research',period:'June – August 2026',periodFa:'ژوئن تا اوت ۲۰۲۶',institution:'University of Leeds · Space@Design Gallery · Voluntary collaboration',
    en:{title:'Letter to the Landscape – Script as Score: A Tale of Two Films',summary:'A voluntary, sound-based performance lecture exploring literature, film, archives and memory through spoken language.',role:'Narrator 2 · performer',overview:'This voluntary collaboration with a PhD student was presented as a sound-only performance lecture exploring “verbal cinema”: reconstructing a cinematic world through sound and spoken language rather than visual images. Inspired by Emily Brontë’s Wuthering Heights and its cinematic history, the work brought together archival film material, contemporary research and a reworked soundtrack.',contributions:['Performed a contemporary essay as one of three voices in the sound-based performance.','Delivered a text reflecting on landscape, authorship and the instability of the archive.','Contributed a contemporary research perspective to the layered narrative.','Worked with the other performers to connect historical film material with contemporary interpretation.'],tools:['Voice & spoken-word performance','Text-based performance','Vocal expression & narration','Sound-based storytelling','Performance lecture','Collaborative performance','Rhythm, pacing & vocal delivery']},
    fa:{title:'Letter to the Landscape – Script as Score: A Tale of Two Films',summary:'اجرایی داوطلبانه و مبتنی بر صدا در قالب سخنرانی اجرایی؛ دربارهٔ ادبیات، سینما، آرشیو و حافظه از طریق زبان گفتاری.',role:'راوی دوم · اجراگر',overview:'این همکاری داوطلبانه با دعوت یک دانشجوی دکتری شکل گرفت و در قالب سخنرانی اجراییِ صرفاً صوتی ارائه شد. اثر مفهوم «سینمای کلامی» را بررسی می‌کرد؛ بازسازی جهان سینمایی از طریق صدا و زبان گفتاری، بدون نمایش تصویر. پروژه با الهام از رمان Wuthering Heights اثر امیلی برونته و تاریخ اقتباس‌های سینمایی آن، مواد آرشیوی، پژوهش معاصر و موسیقی بازپردازی‌شده را کنار هم قرار می‌داد.',contributions:['اجرای یک مقالهٔ معاصر به‌عنوان یکی از سه صدای حاضر در اجرای مبتنی بر صدا.','ارائهٔ متنی دربارهٔ چشم‌انداز، مؤلف‌بودن و ناپایداری آرشیو.','افزودن دیدگاه پژوهشی معاصر به روایت چندلایهٔ اثر.','همکاری با اجراگران دیگر برای ایجاد پیوند میان مواد سینمایی تاریخی و تفسیر معاصر.'],tools:['اجرا با صدا و گفتار','اجرای مبتنی بر متن','بیان صوتی و روایت','داستان‌گویی صوتی','سخنرانی اجرایی','اجرای مشارکتی','ریتم، مکث و شیوهٔ بیان']}
  }
  ,
  {
    id:'association',photoFolder:'association',icon:'groups',art:'art-community',word:'SOCIETY & COMMUNITY',wordFa:'انجمن و جامعه',category:'community',period:'Society & community events',periodFa:'رویدادهای انجمن و فعالیت‌های اجتماعی',institution:'University society activities',
    en:{title:'Association',summary:'A collection of society and community events, including Persian Food Night, a public awareness display and a formal gathering.',role:'University society and community activities',overview:'This collection brings together moments from university society and community events. The photographs document a Persian Food Night centred on shared food and cultural gathering, a public-facing awareness display, and a formal social event. Together, they reflect the social and cultural life surrounding student association activities.',contributions:['Persian Food Night: a cultural gathering bringing people together around Persian food and shared dining.','Community awareness display: a public-facing display featuring campaign materials and an Iranian flag.','Formal society gathering: a large social event bringing members of the wider community together.'],tools:['Cultural events','Community engagement','Society activities','Event participation','Cultural exchange']},
    fa:{title:'انجمن',summary:'مجموعه‌ای از رویدادهای انجمن و فعالیت‌های اجتماعی، شامل شب غذای ایرانی، نمایشگاه آگاهی‌رسانی و یک گردهمایی رسمی.',role:'فعالیت‌های انجمن دانشگاهی و اجتماعی',overview:'این مجموعه لحظاتی از رویدادهای انجمن و فعالیت‌های اجتماعی دانشگاه را گرد هم می‌آورد. تصاویر، شب غذای ایرانی با محوریت غذا و گردهمایی فرهنگی، یک نمایشگاه عمومی آگاهی‌رسانی و یک رویداد اجتماعی رسمی را ثبت می‌کنند. این فعالیت‌ها بخشی از زندگی اجتماعی و فرهنگی پیرامون فعالیت‌های انجمن دانشجویی را نشان می‌دهند.',contributions:['شب غذای ایرانی: گردهمایی فرهنگی با محوریت غذاهای ایرانی و صرف غذای جمعی.','نمایشگاه آگاهی‌رسانی: نمایش عمومی مطالب و پوسترهای مرتبط با یک کارزار اجتماعی در کنار پرچم ایران.','گردهمایی رسمی انجمن: رویدادی اجتماعی با حضور جمعی از اعضا و شرکت‌کنندگان.'],tools:['رویدادهای فرهنگی','تعامل اجتماعی','فعالیت‌های انجمن','مشارکت در رویدادها','تبادل فرهنگی']}
  }

];

const experiences = {
  en:[
    {title:'Duty Manager',organization:'Stage@Leeds · University of Leeds',date:'September 2026 – Present',description:'Undertaking Duty Manager shifts at the University of Leeds theatre venue.'},
    {title:'Student Experience Assistant',organization:'University of Leeds',date:'September 2026 – Present',description:'Working regular shifts in a student-facing role, supporting the student experience.'},
    {title:'President — Iranian Society',organization:'University of Leeds',date:'2026 – Present',description:'Leading the Iranian Society and taking responsibility for its activities and development.'},
    {title:'Student Ambassador',organization:'University of Leeds',date:'2023 – Present',description:'Representing the university through ambassador shifts, engaging with students and visitors and supporting university activities.'},
    {title:'Treasurer — Iranian Society',organization:'University of Leeds',date:'2025 – 2026',description:'Responsible for the society’s financial role and treasury-related activities.'},
    {title:'Front of House Volunteer',organization:'Stage@Leeds · University of Leeds',date:'2025 – 2026',description:'Voluntary involvement in front-of-house activities at the university theatre venue.'},
    {title:'Active Member — University Belly Dance Society',organization:'University of Leeds',date:'2025 – Present',description:'Taking part in university belly dance activities, competitions and group sessions.',photoFolder:'belly-dance',photoAlts:['Group performance at a university belly dance event','Society members in performance costumes','Belly dance society members together after a performance','Dancers performing under stage lighting']},
    {title:'Media Secretary — Iranian Society',organization:'University of Leeds',date:'2024 – 2025',description:'Responsible for media-related activities and communications within the society.'}
  ],
  fa:[
    {title:'مدیر شیفت (Duty Manager)',organization:'Stage@Leeds · دانشگاه لیدز',date:'سپتامبر ۲۰۲۶ تا اکنون',description:'انجام شیفت‌های مدیر مسئول در مجموعهٔ تئاتر دانشگاه لیدز.'},
    {title:'دستیار تجربهٔ دانشجویی',organization:'دانشگاه لیدز',date:'سپتامبر ۲۰۲۶ تا اکنون',description:'فعالیت در نقشی مرتبط با ارتباط مستقیم با دانشجویان و پشتیبانی از تجربهٔ دانشجویی.'},
    {title:'رئیس انجمن ایرانیان',organization:'دانشگاه لیدز',date:'۲۰۲۶ تا اکنون',description:'هدایت انجمن ایرانیان و برعهده‌داشتن مسئولیت فعالیت‌ها و توسعهٔ آن.'},
    {title:'سفیر دانشجویی',organization:'دانشگاه لیدز',date:'۲۰۲۳ تا اکنون',description:'نمایندگی دانشگاه در فعالیت‌ها و شیفت‌های سفیر دانشجویی و تعامل با دانشجویان و بازدیدکنندگان.'},
    {title:'خزانه‌دار انجمن ایرانیان',organization:'دانشگاه لیدز',date:'۲۰۲۵ تا ۲۰۲۶',description:'برعهده‌داشتن مسئولیت امور مالی و فعالیت‌های مرتبط با خزانه‌داری انجمن.'},
    {title:'داوطلب بخش پذیرش و راهنمای مخاطبان',organization:'Stage@Leeds · دانشگاه لیدز',date:'۲۰۲۵ تا ۲۰۲۶',description:'مشارکت داوطلبانه در فعالیت‌های بخش پذیرش و راهنمای مخاطبان در فضای تئاتر دانشگاه.'},
    {title:'عضو فعال انجمن رقص شکم دانشگاه',organization:'دانشگاه لیدز',date:'۲۰۲۵ تا اکنون',description:'مشارکت در فعالیت‌ها، مسابقات و جلسات گروهی انجمن رقص شکم دانشگاه.',photoFolder:'belly-dance',photoAlts:['اجرای گروهی در برنامهٔ انجمن رقص شکم دانشگاه','اعضای انجمن با لباس‌های اجرا','عکس گروهی اعضای انجمن پس از اجرا','اجرای رقص زیر نورپردازی صحنه']},
    {title:'مسئول رسانهٔ انجمن ایرانیان',organization:'دانشگاه لیدز',date:'۲۰۲۴ تا ۲۰۲۵',description:'مسئولیت فعالیت‌های رسانه‌ای و ارتباطات انجمن.'}
  ]
};

const skillTags = {
  en:['Acting & character interpretation','Voice & narration','Physical theatre & movement','Creative development','Visual design','Photography','Film making','Musical theatre'],
  fa:['بازیگری و تفسیر شخصیت','صدا و روایت','تئاتر فیزیکال و حرکت','توسعهٔ خلاقانه','طراحی بصری','عکاسی','فیلم‌سازی','تئاتر موزیکال']
};
const interests = {
  en:['Acting for Screen','Musical Theatre','Dance & Movement','Directing','Director of Photography (DOP)','Stage Management','Stage & Set Design','Costume Design','Classical Singing & Opera','Scriptwriting'],
  fa:['بازیگری مقابل دوربین','تئاتر موزیکال','رقص و حرکت','کارگردانی','مدیر فیلم‌برداری (DOP)','مدیریت صحنه','طراحی صحنه و دکور','طراحی لباس','آواز کلاسیک و اپرا','نگارش متن و فیلمنامه']
};

const training = {
  en:[
    {title:'Photography & Film Making',detail:'Guildford College · Art & Design programme',level:'Level 1 & Level 2'},
    {title:'Musical Theatre',detail:'Barnsley College',level:'Level 3'}
  ],
  fa:[
    {title:'عکاسی و فیلم‌سازی',detail:'Guildford College · دورهٔ هنر و طراحی',level:'سطح ۱ و ۲'},
    {title:'تئاتر موزیکال',detail:'Barnsley College',level:'سطح ۳'}
  ]
};
const languages = {
  en:[{name:'Persian (Farsi)',level:'Native'},{name:'English',level:'Native'},{name:'Kurdish (Sorani)',level:'Native'},{name:'Dutch',level:'Beginner'},{name:'Sign Language',level:'Level not specified'}],
  fa:[{name:'فارسی',level:'زبان مادری'},{name:'انگلیسی',level:'زبان مادری'},{name:'کردی (سورانی)',level:'زبان مادری'},{name:'هلندی',level:'مقدماتی'},{name:'زبان اشاره',level:'سطح مشخص نشده'}]
};


// Self-contained SVG icons: the interface remains legible when third-party icon fonts are unavailable.
const iconPaths = {
  arrow_downward:'<path d="M12 4v15M6 13l6 6 6-6"/>',
  arrow_outward:'<path d="M7 17 17 7M8 7h9v9"/>',
  arrow_upward:'<path d="M12 20V5M6 11l6-6 6 6"/>',
  auto_awesome:'<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/>',
  child_care:'<circle cx="12" cy="10" r="5.5"/><path d="M6.8 9.5c1.6 1.1 3.3 1.1 5.2 0 1.7-1 3.3-.9 5.1.2M9.5 12h.01M14.5 12h.01M9.5 15.5c1.6 1.1 3.4 1.1 5 0M12 2v1M4.2 4.2l.8.8M19 5l.8-.8"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  design_services:'<path d="m4 16 10-10 4 4L8 20H4v-4Z"/><path d="m12 8 4 4M16 4l1-2 1 2 2 1-2 1-1 2-1-2-2-1 2-1Z"/>',
  edit_note:'<path d="M4 6h12M4 11h9M4 16h6"/><path d="m14 17 5-5 2 2-5 5-3 1 1-3Z"/>',
  event_seat:'<path d="M7 4v7a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3V4M6 14l-1 6M18 14l1 6M6 17h12M9 14v3M15 14v3"/>',
  flare:'<path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1"/><circle cx="12" cy="12" r="3"/>',
  graphic_eq:'<path d="M4 9v6M8 5v14M12 8v8M16 3v18M20 7v10"/>',
  language:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  movie_filter:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 9 18-2M3 15l18-2M8 5l2 14M15 5l2 14"/>',
  music_note:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  north_east:'<path d="M7 17 17 7M8 7h9v9"/>',
  person:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  photo_camera:'<path d="M4 8h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9H2v-9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="3.5"/>',
  pool:'<path d="M3 8c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2M3 13c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2M3 18c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2"/>',
  school:'<path d="m2 10 10-6 10 6-10 6-10-6Z"/><path d="M6 13v5c4 3 8 3 12 0v-5M22 10v7"/>',
  sensors:'<circle cx="12" cy="12" r="2"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M4.9 4.9a10 10 0 0 0 0 14.2M19.1 4.9a10 10 0 0 1 0 14.2"/>',
  south:'<path d="M12 4v15M6 13l6 6 6-6"/>',
  theater_comedy:'<path d="M4 5h7a2 2 0 0 1 2 2v2a7 7 0 0 1-7 7H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/><path d="M6 9h.01M9 9h.01M5 12c1.5 1.2 3.5 1.2 5 0M14 7a6 6 0 0 1 6-2h1v9a6 6 0 0 1-6 6h-1"/>',
  translate:'<path d="M4 5h11M9.5 3v2M6 8c1 3 4 6 7 7M13 8c-1 3-4 6-7 7M16 21l3-8 3 8M17 18h4"/>',
  videocam:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
  work:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/>',
};
function iconSvg(name,id=''){
  const path=iconPaths[name]||iconPaths.auto_awesome;
  const idAttr=id?` id="${id}"`:'';
  return `<svg${idAttr} class="material-symbols-rounded" viewBox="0 0 24 24" role="img" aria-hidden="true" focusable="false"><g>${path}</g></svg>`;
}
function setIcon(element,name){
  if(!element)return;
  const id=element.id||'';
  element.outerHTML=iconSvg(name,id);
}
function upgradeIcons(scope=document){
  scope.querySelectorAll('span.material-symbols-rounded').forEach(element=>{
    const name=element.textContent.trim();
    const id=element.id||'';
    element.outerHTML=iconSvg(name,id);
  });
}

const root=document.documentElement;
const pageShell=document.querySelector('.page-shell');
const languageButtons=[...document.querySelectorAll('.language-toggle')];
const mobileNav=document.querySelector('.mobile-nav');
const menuButton=document.querySelector('.mobile-menu-btn');
const projectGrid=document.querySelector('#project-grid');
const projectDialog=document.querySelector('#project-dialog');
const dialogClose=document.querySelector('#dialog-close');
let currentLanguage='en';
let languageBusy=false;

// Folder-based project photos. The current archive manifest lists exact files
// for project galleries, while cards/backgrounds keep extension fallback support.
const PHOTO_EXTENSIONS=['jpg','jpeg','png','webp'];
const PROJECT_GALLERY_FILES = {"after-dinner-joke":["cover.jpeg","photo-01.jpeg","photo-02.jpg","photo-03.jpg","photo-04.jpg","photo-05.jpg","photo-06.jpg","photo-07.jpg","photo-08.jpg","photo-09.jpg"],"antigone":["cover.jpg","photo-01.jpg"],"association":["cover.jpg","photo-01.jpg","photo-02.jpg"],"dead-man-rising":["cover.jpg","photo-01.jpg"],"dream-house":["cover.jpg","photo-01.jpg","photo-02.jpg","photo-03.jpg","photo-04.jpg"],"letter-to-the-landscape":["cover.jpeg"],"otley-lido":["cover.jpg","photo-01.jpg"]};
function bindOptionalPhotoImages(scope=document){
  scope.querySelectorAll('img[data-photo-base]:not([data-photo-bound]),img[data-photo-src]:not([data-photo-bound])').forEach(img=>{
    img.dataset.photoBound='true';
    const exactSource=img.dataset.photoSrc;
    let base=img.dataset.photoBase;
    let extensionIndex=0;
    let coverFallbackAttempted=false;
    const removePhotoElement=()=>{
      const figure=img.closest('.dialog-photo');
      if(figure){
        const gallery=figure.parentElement;
        figure.remove();
        if(!gallery.querySelector('.dialog-photo'))gallery.hidden=true;
        return;
      }
      const activityFigure=img.closest('.experience-photo-item');
      if(activityFigure){
        const gallery=activityFigure.parentElement;
        activityFigure.remove();
        if(!gallery.querySelector('.experience-photo-item'))gallery.hidden=true;
        return;
      }
      const projectArt=img.closest('.project-art');
      if(projectArt){
        projectArt.classList.remove('project-art-photo','project-art-has-photo');
        img.remove();
        return;
      }
      const dialogArt=img.closest('.dialog-art');
      if(dialogArt){
        dialogArt.classList.remove('dialog-art-photo');
        img.remove();
        return;
      }
      img.remove();
    };
    const handleMissingPhoto=()=>{
      // Gallery manifest entries use exact filenames and should not probe
      // alternate extensions; card/backdrop base paths retain legacy fallback.
      if(exactSource){removePhotoElement();return;}
      if(extensionIndex<PHOTO_EXTENSIONS.length){
        img.src=`${base}.${PHOTO_EXTENSIONS[extensionIndex++]}`;
        return;
      }
      if(!coverFallbackAttempted && base.endsWith('/cover')){
        coverFallbackAttempted=true;
        base=base.replace(/\/cover$/,'/photo-01');
        extensionIndex=0;
        img.src=`${base}.${PHOTO_EXTENSIONS[extensionIndex++]}`;
        return;
      }
      removePhotoElement();
    };
    img.addEventListener('load',()=>{
      img.classList.add('is-loaded');
      const figure=img.closest('.dialog-photo');
      if(figure){
        figure.hidden=false;
        figure.parentElement.hidden=false;
      }
      const activityFigure=img.closest('.experience-photo-item');
      if(activityFigure){
        activityFigure.hidden=false;
        activityFigure.parentElement.hidden=false;
      }
    });
    img.addEventListener('error',handleMissingPhoto);
    if(exactSource){
      img.src=exactSource;
    }else if(base){
      img.src=`${base}.${PHOTO_EXTENSIONS[extensionIndex++]}`;
    }else{
      removePhotoElement();
    }
  });
}
function projectPhotoBase(project,slot){
  return `images/projects/${project.photoFolder}/${slot}`;
}
function persianDigits(value){return String(value).replace(/[0-9]/g,d=>'۰۱۲۳۴۵۶۷۸۹'[Number(d)]);}

function renderProjects(){
  const lang=currentLanguage;
  projectGrid.innerHTML=projects.map((project,index)=>{
    const copy=project[lang];
    const typeKey={performance:'typePerformance',production:'typeProduction',digital:'typeDigital',community:'typeCommunity',research:'typeResearch'}[project.category];
    const type=translations[lang][typeKey];
    const period=lang==='fa'?project.periodFa:project.period;
    const coverBase=projectPhotoBase(project,'cover');
    const cardNumber=lang==='fa'?persianDigits(String(index+1).padStart(2,'0')):String(index+1).padStart(2,'0');
    const designedCover=Boolean(project.artworkPath);
    const coverMarkup=designedCover
      ? `<img class="project-cover-image project-designed-cover" src="${project.artworkPath}" alt="${copy.title} — complete editorial poster artwork" loading="lazy">`
      : `<img class="project-cover-image" data-photo-base="${coverBase}" alt="${copy.title} — project cover" loading="lazy">`;
    return `<article class="project-card reveal is-visible">
      <div class="project-art ${project.art} ${designedCover?'project-art-designed':'project-art-photo project-art-has-photo'}">${coverMarkup}<span class="project-art-number">${cardNumber} / ${lang==='fa'?persianDigits(String(projects.length).padStart(2,'0')):String(projects.length).padStart(2,'0')}</span><span class="project-art-icon"><span class="material-symbols-rounded" aria-hidden="true">${project.icon}</span></span><span class="project-art-word">${lang==='fa'?project.wordFa:project.word}</span></div>
      <div class="project-card-body"><div class="project-card-meta"><span class="project-type">${type}</span><span class="project-period">${period}</span></div>
      <h3>${copy.title}</h3><p>${copy.summary}</p><div class="project-role"><span class="material-symbols-rounded" aria-hidden="true">person</span><span>${copy.role}</span></div></div>
      <button class="project-open" type="button" data-project-id="${project.id}" aria-label="${translations[lang].readProject}: ${copy.title}"><span class="project-open-label">${translations[lang].readProject}</span><span class="project-open-arrow"><span class="material-symbols-rounded" aria-hidden="true">north_east</span></span></button></article>`;
  }).join('');
  bindOptionalPhotoImages(projectGrid);
  projectGrid.querySelectorAll('[data-project-id]').forEach(button=>button.addEventListener('click',()=>openProject(button.dataset.projectId)));
}
function renderExperiences(){
  const list=experiences[currentLanguage];
  document.querySelector('#experience-list').innerHTML=list.map(item=>{
    const photoGallery=item.photoFolder?`<div class="experience-photo-gallery" hidden aria-label="${currentLanguage==='fa'?'تصاویر انجمن رقص شکم دانشگاه':'University Belly Dance Society photos'}">${['cover','photo-01','photo-02','photo-03'].map((slot,index)=>`<figure class="experience-photo-item" hidden><img data-photo-base="images/activities/${item.photoFolder}/${slot}" alt="${item.photoAlts[index]}" loading="eager"></figure>`).join('')}</div>`:'';
    return `<article class="timeline-item reveal is-visible"><div class="timeline-top"><h3>${item.title}</h3><span class="timeline-date">${item.date}</span></div><p class="timeline-organization">${item.organization}</p><p>${item.description}</p>${photoGallery}</article>`;
  }).join('');
  bindOptionalPhotoImages(document.querySelector('#experience-list'));
}
function renderSkills(){
  document.querySelector('#interest-list').innerHTML=interests[currentLanguage].map(item=>`<span class="interest-item"><span class="material-symbols-rounded" aria-hidden="true">arrow_outward</span>${item}</span>`).join('');
  document.querySelector('#creative-skill-tags').innerHTML=skillTags[currentLanguage].map(tag=>`<span class="skill-chip">${tag}</span>`).join('');
  document.querySelector('#training-list').innerHTML=training[currentLanguage].map(item=>`<div class="training-item"><strong>${item.title}</strong><span>${item.detail}</span><span>${item.level}</span></div>`).join('');
  document.querySelector('#language-list').innerHTML=languages[currentLanguage].map(item=>`<div class="language-item"><strong>${item.name}</strong><span>${item.level}</span></div>`).join('');
}
function renderDynamicContent(){renderProjects();renderExperiences();renderSkills();upgradeIcons(document);}

function openProject(id){
  const index=projects.findIndex(item=>item.id===id);
  if(index<0)return;
  const project=projects[index];
  const copy=project[currentLanguage];
  const typeKey={performance:'typePerformance',production:'typeProduction',digital:'typeDigital',community:'typeCommunity',research:'typeResearch'}[project.category];
  const dialogArt=document.querySelector('#dialog-art');
  dialogArt.className=project.artworkPath?`dialog-art dialog-art-designed ${project.art}`:'dialog-art dialog-art-photo';
  const mobileDialogView=window.matchMedia('(max-width:760px)').matches;
  const dialogCover=project.artworkPath
    ? `<img class="dialog-cover-image is-designed" src="${mobileDialogView?(project.artworkPath):(project.artworkBackdropPath||project.artworkPath)}" alt="${copy.title} — editorial project artwork" loading="eager">`
    : `<img class="dialog-cover-image" data-photo-base="${projectPhotoBase(project,'cover')}" alt="${copy.title} — project cover" loading="eager">`;
  dialogArt.innerHTML=`${dialogCover}<span class="material-symbols-rounded" id="dialog-icon" aria-hidden="true">${project.icon}</span><span class="dialog-art-index" id="dialog-index"></span>`;
  bindOptionalPhotoImages(dialogArt);
  const currentProjectNumber=currentLanguage==='fa'?persianDigits(String(index+1).padStart(2,'0')):String(index+1).padStart(2,'0');
  const totalProjectNumber=currentLanguage==='fa'?persianDigits(String(projects.length).padStart(2,'0')):String(projects.length).padStart(2,'0');
  document.querySelector('#dialog-index').innerHTML=`<span class="dialog-index-current">${currentProjectNumber}</span><span class="dialog-index-separator">/</span><span class="dialog-index-total">${totalProjectNumber}</span>`;
  document.querySelector('#dialog-index').setAttribute('aria-label',`${currentProjectNumber} / ${totalProjectNumber}`);
  document.querySelector('#dialog-category').textContent=translations[currentLanguage][typeKey];
  document.querySelector('#dialog-period').textContent=currentLanguage==='fa'?project.periodFa:project.period;
  document.querySelector('#dialog-title').textContent=copy.title;
  const galleryTargets=[
    document.querySelector('#dialog-gallery-overview'),
    document.querySelector('#dialog-gallery-role'),
    document.querySelector('#dialog-gallery-tools')
  ];
  // The cover used behind the panel is intentionally repeated in the first gallery.
  // The manifest contains every real image file in this project's own folder.
  const galleryFiles=project.artworkPath?[]:(PROJECT_GALLERY_FILES[project.photoFolder]||[]);
  const galleryGroups=[galleryFiles.slice(0,2),galleryFiles.slice(2,5),galleryFiles.slice(5)];
  galleryTargets.forEach((gallery,groupIndex)=>{
    gallery.innerHTML=galleryGroups[groupIndex].map(file=>{
      const isCover=(/^cover\./i).test(file);
      const photoNumber=Number((file.match(/photo-(\d+)/i)||[])[1]||0);
      const caption=isCover
        ? (currentLanguage==='fa'?'تصویر کاور پروژه':'Project cover')
        : (currentLanguage==='fa'?`تصویر پروژه ${persianDigits(photoNumber)}`:`Project photo ${String(photoNumber).padStart(2,'0')}`);
      const alt=isCover
        ? (currentLanguage==='fa'?`تصویر پس‌زمینه پروژه ${copy.title}`:`Project background image — ${copy.title}`)
        : `${copy.title} — ${caption}`;
      return `<figure class="dialog-photo" hidden tabindex="0" role="button" aria-label="${currentLanguage==='fa'?'برای بزرگ‌نمایی تصویر کلیک کنید':'Click to enlarge image'}"><img data-photo-src="images/projects/${project.photoFolder}/${file}" alt="${alt}" loading="eager"><span class="photo-zoom-hint" aria-hidden="true"><svg class="photo-zoom-icon" viewBox="0 0 24 24" focusable="false"><circle cx="10.5" cy="10.5" r="6.6"></circle><path d="M15.4 15.4 20.5 20.5M10.5 7.7v5.6M7.7 10.5h5.6"></path></svg></span><figcaption>${caption}</figcaption></figure>`;
    }).join('');
    gallery.hidden=galleryGroups[groupIndex].length===0;
    bindOptionalPhotoImages(gallery);
  });
  document.querySelector('#dialog-overview').textContent=copy.overview;
  document.querySelector('#dialog-role').textContent=copy.role;
  document.querySelector('#dialog-contributions').innerHTML=copy.contributions.map(item=>`<li>${item}</li>`).join('');
  document.querySelector('#dialog-tools').innerHTML=copy.tools.map(item=>`<span class="dialog-chip">${item}</span>`).join('');
  document.querySelector('#dialog-resources').hidden=!project.documentPath;
  document.querySelector('#dialog-resources').innerHTML=project.documentPath?`<div class="project-document-card"><div class="project-document-icon"><span class="material-symbols-rounded" aria-hidden="true">picture_as_pdf</span></div><div class="project-document-copy"><h3>${translations[currentLanguage].projectMaterialLabel}</h3><p>${translations[currentLanguage].projectMaterialHint}</p><a class="dialog-resource-link" href="${project.documentPath}" target="_blank" rel="noopener noreferrer"><span>${translations[currentLanguage].openProjectMaterial}</span><span class="material-symbols-rounded" aria-hidden="true">arrow_outward</span></a></div></div>`:'';
  if(project.documentPath)upgradeIcons(document.querySelector('#dialog-resources'));
  document.querySelector('#dialog-institution').textContent=currentLanguage==='fa'?(project.institutionFa||project.institution):project.institution;
  dialogClose.setAttribute('aria-label',translations[currentLanguage].closeDialog);
  if(projectCloseAnimation){projectCloseAnimation.cancel();projectCloseAnimation=null;}
  if(projectArtAnimation){projectArtAnimation.cancel();projectArtAnimation=null;}
  projectDialog.showModal();
  const dialogSheet=projectDialog.querySelector('.dialog-content');
  // Mobile detail view now scrolls as one continuous document, including its cover.
  projectDialog.scrollTop=0;
  dialogSheet.scrollTop=0;
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobileProjectView=window.matchMedia('(max-width:760px)').matches;
  if(!reduceMotion && typeof dialogSheet.animate==='function'){
    if(mobileProjectView){
      dialogSheet.animate(
        [
          {opacity:0,transform:'translate3d(0,28px,0) scale(.99)',filter:'blur(3px)'},
          {opacity:1,transform:'translate3d(0,-2px,0) scale(1)',filter:'blur(0px)',offset:.82},
          {opacity:1,transform:'translate3d(0,0,0) scale(1)',filter:'blur(0px)'}
        ],
        {duration:560,easing:'cubic-bezier(.16,1,.3,1)',fill:'both'}
      );
    }else{
      /* Keep the established desktop entrance exactly as it was. */
      dialogSheet.animate(
        [
          {opacity:0,transform:'translate3d(72px,0,0) scale(.975)',filter:'blur(7px)'},
          {opacity:1,transform:'translate3d(-7px,0,0) scale(1.004)',filter:'blur(0px)',offset:.78},
          {opacity:1,transform:'translate3d(0,0,0) scale(1)',filter:'blur(0px)'}
        ],
        {duration:720,easing:'cubic-bezier(.16,1,.3,1)',fill:'both'}
      );
    }
    const art=projectDialog.querySelector('.dialog-art');
    projectArtAnimation=art.animate(
      mobileProjectView
        ? [{opacity:.55,transform:'scale(1.025)'},{opacity:1,transform:'scale(1)'}]
        : [{opacity:.35,transform:'scale(1.035)'},{opacity:1,transform:'scale(1)'}],
      {duration:mobileProjectView?680:900,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'}
    );
  }
}
let projectCloseAnimation=null;
let projectArtAnimation=null;
function closeProject(){
  if(!projectDialog.open || projectCloseAnimation)return;
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dialogSheet=projectDialog.querySelector('.dialog-content');
  const art=projectDialog.querySelector('.dialog-art');
  if(reduceMotion || typeof dialogSheet.animate!=='function'){
    projectDialog.close();
    return;
  }
  const mobileProjectView=window.matchMedia('(max-width:760px)').matches;
  projectCloseAnimation=dialogSheet.animate(
    mobileProjectView
      ? [
          {opacity:1,transform:'translate3d(0,0,0) scale(1)',filter:'blur(0px)'},
          {opacity:0,transform:'translate3d(0,18px,0) scale(.99)',filter:'blur(2px)'}
        ]
      : [
          {opacity:1,transform:'translate3d(0,0,0) scale(1)',filter:'blur(0px)'},
          {opacity:0,transform:'translate3d(48px,0,0) scale(.985)',filter:'blur(4px)'}
        ],
    {duration:mobileProjectView?300:420,easing:'cubic-bezier(.4,0,1,1)',fill:'both'}
  );
  if(art && typeof art.animate==='function'){
    if(projectArtAnimation){projectArtAnimation.cancel();projectArtAnimation=null;}
    projectArtAnimation=art.animate(
      [{opacity:1,transform:'scale(1)'},{opacity:.35,transform:'scale(1.025)'}],
      {duration:420,easing:'ease-in',fill:'both'}
    );
  }
  projectCloseAnimation.onfinish=()=>{
    if(projectDialog.open)projectDialog.close();
    projectCloseAnimation=null;
    projectArtAnimation=null;
  };
  projectCloseAnimation.oncancel=()=>{projectCloseAnimation=null;};
}
dialogClose.addEventListener('click',closeProject);
projectDialog.addEventListener('cancel',event=>{event.preventDefault();closeProject();});
projectDialog.addEventListener('close',()=>{
  if(projectCloseAnimation){projectCloseAnimation.cancel();projectCloseAnimation=null;}
  if(projectArtAnimation){projectArtAnimation.cancel();projectArtAnimation=null;}
});
document.querySelectorAll('.back-top').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();window.scrollTo({top:0,left:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}));

const photoLightbox=document.querySelector('#photo-lightbox');
const photoLightboxClose=document.querySelector('#photo-lightbox-close');
const photoLightboxImage=document.querySelector('#photo-lightbox-image');
const photoLightboxCaption=document.querySelector('#photo-lightbox-caption');
let photoLightboxCloseAnimation=null;

function openPhotoLightbox(figure){
  const thumbnail=figure.querySelector('img');
  if(!thumbnail || !thumbnail.src)return;
  if(photoLightbox.open)return;
  photoLightboxImage.src=thumbnail.currentSrc || thumbnail.src;
  photoLightboxImage.alt=thumbnail.alt || '';
  photoLightboxCaption.textContent=figure.querySelector('figcaption')?.textContent || '';
  photoLightboxClose.setAttribute('aria-label',currentLanguage==='fa'?'بستن تصویر بزرگ‌شده':'Close enlarged photo');
  photoLightbox.showModal();
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches && typeof photoLightbox.animate==='function'){
    photoLightbox.animate(
      [{opacity:0},{opacity:1}],
      {duration:260,easing:'ease-out',fill:'both'}
    );
    photoLightbox.querySelector('.photo-lightbox-figure').animate(
      [{opacity:0,transform:'translateY(14px) scale(.94)'},{opacity:1,transform:'translateY(0) scale(1)'}],
      {duration:380,easing:'cubic-bezier(.16,1,.3,1)',fill:'both'}
    );
  }
  photoLightboxClose.focus({preventScroll:true});
}

function closePhotoLightbox(){
  if(!photoLightbox.open || photoLightboxCloseAnimation)return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof photoLightbox.animate!=='function'){
    photoLightbox.close();
    return;
  }
  photoLightboxCloseAnimation=photoLightbox.animate(
    [{opacity:1},{opacity:0}],
    {duration:220,easing:'ease-in',fill:'both'}
  );
  photoLightboxCloseAnimation.onfinish=()=>{
    if(photoLightbox.open)photoLightbox.close();
    photoLightboxCloseAnimation=null;
  };
  photoLightboxCloseAnimation.oncancel=()=>{photoLightboxCloseAnimation=null;};
}

photoLightboxClose.addEventListener('click',closePhotoLightbox);
photoLightbox.addEventListener('cancel',event=>{event.preventDefault();closePhotoLightbox();});
photoLightbox.addEventListener('click',event=>{if(event.target===photoLightbox)closePhotoLightbox();});
photoLightbox.addEventListener('close',()=>{
  if(photoLightboxCloseAnimation){photoLightboxCloseAnimation.cancel();photoLightboxCloseAnimation=null;}
  photoLightboxImage.removeAttribute('src');
});
projectDialog.addEventListener('click',event=>{
  const photoFigure=event.target.closest?.('.dialog-photo');
  if(photoFigure){openPhotoLightbox(photoFigure);return;}
  if(event.target===projectDialog)closeProject();
});
projectDialog.addEventListener('keydown',event=>{
  const photoFigure=event.target.closest?.('.dialog-photo');
  if(photoFigure && (event.key==='Enter' || event.key===' ')){
    event.preventDefault();
    openPhotoLightbox(photoFigure);
  }
});


function applyLanguage(language){
  currentLanguage=language==='fa'?'fa':'en';
  const isPersian=currentLanguage==='fa';
  root.lang=currentLanguage;
  root.dir=isPersian?'rtl':'ltr';
  document.body.classList.toggle('is-persian',isPersian);
  document.title=isPersian?'شیلان غلامی — پورتفولیوی تئاتر و اجرا':'Shilan Gholami — Theatre & Performance';
  const description=document.querySelector('meta[name="description"]');
  description.content=isPersian
    ?'پورتفولیوی شیلان غلامی؛ دانش‌آموختهٔ تئاتر و اجرا با نمونه‌کارهای تئاتر، اجرای دیجیتال و پروژه‌های اجتماعی.'
    :'Shilan Gholami — Theatre & Performance graduate, performer and creative collaborator. Explore selected theatre, digital performance and community projects.';
  document.querySelectorAll('[data-i18n]').forEach(element=>{
    const translated=translations[currentLanguage][element.dataset.i18n];
    if(translated!==undefined)element.textContent=translated;
  });
  document.querySelectorAll('[data-i18n-html]').forEach(element=>{
    const translated=translations[currentLanguage][element.dataset.i18nHtml];
    if(translated!==undefined)element.innerHTML=translated;
  });
  document.querySelectorAll('.language-code').forEach(element=>{element.textContent=isPersian?'FA':'EN';});
  languageButtons.forEach(button=>{
    const label=isPersian?'تغییر زبان به انگلیسی':'Switch language to Persian';
    button.setAttribute('aria-label',label);button.title=label;
  });
  document.querySelectorAll('.brand').forEach(brand=>brand.setAttribute('aria-label',isPersian?'صفحهٔ اصلی شیلان غلامی':'Shilan Gholami home'));
  document.querySelector('.desktop-nav').setAttribute('aria-label',isPersian?'پیمایش اصلی':'Main navigation');
  mobileNav.setAttribute('aria-label',isPersian?'منوی پیمایش موبایل':'Mobile navigation');
  document.querySelector('.contact-link-email')?.setAttribute('aria-label',isPersian?'نوشتن ایمیل برای شیلان غلامی در Gmail':'Compose an email to Shilan Gholami in Gmail');
  document.querySelector('.contact-social-list a[href*="instagram.com"]')?.setAttribute('aria-label',isPersian?'باز کردن صفحه اینستاگرام شیلان غلامی':'Open Shilan Gholami Instagram profile');
  document.querySelector('.contact-social-list a[href*="linkedin.com"]')?.setAttribute('aria-label',isPersian?'باز کردن پروفایل لینکدین شیلان غلامی':'Open Shilan Gholami LinkedIn profile');
  menuButton.setAttribute('aria-label',isPersian?(mobileNav.classList.contains('open')?'بستن منو':'بازکردن منو'):(mobileNav.classList.contains('open')?'Close menu':'Open menu'));
  renderDynamicContent();
  if(projectDialog.open){
    const title=document.querySelector('#dialog-title').textContent;
    const activeProject=projects.find(item=>item[currentLanguage].title===title)||projects.find(item=>item.en.title===title)||projects.find(item=>item.fa.title===title);
    if(activeProject){const currentId=activeProject.id;projectDialog.close();openProject(currentId);}
  }
}
function persistLanguage(language){try{localStorage.setItem('shilan-portfolio-language-v3',language);}catch(error){/* Storage may be disabled. */}}
function switchLanguage(){
  if(languageBusy)return;
  const nextLanguage=currentLanguage==='en'?'fa':'en';
  const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reducedMotion){applyLanguage(nextLanguage);persistLanguage(nextLanguage);return;}
  languageBusy=true;
  const regions=[...document.querySelectorAll('.topbar,.mobile-nav,.hero,.intro-band,.about,.projects,.quote-section,.experience,.skills,.education,.contact,.footer')];
  regions.forEach(region=>{region.classList.remove('language-cascade-visible');region.classList.add('language-cascade-target','language-cascade-pending');});
  void pageShell.offsetHeight;
  applyLanguage(nextLanguage);persistLanguage(nextLanguage);
  const stagger=112;const fadeDuration=720;
  regions.forEach((region,index)=>window.setTimeout(()=>{region.classList.remove('language-cascade-pending');region.classList.add('language-cascade-visible');},index*stagger));
  const totalDuration=(regions.length-1)*stagger+fadeDuration+100;
  window.setTimeout(()=>{regions.forEach(region=>region.classList.remove('language-cascade-target','language-cascade-pending','language-cascade-visible'));languageBusy=false;},totalDuration);
}
languageButtons.forEach(button=>button.addEventListener('click',switchLanguage));

function closeMobileMenu(){
  mobileNav.classList.remove('open');mobileNav.setAttribute('aria-hidden','true');menuButton.setAttribute('aria-expanded','false');
  menuButton.setAttribute('aria-label',currentLanguage==='fa'?'بازکردن منو':'Open menu');
  setIcon(menuButton.querySelector('.material-symbols-rounded'),'menu');
}
menuButton.addEventListener('click',()=>{
  const isOpen=mobileNav.classList.toggle('open');
  mobileNav.setAttribute('aria-hidden',String(!isOpen));menuButton.setAttribute('aria-expanded',String(isOpen));
  menuButton.setAttribute('aria-label',currentLanguage==='fa'?(isOpen?'بستن منو':'بازکردن منو'):(isOpen?'Close menu':'Open menu'));
  setIcon(menuButton.querySelector('.material-symbols-rounded'),isOpen?'close':'menu');
});
mobileNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMobileMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&mobileNav.classList.contains('open'))closeMobileMenu();});

const revealItems=[...document.querySelectorAll('.reveal')];
if('IntersectionObserver'in window){
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target);}}),{threshold:.1});
  revealItems.forEach(element=>revealObserver.observe(element));
}else revealItems.forEach(element=>element.classList.add('is-visible'));

const navLinks=[...document.querySelectorAll('.desktop-nav .nav-link')];
const navTargets=[...document.querySelectorAll('main section[id]')];
if('IntersectionObserver'in window){
  const navObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')===`#${entry.target.id}`));}),{rootMargin:'-35% 0px -55% 0px'});
  navTargets.forEach(section=>navObserver.observe(section));
}

let savedLanguage='en';
try{const stored=localStorage.getItem('shilan-portfolio-language-v3')||localStorage.getItem('shilan-portfolio-language-v2')||localStorage.getItem('shilan-portfolio-language-v1');if(stored==='fa'||stored==='en')savedLanguage=stored;}catch(error){/* Storage may be disabled. */}
applyLanguage(savedLanguage);
bindOptionalPhotoImages(document);
