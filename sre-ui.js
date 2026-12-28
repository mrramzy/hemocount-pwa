/* Smart Review UI adapter — no patient data is stored or sent by this module. */
(()=>{
"use strict";
const host=document.getElementById("smartReview");
if(!host||!globalThis.HemoSRE)return;
const $=id=>document.getElementById(id);
const spec=[["WBC","10⁹/L"],["RBC","10¹²/L"],["Hb","g/dL"],["Hct","%"],["MCV","fL"],["MCH","pg"],["MCHC","g/dL"],["RDW","% (CV)"],["PLT","10⁹/L"]];
const strings={
 en:{
 title:"Smart Review",local:"Offline",intro:"Review the active smear and optional CBC before reporting.",
 diff:"Differential",morph:"Morphology",report:"Report",open:"Open",recorded:"findings recorded",notRecorded:"Not recorded",
 cbc:"CBC values",optional:"Optional · enter only available values in the displayed units.",refs:"Laboratory reference intervals",refsHelp:"Save intervals for this operator on this device. Confirm they are appropriate for each sample. Blank pairs remain unset.",low:"Lower",high:"Upper",saveRefs:"Save intervals",refSaved:"Intervals saved.",refError:"Enter both limits with lower < upper, or leave both blank.",refStorage:"Could not save intervals.",applyRefs:"Use saved intervals for this sample (age, sex and clinical context verified).",noRefs:"No saved intervals. Values can still be calculated.",hasRefs:"Saved interval pairs",
 correction:"WBC correction status",unknown:"Unknown / not verified",corrected:"Confirmed: WBC excludes NRBC",correctionHint:"Absolute differential is calculated only when WBC status is confirmed and the manual count is complete.",
 advanced:"Additional review inputs",sch:"Schistocyte quantitation (optional)",examined:"RBC examined",found:"Schistocytes counted",population:"Population",adult:"Adult",term:"Term neonate",preterm:"Preterm neonate",selectPop:"Select population",analyzer:"Analyzer flags (only if actually reported)",clumps:"Platelet clumps",fragments:"RBC fragments / FRC",unreliable:"WBC unreliable",leftShift:"Left shift",nrbcFlag:"NRBC flag",
 run:"Review sample",clear:"Clear review inputs",ready:"",reviewed:"Review updated.",empty:"Enter CBC values or record differential / morphology. CBC is not required for smear review.",result:"Review results",waiting:"Results will appear here after review.",changed:"Inputs changed. Review again before drafting.",caseChanged:"New sample: previous Smart Review inputs cleared.",invalid:"Invalid value. Use non-negative finite numbers; red cell indices must be positive.",noInput:"No observations entered. Record at least one finding or CBC value.",noFlags:"No targeted review prompts triggered. This does not establish a normal smear.",facts:"CBC findings",within:"Within supplied interval",below:"Below interval",above:"Above interval",noInterval:"Not classified",missing:"Missing",count:"Cells counted",complete:"Target reached",incomplete:"Target not reached",noDiff:"No differential recorded",abs:"Absolute (10⁹/L)",percent:"% of counted WBC",smudge:"Smudge cells are excluded from the SRE denominator. Resolve any unclassified cells using local SOP before reporting absolute results.",nrbc:"NRBC per 100 WBC",review:"Guided review",verify:"Reviewed",draft:"Guided report draft",draftHelp:"Only recorded observations and review notes. Verify and edit before release.",make:"Create draft",copy:"Copy draft",copied:"Draft copied.",copyFail:"Copy unavailable. Select and copy the draft manually.",draftLabel:"Editable draft — not a released report",draftGate:"Review each prompt before creating a draft. Acknowledgement does not resolve or approve a finding.",indices:"Microcytosis indices",indexHelp:"Calculated from entered CBC. Published screening cutoffs vary by population; these are not diagnostic and are not combined into a score.",context:"Confirm these screening indices are appropriate in this microcytic anemia context.",noContext:"Direction is withheld unless Hb and MCV are below confirmed local intervals and context is confirmed.",btt:"Below cutoff · BTT-associated direction",ida:"Above cutoff · IDA-associated direction",boundary:"At cutoff · indeterminate",uninterpreted:"Calculated only",requires:"Needs",cutoff:"Study cutoff",seeAll:"All available indices",sources:"Scientific references",consistency:"CBC arithmetic cross-check",calc:"Calculated",obs:"Entered",diffValue:"Difference",calcHint:"Descriptive differences only. Verify analyzer method and rounding; no automated rejection.",
 noCBC:"CBC not entered",morphTitle:"Recorded morphology",noneMorph:"No morphology recorded (not evidence of normal morphology).",pltEstimate:"Platelet estimate",plateletDecreased:"Decreased",plateletIncreased:"Increased",
 priority:"Priority review",check:"Verify",pBlast:"Blasts or Auer rods recorded. Verify morphology and follow local escalation SOP.",pLymph:"Unusual lymphoid cells recorded. Review morphology and local specialist review criteria.",pLeft:"Immature granulocytic cells recorded. Review maturation pattern and CBC.",pBands:"Bands recorded. Assess against the local differential reference.",pAtyp:"Atypical lymphocytes recorded. Review reactive versus abnormal morphology.",pNrbc:"NRBC recorded. Verify WBC correction status before absolute differential.",pSmudge:"Smudge cells recorded. Resolve classification and denominator per laboratory SOP.",pClump:"Platelet aggregates or satellitism recorded. Verify count reliability and sample integrity.",pPlt:"Platelet estimate and CBC platelet count differ in direction. Verify smear estimate and analyzer result.",pSch:"Schistocytes recorded. Quantify using a validated method; grade alone does not establish a percentage.",pSchQC:"Schistocyte count is incomplete or invalid. Use a valid numerator and at least 1000 RBCs.",pSchPop:"Specify population before interpreting the schistocyte percentage.",pSchHigh:"Schistocytes exceed the population reference; assess with clinical and morphologic context.",pSchPreterm:"Schistocytes exceed the preterm reference. Expert review is needed.",pGrade:"Recorded grade differs from the ICSH 2015 two-tier grading for this feature. Review against the local SOP; no automatic conversion.",pHb:"Hb is below the confirmed interval. Review MCV, RDW and RBC morphology.",pMultiple:"More than one CBC cell-line parameter is below its confirmed interval. Verify results and smear.",pMicro:"Microcytic anemia pattern relative to confirmed intervals. Review iron status and hemoglobinopathy assessment as appropriate; indices alone do not distinguish mixed causes.",pToxic:"Toxic neutrophil changes recorded. Review with differential and clinical information.",pParasite:"Possible hemoparasite recorded. Verify microscopy and follow local urgent reporting SOP.",pAgglut:"RBC agglutination recorded. Verify CBC index reliability and sample handling per SOP.",pWbc:"WBC correction status is not verified. Absolute differential is withheld.",pIncomplete:"Differential is incomplete. Final percentages and absolute values are withheld until target is reached.",pAnalyzerClump:"Analyzer platelet clump flag: check sample integrity and smear.",pAnalyzerFrc:"Analyzer fragment flag: verify by microscopy.",pAnalyzerWbc:"Analyzer WBC reliability flag: verify specimen and repeat measurement according to SOP.",pAnalyzerLeft:"Analyzer left-shift flag: apply local smear review SOP.",pAnalyzerNrbc:"Analyzer NRBC flag: verify NRBC and WBC correction.",pReferences:"CBC intervals not confirmed or incomplete. No classification is inferred for those values.",pSchCount:"Schistocytes quantified",draftHeading:"DRAFT — Smart Review / expert verification required",draftReviewed:"Review items acknowledged (not final approval)",draftFooter:"Prepared offline. Review and authorize according to laboratory SOP. No automatic diagnosis or release."
 },
 fa:{
 title:"بازبینی هوشمند",local:"آفلاین",intro:"بازبینی اسمیر فعال و CBC پیش از گزارش نهایی.",
 diff:"دیفرانسیل",morph:"مورفولوژی",report:"گزارش",open:"باز کردن",recorded:"یافته ثبت‌شده",notRecorded:"ثبت نشده",
 cbc:"مقادیر CBC",optional:"اختیاری؛ فقط مقادیر در دسترس را با واحد درج‌شده وارد کنید.",refs:"محدوده‌های مرجع آزمایشگاه",refsHelp:"بازه‌ها برای کاربر همین دستگاه ذخیره می‌شوند. تناسب آن‌ها را برای هر نمونه تأیید کنید. بازه خالی اعمال نمی‌شود.",low:"حد پایین",high:"حد بالا",saveRefs:"ذخیره بازه‌ها",refSaved:"بازه‌ها ذخیره شدند.",refError:"هر دو حد را با ترتیب صحیح وارد کنید یا هر دو را خالی بگذارید.",refStorage:"ذخیره بازه‌ها ناموفق بود.",applyRefs:"بازه‌های ذخیره‌شده برای این نمونه مناسب‌اند (سن، جنس و شرایط بالینی بررسی شده).",noRefs:"بازه مرجع ذخیره نشده؛ محاسبه شاخص‌ها امکان‌پذیر است.",hasRefs:"بازه مرجع ثبت‌شده",
 correction:"وضعیت اصلاح WBC",unknown:"نامشخص / تأیید نشده",corrected:"تأیید شده: WBC بدون احتساب NRBC",correctionHint:"مقادیر مطلق دیفرانسیل فقط با تأیید وضعیت WBC و تکمیل شمارش دستی محاسبه می‌شوند.",
 advanced:"اطلاعات تکمیلی بازبینی",sch:"شمارش کمی شیستوسیت (اختیاری)",examined:"تعداد RBC بررسی‌شده",found:"تعداد شیستوسیت",population:"گروه جمعیتی",adult:"بزرگسال",term:"نوزاد ترم",preterm:"نوزاد نارس",selectPop:"انتخاب گروه",analyzer:"فلگ‌های دستگاه (فقط در صورت ثبت واقعی)",clumps:"تجمع پلاکتی",fragments:"قطعات RBC / FRC",unreliable:"WBC غیرقابل اعتماد",leftShift:"شیفت به چپ",nrbcFlag:"فلگ NRBC",
 run:"بازبینی نمونه",clear:"پاک کردن داده‌های بازبینی",ready:"",reviewed:"نتایج بازبینی به‌روز شدند.",empty:"CBC را وارد کنید یا دیفرانسیل / مورفولوژی را ثبت کنید. CBC برای بازبینی اسمیر اجباری نیست.",result:"نتیجه بازبینی",waiting:"پس از بازبینی، نتایج اینجا نمایش داده می‌شوند.",changed:"اطلاعات تغییر کرد؛ پیش از تهیه پیش‌نویس دوباره بازبینی کنید.",caseChanged:"نمونه جدید: اطلاعات بازبینی نمونه قبلی پاک شد.",invalid:"مقدار نامعتبر است. عدد متناهی و غیرمنفی وارد کنید؛ اندکس‌های RBC باید مثبت باشند.",noInput:"داده‌ای ثبت نشده؛ حداقل یک یافته یا پارامتر CBC وارد کنید.",noFlags:"موردی از قواعد بازبینی فعال نشد؛ این به معنای طبیعی بودن اسمیر نیست.",facts:"یافته‌های CBC",within:"در محدوده واردشده",below:"کمتر از محدوده",above:"بیشتر از محدوده",noInterval:"بدون طبقه‌بندی",missing:"وارد نشده",count:"سلول شمارش‌شده",complete:"شمارش به هدف رسیده",incomplete:"شمارش به هدف نرسیده",noDiff:"دیفرانسیل ثبت نشده",abs:"مطلق (10⁹/L)",percent:"درصد از WBC شمارش‌شده",smudge:"اسمادج سل از مخرج شمارش موتور حذف شده است. پیش از گزارش مقادیر مطلق، طبقه‌بندی سلول‌ها را طبق SOP بررسی کنید.",nrbc:"NRBC در ۱۰۰ WBC",review:"بازبینی هدایت‌شده",verify:"بررسی شد",draft:"پیش‌نویس گزارش هدایت‌شده",draftHelp:"فقط یافته‌های ثبت‌شده و نکات بازبینی؛ پیش از صدور بررسی و ویرایش شود.",make:"ساخت پیش‌نویس",copy:"کپی پیش‌نویس",copied:"پیش‌نویس کپی شد.",copyFail:"کپی در دسترس نیست؛ متن را دستی انتخاب و کپی کنید.",draftLabel:"پیش‌نویس قابل ویرایش — گزارش تأییدشده نیست",draftGate:"پیش از ساخت پیش‌نویس، نکات بازبینی را بررسی کنید. علامت زدن به معنی رفع یا تأیید نهایی یافته نیست.",indices:"شاخص‌های افتراقی میکروسیتوز",indexHelp:"محاسبه از CBC واردشده؛ آستانه‌های پژوهشی وابسته به جمعیت‌اند، تشخیصی نیستند و به امتیاز ترکیبی تبدیل نمی‌شوند.",context:"تأیید می‌کنم کاربرد شاخص‌های غربالگری برای زمینه کم‌خونی میکروسیتیک این نمونه مناسب است.",noContext:"جهت شاخص فقط با Hb و MCV پایین‌تر از بازه مرجع تأییدشده و تأیید زمینه نمونه نمایش داده می‌شود.",btt:"زیر آستانه · جهت مرتبط با بتاتالاسمی مینور",ida:"بالای آستانه · جهت مرتبط با فقر آهن",boundary:"روی آستانه · نامعین",uninterpreted:"صرفاً محاسبه",requires:"نیازمند",cutoff:"آستانه پژوهشی",seeAll:"تمام شاخص‌های موجود",sources:"منابع علمی",consistency:"کنترل محاسباتی CBC",calc:"محاسبه‌شده",obs:"واردشده",diffValue:"اختلاف",calcHint:"اختلاف صرفاً توصیفی است؛ روش دستگاه و گرد کردن اعداد بررسی شود. رد خودکار وجود ندارد.",
 noCBC:"CBC وارد نشده",morphTitle:"مورفولوژی ثبت‌شده",noneMorph:"یافته مورفولوژی ثبت نشده؛ به معنای طبیعی بودن نیست.",pltEstimate:"تخمین پلاکت",plateletDecreased:"کاهش‌یافته",plateletIncreased:"افزایش‌یافته",
 priority:"بازبینی در اولویت",check:"بررسی",pBlast:"بلاست یا آوئر راد ثبت شده است؛ مورفولوژی را تأیید و طبق دستورالعمل آزمایشگاه ارجاع دهید.",pLymph:"سلول لنفوئیدی غیرمعمول ثبت شده است؛ مورفولوژی و معیارهای ارجاع تخصصی بررسی شود.",pLeft:"پیش‌سازهای گرانولوسیتی ثبت شده‌اند؛ الگوی بلوغ و CBC بررسی شود.",pBands:"نوتروفیل باند ثبت شده؛ با محدوده مرجع دیفرانسیل مقایسه شود.",pAtyp:"لنفوسیت آتیپیک ثبت شده؛ مورفولوژی واکنشی در برابر غیرطبیعی بررسی شود.",pNrbc:"NRBC ثبت شده؛ پیش از محاسبه مقادیر مطلق، وضعیت اصلاح WBC بررسی شود.",pSmudge:"اسمادج سل ثبت شده؛ طبقه‌بندی و مخرج شمارش طبق SOP بررسی شود.",pClump:"تجمع یا ستلایتیسم پلاکتی ثبت شده؛ اعتبار شمارش و کیفیت نمونه بررسی شود.",pPlt:"جهت تخمین پلاکت و شمارش CBC متفاوت است؛ نتیجه دستگاه و اسمیر بازبینی شود.",pSch:"شیستوسیت ثبت شده؛ با روش معتبر شمارش کمی انجام دهید. گرید به‌تنهایی درصد را تعیین نمی‌کند.",pSchQC:"شمارش شیستوسیت ناقص یا نامعتبر است؛ صورت معتبر و حداقل ۱۰۰۰ RBC لازم است.",pSchPop:"پیش از تفسیر درصد شیستوسیت، گروه جمعیتی را تعیین کنید.",pSchHigh:"شیستوسیت بالاتر از حد مرجع جمعیت است؛ در زمینه بالینی و مورفولوژی ارزیابی شود.",pSchPreterm:"شیستوسیت از مرجع نوزاد نارس بیشتر است؛ بازبینی تخصصی لازم است.",pGrade:"گرید ثبت‌شده با گریدبندی دو سطحی ICSH 2015 برای این یافته متفاوت است؛ مطابق SOP بررسی شود، تبدیل خودکار ندارد.",pHb:"Hb کمتر از بازه تأییدشده است؛ MCV، RDW و مورفولوژی RBC بررسی شود.",pMultiple:"چند پارامتر سلولی CBC کمتر از بازه تأییدشده‌اند؛ صحت نتایج و اسمیر بررسی شود.",pMicro:"الگوی کم‌خونی میکروسیتیک نسبت به محدوده تأییدشده؛ بررسی وضعیت آهن و هموگلوبینوپاتی بر حسب مورد. شاخص‌ها به‌تنهایی علل ترکیبی را افتراق نمی‌دهند.",pToxic:"تغییرات توکسیک نوتروفیل ثبت شده؛ با دیفرانسیل و اطلاعات بالینی بررسی شود.",pParasite:"یافته مشکوک به انگل خونی ثبت شده؛ میکروسکوپی تأیید و طبق دستورالعمل گزارش فوری اقدام شود.",pAgglut:"آگلوتیناسیون RBC ثبت شده؛ اعتبار اندکس‌های CBC و نحوه آماده‌سازی نمونه طبق SOP بررسی شود.",pWbc:"وضعیت اصلاح WBC تأیید نشده؛ مقادیر مطلق دیفرانسیل نمایش داده نمی‌شوند.",pIncomplete:"دیفرانسیل ناقص است؛ درصد نهایی و مقادیر مطلق تا رسیدن به هدف ارائه نمی‌شوند.",pAnalyzerClump:"فلگ تجمع پلاکتی دستگاه: کیفیت نمونه و اسمیر بررسی شود.",pAnalyzerFrc:"فلگ قطعات RBC دستگاه: با میکروسکوپی بررسی شود.",pAnalyzerWbc:"فلگ اعتبار WBC دستگاه: نمونه بررسی و اندازه‌گیری طبق SOP تکرار شود.",pAnalyzerLeft:"فلگ شیفت به چپ دستگاه: SOP بازبینی اسمیر اعمال شود.",pAnalyzerNrbc:"فلگ NRBC دستگاه: NRBC و اصلاح WBC بررسی شوند.",pReferences:"بازه‌های CBC تأیید نشده یا ناقص‌اند؛ طبقه‌بندی برای آن مقادیر انجام نمی‌شود.",pSchCount:"درصد شمارش‌شده شیستوسیت",draftHeading:"پیش‌نویس بازبینی هوشمند — نیازمند تأیید کارشناس",draftReviewed:"نکات بررسی‌شده (بدون تأیید نهایی)",draftFooter:"تهیه‌شده آفلاین؛ بازبینی و تأیید مطابق SOP آزمایشگاه. بدون تشخیص یا صدور خودکار."
 }
};
Object.assign(strings.fa,{
 comments:"تفسیر پیشنهادی",why:"شواهد و منابع",ironStatus:"وضعیت آهن طبق بررسی آزمایشگاهی",deficient:"فقر آهن تأیید شده",adequate:"ذخایر آهن کافی گزارش شده",ironInfo:"فقط بر اساس نتایج بررسی آهن انتخاب کنید. در صورت تردید، گزینه نامشخص بماند.",
 reviewInterpretation:"تفسیر پیشنهادی را با یافته‌ها و زمینه بالینی تطبیق دهید.",draftHelp:"یافته‌ها و تفسیر پیشنهادی را پیش از صدور بازبینی و ویرایش کنید.",
 checkIntervals:"برای تفسیر مقادیر CBC، محدوده‌های مرجع متناسب با نمونه را ثبت و تأیید کنید.",
 flagPrefix:"فلگ دستگاه",experiment:"آزمایشی · نیازمند بازبینی کارشناس",reviewed:"نتایج بازبینی به‌روز شدند."
});
Object.assign(strings.en,{
 comments:"Suggested interpretation",why:"Evidence and sources",ironStatus:"Iron status from laboratory assessment",deficient:"Confirmed iron deficiency",adequate:"Iron stores reported adequate",ironInfo:"Use only documented iron studies. Leave unknown when uncertain.",
 reviewInterpretation:"Check the suggested interpretation against the findings and clinical context.",draftHelp:"Review and edit the findings and proposed interpretation before release.",
 checkIntervals:"Set and confirm applicable laboratory intervals to interpret CBC values.",
 flagPrefix:"Analyzer flag",experiment:"Experimental · Expert review required",reviewed:"Review updated."
});
Object.assign(strings.en,{
 refs:"Advanced · laboratory intervals",refsHelp:"Save custom lower and upper limits for this operator. Blank pairs stay unclassified in custom mode. Select the saved laboratory profile only if applicable.",
 applyRefs:"",hasRefs:"Saved interval pairs",noRefs:"No custom intervals saved.",refSaved:"Intervals saved. Select your laboratory option when applicable.",
 sampleContext:"Sample reference",adultAny:"Adult · sex unspecified",adultFemale:"Adult · female (nonpregnant)",adultMale:"Adult · male",special:"Other / pediatric / pregnancy / special context",localProfile:"My laboratory · applicable intervals",referenceTitle:"Reference profile",
 previewNotice:"Adult preview. Select Other for children, pregnancy, recent transfusion or other special contexts; verify against lab ranges.",
 adultAnyNotice:"Sex-dependent ranges are shown female / male; classification requires agreement.",
 localNotice:"Saved lab intervals are used for this sample. Verify age, sex, method and clinical context.",
 specialNotice:"No default CBC ranges applied. Select applicable saved lab intervals if available.",
 refBoth:"Female / male",refUnavailable:"No interval",refPrefix:"Ref.",refProvenance:"CBC reference",previewReview:"Verify that the adult screening context and the reference profile apply to this sample before using this draft.",
 pReferences:"Reference intervals unavailable, ambiguous by sex, or withheld for the listed values. Review the applicable laboratory intervals.",
 pHb:"Hb is below the selected reference interval. Review MCV, RDW and RBC morphology.",pMultiple:"Multiple CBC cell-line parameters are below the selected intervals. Verify results and smear.",
 within:"Within reference",noContext:"Cutoff direction needs confirmed microcytic anemia context. CBC interpretation is available independently.",checkIntervals:"Select the applicable sample reference or use your saved laboratory intervals.",
 copyPreset:"Copy selected adult intervals to editor",copiedPreset:"Adult intervals copied for editing. Save to apply as your laboratory profile."
});
Object.assign(strings.fa,{
 refs:"تنظیمات پیشرفته محدوده‌های مرجع",refsHelp:"حد پایین و بالا را برای آزمایشگاه خود ذخیره کنید. در حالت اختصاصی بازه‌های خالی طبقه‌بندی نمی‌شوند. فقط در صورت تناسب با نمونه از محدوده ذخیره‌شده استفاده کنید.",
 applyRefs:"",hasRefs:"بازه مرجع ذخیره‌شده",noRefs:"محدوده اختصاصی ذخیره نشده است.",refSaved:"بازه‌ها ذخیره شدند؛ در صورت تناسب، گزینه آزمایشگاه من را انتخاب کنید.",
 sampleContext:"مرجع نمونه",adultAny:"بزرگسال · جنس نامشخص",adultFemale:"بزرگسال · زن غیرباردار",adultMale:"بزرگسال · مرد",special:"سایر / کودک / بارداری / شرایط خاص",localProfile:"آزمایشگاه من · محدوده متناسب با نمونه",referenceTitle:"محدوده مرجع",
 previewNotice:"پیش‌نمایش بزرگسالان؛ برای کودک، بارداری، انتقال خون اخیر یا شرایط خاص گزینه سایر را انتخاب کنید.",
 adultAnyNotice:"بازه‌های وابسته به جنس به ترتیب زن / مرد نمایش داده می‌شوند؛ طبقه‌بندی فقط با هم‌خوانی هر دو انجام می‌شود.",
 localNotice:"محدوده اختصاصی ذخیره‌شده اعمال شده؛ تناسب سن، جنس، روش و شرایط نمونه بررسی شود.",
 specialNotice:"محدوده پیش‌فرض CBC اعمال نمی‌شود؛ در صورت وجود، محدوده اختصاصی متناسب با نمونه را انتخاب کنید.",
 refBoth:"زن / مرد",refUnavailable:"بدون محدوده",refPrefix:"مرجع",refProvenance:"مرجع CBC",previewReview:"پیش از استفاده از پیش‌نویس، تناسب شرایط نمونه با غربالگری بزرگسالان و محدوده مرجع بررسی شود.",
 pReferences:"بازه مرجع برای مقادیر مشخص‌شده در دسترس نیست، به جنس وابسته است یا به دلیل عدم اطمینان حذف شده؛ محدوده آزمایشگاه بررسی شود.",
 pHb:"Hb کمتر از بازه انتخاب‌شده است؛ MCV، RDW و مورفولوژی RBC بررسی شود.",pMultiple:"چند پارامتر سلولی CBC کمتر از بازه انتخاب‌شده‌اند؛ صحت نتایج و اسمیر بررسی شود.",
 within:"در محدوده مرجع",noContext:"جهت آستانه‌ها نیازمند تأیید زمینه کم‌خونی میکروسیتیک است. تفسیر CBC مستقل از این تأیید نمایش داده می‌شود.",checkIntervals:"مرجع متناسب با نمونه یا محدوده اختصاصی آزمایشگاه را انتخاب کنید.",
 copyPreset:"انتقال بازه‌های انتخاب‌شده به ویرایشگر",copiedPreset:"بازه‌ها برای ویرایش منتقل شدند؛ برای ذخیره به عنوان مرجع آزمایشگاه، ذخیره را بزنید."
});
const tr=k=>strings[db.lang==="en"?"en":"fa"][k]??k;
const fa=()=>db.lang!=="en";
const fmt=n=>Number.isFinite(n)?Number(n.toFixed(3)).toString():"—";
const trField=k=>({within:"within",low:"below",high:"above",unknown:"noInterval",missing:"missing"})[k];
const morphNames=Object.fromEntries(MORPH.flatMap(g=>g[3].map(([id,en,fa])=>[id,{en,fa}])));
const morphName=id=>morphNames[id]?.[fa()?"fa":"en"]||id;
const cellName=id=>WBC.find(c=>c.id===id)?.[fa()?"fa":"en"]||id;
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;};
const row=(parent,key,value)=>{const e=el("div","sre-row"),val=el("strong",null,value);if(/^[0-9 .+%/×⁹¹²−–-]+$/.test(value))val.dir="ltr";e.append(el("span",null,key),val);parent.append(e);};
const rangeKey=()=>JSON.stringify(["hemocount_sre_reference_v1",storageKey,activeProfile().id]);
let generatedDraft=null;
let refs={},lastResult=null,lastSignature="",acknowledged=new Set(),identity="",draftEpoch=0,statusKey="ready",statusError=false,previousCBCCount=0;
const sourceSignature=()=>JSON.stringify([session.target,session.counts,session.grades,session.morphEvidence,session.plt,session.header.rawWbc]);
const caseIdentity=()=>JSON.stringify([storageKey,activeProfile().id,session.header.sampleId,session.header.patientName]);
const currentInput=()=>JSON.stringify([sourceSignature(),$("sreIron").value,spec.map(([k])=>$("sre-"+k).value),$("sreRefMode").value,$("sreCorrection").value,$("sreContext").checked,$("sreSchN").value,$("sreSchFound").value,$("srePopulation").value,Object.keys(flagNames).map(k=>$("sreFlag-"+k).checked),refs]);
const flagNames={plateletClumps:"clumps",rbcFragments:"fragments",wbcUnreliable:"unreliable",leftShift:"leftShift",nrbcFlag:"nrbcFlag"};
host.innerHTML=`<div class="sre-shell">
 <div class="sre-hero"><div class="sre-top"><h1 data-sre="title"></h1><span class="sre-local" data-sre="local"></span></div><p class="sre-muted" data-sre="intro"></p>
 <div class="sre-context"><button type="button" data-jump="counter"><small data-sre="diff"></small><strong id="sreCount" dir="ltr"></strong><span data-sre="open"></span></button><button type="button" data-jump="morphology"><small data-sre="morph"></small><strong id="sreMorphCount"></strong><span data-sre="open"></span></button><button type="button" data-jump="report"><small data-sre="report"></small><strong id="sreSample"></strong><span data-sre="open"></span></button></div></div>
 <div class="sre-layout"><div class="sre-stack">
 <section class="sre-card"><div class="sre-heading"><h2 data-sre="cbc"></h2><span class="sre-muted" id="sreCBCCount" dir="ltr"></span></div><p class="sre-muted" data-sre="optional"></p>
 <div class="sre-reference"><label class="sre-field"><span class="sre-name" data-sre="sampleContext"></span><select id="sreRefMode"><option value="adult" data-sre="adultAny"></option><option value="female" data-sre="adultFemale"></option><option value="male" data-sre="adultMale"></option><option value="special" data-sre="special"></option><option value="custom" data-sre="localProfile"></option></select></label><p id="sreRefSource" class="sre-muted"></p></div>
 <div class="sre-grid" id="sreCBC"></div>
 <div class="sre-stack" id="sreCorrectionWrap" hidden><label class="sre-field"><span class="sre-name" data-sre="correction"></span><select id="sreCorrection"><option value="unknown" data-sre="unknown"></option><option value="corrected" data-sre="corrected"></option></select></label><p class="sre-muted" data-sre="correctionHint"></p></div>
 <details id="sreRefDetails"><summary data-sre="refs"></summary><p class="sre-muted" data-sre="refsHelp"></p><button type="button" id="sreCopyPreset" data-sre="copyPreset"></button><div id="sreRefFields" class="sre-ref-list"></div><button type="button" id="sreSaveRefs" data-sre="saveRefs"></button><p class="sre-muted" id="sreRefMessage" role="status"></p></details>
 <p class="sre-muted" id="sreRefCount" hidden></p>
 <details id="sreAdvanced"><summary data-sre="advanced"></summary><div class="sre-stack">
 <label class="sre-field"><span class="sre-name" data-sre="ironStatus"></span><select id="sreIron"><option value="unknown" data-sre="unknown"></option><option value="deficient" data-sre="deficient"></option><option value="adequate" data-sre="adequate"></option></select></label>
 <p class="sre-muted" data-sre="ironInfo"></p><h3 data-sre="sch"></h3><div class="sre-grid"><label class="sre-field"><span data-sre="examined"></span><input type="number" min="0" step="1" inputmode="numeric" id="sreSchN"></label><label class="sre-field"><span data-sre="found"></span><input type="number" min="0" step="1" inputmode="numeric" id="sreSchFound"></label><label class="sre-field"><span data-sre="population"></span><select id="srePopulation"><option value="" data-sre="selectPop"></option><option value="adult" data-sre="adult"></option><option value="term-neonate" data-sre="term"></option><option value="preterm-neonate" data-sre="preterm"></option></select></label></div><h3 data-sre="analyzer"></h3><div class="sre-items" id="sreFlags"></div></div></details>
 <div class="sre-actions"><button type="button" id="sreRun" class="primary sre-run" data-sre="run"></button><button type="button" id="sreClear" data-sre="clear"></button></div><p id="sreStatus" class="sre-muted" role="status"></p></section>
 <section class="sre-card" id="sreInterpretation" hidden>
  <div class="sre-heading"><h2 data-sre="comments"></h2><small class="sre-muted" data-sre="experiment"></small></div>
  <div id="sreComments" class="sre-items" aria-live="polite" aria-atomic="true"></div>
 </section>
 <section class="sre-card" id="sreIndexCard"><details id="sreIndexDetails"><summary data-sre="indices"></summary><div class="sre-stack"><p class="sre-muted" data-sre="indexHelp"></p><label class="sre-check"><input type="checkbox" id="sreContext"><span data-sre="context"></span></label><p class="sre-muted" data-sre="noContext"></p><div id="sreIndexList"></div><details><summary data-sre="seeAll"></summary><div id="sreIndexMore"></div></details></div></details></section>
 </div><div class="sre-stack" id="sreResultsStack" hidden>
 <section class="sre-card"><h2 data-sre="result"></h2><div id="sreOutput" aria-live="polite"></div></section>
 <section class="sre-card"><h2 data-sre="review"></h2><div class="sre-items" id="sreReviewList"></div></section>
 <section class="sre-card"><h2 data-sre="draft"></h2><p class="sre-muted" data-sre="draftHelp"></p><p class="sre-muted" id="sreGate"></p><button type="button" class="primary" id="sreMake" data-sre="make" disabled></button><label class="sre-field" id="sreDraftWrap" hidden><span data-sre="draftLabel"></span><textarea id="sreDraft" rows="8" spellcheck="false"></textarea></label><button type="button" data-sre="copy" id="sreCopy" disabled></button><p class="sre-muted" id="sreCopyStatus" role="status"></p></section>
 </div></div>
 <section class="sre-card"><details><summary data-sre="sources"></summary><div class="sre-items"><a href="https://www.mdpi.com/2075-4418/14/21/2353" target="_blank" rel="noopener noreferrer">Diagnostics 2024; 14:2353 · CBC discrimination indices</a><a href="https://pubmed.ncbi.nlm.nih.gov/26536581/" target="_blank" rel="noopener noreferrer">Hoffmann et al. 2015 · Meta-analysis</a><a href="https://doi.org/10.1111/ijlh.12327" target="_blank" rel="noopener noreferrer">ICSH 2015 · Morphology grading</a><a href="https://doi.org/10.1111/ijlh.13682" target="_blank" rel="noopener noreferrer">ICSH 2021 · Schistocytes</a><a href="https://www.islh.org/web/consensus_rules.php" target="_blank" rel="noopener noreferrer">ISLH · Consensus rules</a></div></details></section>
 </div>`;
for(const [k,u] of spec){
 const f=el("div","sre-field"),label=el("label",null,k),unit=el("span","sre-unit",u),i=el("input");
 i.id="sre-"+k;i.type="number";i.inputMode="decimal";i.min="0";i.step="any";i.placeholder="—";label.htmlFor=i.id;label.dir="ltr";unit.dir="ltr";
 const ref=el("small","sre-field-range");ref.id="sreRange-"+k;ref.dir="ltr";f.append(label,unit,i,ref);$("sreCBC").append(f);
 const rr=el("div","sre-ref-row"),name=el("strong",null,k);
 rr.append(name);
 for(const bound of ["low","high"]){const i=el("input");i.id="sre-"+k+"-"+bound;i.type="number";i.min="0";i.step="any";i.inputMode="decimal";i.dataset.bound=bound;i.dataset.param=k;rr.append(i);}
 $("sreRefFields").append(rr);
}
for(const [k,label] of Object.entries(flagNames)){
 const l=el("label","sre-check"),i=el("input"),s=el("span");i.type="checkbox";i.id="sreFlag-"+k;s.dataset.sre=label;l.append(i,s);$("sreFlags").append(l);
}
const setStatus=(key,error=false)=>{statusKey=key;statusError=error;$("sreStatus").textContent=tr(key);$("sreStatus").className=error?"sre-error":"sre-muted";};
function localize(){
 const langChanged=host.lang!==(fa()?"fa":"en");
 const updateDraft=langChanged&&generatedDraft!==null&&$("sreDraft").value===generatedDraft;
 host.lang=fa()?"fa":"en";host.dir=fa()?"rtl":"ltr";
 $("tabSmartReview").textContent=tr("title");$("tabSmartReview").title=tr("title");$("tabSmartReview").setAttribute("aria-label",tr("title"));
 host.querySelectorAll("[data-sre]").forEach(e=>e.textContent=tr(e.dataset.sre));
 host.querySelectorAll("[data-bound]").forEach(e=>{e.placeholder=tr(e.dataset.bound);e.setAttribute("aria-label",e.dataset.param+" "+tr(e.dataset.bound));});
 refreshContext();renderIndices();setStatus(statusKey,statusError);
 if(lastResult){lastResult=buildAnalysis();renderResult();if(updateDraft)makeDraft();}else showEmpty();
 renderRefsCount();
}
function refreshContext(){
 const n=WBC.filter(c=>!c.nrbc&&c.id!=="smudge").reduce((s,c)=>s+(session.counts[c.id]||0),0);
 $("sreCount").textContent=n+" / "+session.target;
 $("sreMorphCount").textContent=Object.keys(session.grades).length+" "+tr("recorded");
 $("sreSample").textContent=session.header.sampleId||tr("notRecorded");
 const filled=spec.filter(([k])=>$("sre-"+k).value!=="").length;
 $("sreCBCCount").textContent=filled+" / "+spec.length;
 $("sreCorrectionWrap").hidden=$("sre-WBC").value==="";

 if(!filled&&previousCBCCount>0)$("sreIndexDetails").open=false;
 previousCBCCount=filled;
}
const referenceMode=()=>$("sreRefMode").value;
const isAdultPreview=()=>HemoSRE.adultPreview(referenceMode());
function referenceName(){
 const k={adult:"adultAny",female:"adultFemale",male:"adultMale",special:"special",custom:"localProfile"}[referenceMode()];
 return tr(k)+(isAdultPreview()?" · "+HemoSRE.REFERENCE_SOURCE.label:"");
}
function referenceLabel(intervals){
 return intervals.length?intervals.map(a=>fmt(a.low)+"–"+fmt(a.high)).join(" / "):"—";
}
function renderRefsCount(){
 const n=Object.keys(refs).length,mode=referenceMode();
 $("sreRefCount").textContent=n?tr("hasRefs")+": "+n:tr("noRefs");
 $("sreRefCount").hidden=!$("sreRefDetails").open;
 $("sreCopyPreset").hidden=!["female","male"].includes(mode);
 $("sreRefMode").querySelector('[value="custom"]').disabled=!n;
 const out=$("sreRefSource");out.replaceChildren();
 if(isAdultPreview()){
  const link=el("a",null,HemoSRE.REFERENCE_SOURCE.label);link.href=HemoSRE.REFERENCE_SOURCE.url;link.target="_blank";link.rel="noopener noreferrer";out.append(link," · ",tr("previewNotice"));
  if(mode==="adult")out.append(" "+tr("adultAnyNotice"));
 }else out.textContent=tr(mode==="custom"?"localNotice":"specialNotice");
}
$("sreRefDetails").addEventListener("toggle",renderRefsCount);
function loadRefs(){
 refs={};try{const saved=JSON.parse(localStorage.getItem(rangeKey())||"{}");for(const [k] of spec){const v=saved[k];if(v&&Number.isFinite(v.low)&&Number.isFinite(v.high)&&v.low>=0&&v.high>v.low)refs[k]=v;}}catch{}
 for(const [k] of spec)for(const b of ["low","high"])$("sre-"+k+"-"+b).value=refs[k]?.[b]??"";
 $("sreRefMessage").textContent="";renderRefsCount();
}
function readCBC(){
 return Object.fromEntries(spec.map(([k])=>[k,{value:$("sre-"+k).value,intervals:HemoSRE.referenceIntervals(referenceMode(),k,refs)}]));
}
function getOptions(){
 const sch={};if($("sreSchN").value!==""||$("sreSchFound").value!==""){sch.examined=$("sreSchN").value;sch.found=$("sreSchFound").value;sch.population=$("srePopulation").value;}else if(session.morphEvidence?.schisto){const e=session.morphEvidence.schisto;sch.examined=e.examined;sch.found=e.found;sch.population=$("srePopulation").value;}
 const flags=Object.fromEntries(Object.keys(flagNames).map(k=>[k,$("sreFlag-"+k).checked]));
 return {target:session.target,ironStatus:$("sreIron").value,wbcCorrected:$("sreCorrection").value==="corrected"&&Number($("sre-WBC").value)>0&&!session.counts.smudge&&!flags.wbcUnreliable,morphology:{...session.grades},microcyticContextConfirmed:$("sreContext").checked,adultScreeningPreview:isAdultPreview(),schistocytes:sch,flags};
}
// Use the counter's reporting groups for both percentages and review prompts.
function getCounts(){
 const counts=reportingCounts(session.counts);
 delete counts.smudge;
 return counts;
}
function subtypeNotes(){
 return LYMPHOID_DETAILS.filter(c=>c.parent&&session.counts[c.id]>0).map(c=>({
  name:cellName(c.id),
  value:session.counts[c.id]+(fa()?" (در شمارش "+cellName(c.parent)+" لحاظ شده)":" (included in "+cellName(c.parent)+")")
 }));
}
function calculate(){
 const cbc=readCBC(),opts=getOptions();
 // Do not classify a potentially uncorrected WBC or an unreliable analyzer WBC.
 if((session.counts.nrbc>0&&$("sreCorrection").value!=="corrected")||opts.flags.wbcUnreliable){cbc.WBC.intervals=[];}
 return HemoSRE.analyze(cbc,getCounts(),opts);
}
function evidenceText(e){
 switch(e.kind){
  case "cbc":return e.key+" "+fmt(e.value)+({low:" ↓",high:" ↑",within:""}[e.status]||"");
  case "smear":return morphName(e.key)+" "+(e.value==="Present"||e.value==="+"?"":"\u2066"+e.value+"\u2069");
  case "count":return cellName(e.key)+" "+e.value;
  case "flag":return tr("flagPrefix")+" · "+tr(flagNames[e.key]);
  case "iron":return tr(e.key);
  case "index":return e.key+" "+fmt(e.value)+(e.direction==="btt"?" < ":" > ")+e.cutoff;
 }
}
function showComments(r){
 const box=$("sreComments"),panel=$("sreInterpretation");
 const comments=validate(false)?r.comments:[];
 const needRefs=!comments.length&&["Hb","MCV"].some(k=>r.facts[k].status==="unknown");
 const nextKey=JSON.stringify([host.lang,db.lang,comments,needRefs]);
 if(box.dataset.state===nextKey)return;
 box.dataset.state=nextKey;
 box.replaceChildren();
 panel.hidden=!comments.length&&!needRefs;
 if(needRefs)box.append(el("p","sre-muted",tr("checkIntervals")));
 for(const c of comments){
  const {title,text,hints}=HemoPatterns.describe(c,host.lang);
  const card=el("article","sre-comment");
  card.dataset.pattern=c.id;
  if(c.priority)card.classList.add("sre-priority");
  card.append(el("h3",null,title),el("p",null,text));
  for(const hint of hints)card.append(el("p","sre-muted",hint));
  const details=el("details"),facts=el("div","sre-evidence");
  for(const e of c.evidence){
   const chip=el("bdi",null,evidenceText(e));
   if(e.kind==="cbc"||e.kind==="index")chip.dir="ltr";
   facts.append(chip);
  }
  details.append(el("summary",null,tr("why")),facts);
  for(const key of c.sources){
   const [title,url]=HemoPatterns.references[key];
   const link=el("a",null,title);link.href=url;link.target="_blank";link.rel="noopener noreferrer";link.dir="ltr";
   details.append(link);
  }
  card.append(details);box.append(card);
 }
}
function renderIndices(){
 const r=calculate();showComments(r);
 for(const [k] of spec){
  const f=r.facts[k],ref=$("sreRange-"+k),i=$("sre-"+k);
  const symbol=f.status==="low"?" ↓":f.status==="high"?" ↑":f.status==="within"?" ✓":"";
  ref.textContent=referenceLabel(f.intervals)+symbol;
  ref.title=(f.intervals.length===2?tr("refBoth")+" · ":"")+tr("refPrefix")+" "+referenceLabel(f.intervals)+(f.value!==null?" · "+tr(trField(f.status)):"");
  ref.dataset.state=f.status;i.dataset.state=f.status;
 }
 const list=$("sreIndexList"),more=$("sreIndexMore");list.replaceChildren();more.replaceChildren();
 for(const [i,x] of r.indices.entries()){
  const item=el("div","sre-index"),label=el("strong",null,x.name),value=el("span","sre-value",fmt(x.value)),formula=el("small",null,x.formula+" · "+tr("cutoff")+" "+x.cutoff),hint=el("small",null,x.value===null?tr("requires")+" "+x.missing.join(", "):tr(x.direction));
  formula.dir="ltr";item.append(label,value,formula,hint);(i<3?list:more).append(item);
 }
}
function showEmpty(){
 $("sreResultsStack").hidden=true; $("sreOutput").replaceChildren(el("p","sre-placeholder",tr("waiting")));$("sreReviewList").replaceChildren(el("p","sre-muted",tr("waiting")));$("sreGate").textContent="";
}
function clearDraft(){generatedDraft=null;draftEpoch++;$("sreDraft").value="";$("sreDraftWrap").hidden=true;$("sreCopy").disabled=true;$("sreCopyStatus").textContent="";}
function invalidate(key="changed"){
 const had=lastResult!==null||$("sreDraft").value!=="";lastResult=null;acknowledged.clear();lastSignature="";clearDraft();$("sreMake").disabled=true;showEmpty();if(had)setStatus(key);
}
function resetCase(){
 for(const [k] of spec)$("sre-"+k).value="";
 for(const k of Object.keys(flagNames))$("sreFlag-"+k).checked=false;
 $("sreRefMode").value="adult";$("sreIron").value="unknown";$("sreCorrection").value="unknown";$("sreContext").checked=false;$("sreSchN").value="";$("sreSchFound").value="";$("srePopulation").value="";
 invalidate("caseChanged");loadRefs();identity=caseIdentity();refreshContext();renderIndices();setStatus("caseChanged");
}
function checkSource(){
 if(caseIdentity()!==identity){resetCase();return;}
 if(lastResult&&currentInput()!==lastSignature)invalidate();
 refreshContext();renderIndices();
}
function prompts(r,opts){
 const a=[],c=reportingCounts(session.counts),g=session.grades;
 const add=(id,key,evidence="",priority=false)=>a.push({id,key,evidence,priority});
 if(c.blast||g.auer)add("blast","pBlast",[c.blast?"BLAST: "+c.blast:"",g.auer?morphName("auer"):""].filter(Boolean).join(" · "),true);
 if(c.abn_lym||c.plasma||c.lym_pro)add("lymph","pLymph",["abn_lym","plasma","lym_pro"].filter(k=>c[k]).map(k=>cellName(k)+": "+c[k]).join(" · "),true);
 if(!r.comments.some(x=>x.id==="granulocytes")&&(c.promyelo||c.myelo||c.metamyelo))add("left","pLeft",["promyelo","myelo","metamyelo"].filter(k=>c[k]).map(k=>cellName(k)+": "+c[k]).join(" · "));
 if(c.band)add("band","pBands",cellName("band")+": "+c.band);
 if(c.atyp_lym)add("atyp","pAtyp",cellName("atyp_lym")+": "+c.atyp_lym);
 if(c.nrbc)add("nrbc","pNrbc","NRBC: "+c.nrbc);
 if(c.smudge)add("smudge","pSmudge",cellName("smudge")+": "+c.smudge);
 if(!r.comments.some(x=>x.id==="platelet")&&(g.plt_clump||g.plt_sat))add("clump","pClump",["plt_clump","plt_sat"].filter(k=>g[k]).map(morphName).join(" · "));
 if((session.plt==="Increased"&&r.facts.PLT.status==="low")||(session.plt==="Decreased"&&r.facts.PLT.status==="high"))add("plt","pPlt","PLT: "+fmt(r.facts.PLT.value));
 if(g.schisto&&(!opts.schistocytes.examined||r.reviewFlags.some(x=>x.id==="SCH_COUNT_QC"||x.id==="SCH_POPULATION")))add("sch","pSch",morphName("schisto")+": "+g.schisto);
 if(!r.comments.some(x=>x.id==="granulocytes")&&(g.toxic_gran||g.toxic_vac||g.dohle))add("toxic","pToxic",["toxic_gran","toxic_vac","dohle"].filter(k=>g[k]).map(morphName).join(" · "));
 if(["plasmo_ring","plasmo_gam","plasmo_schiz","babesia","trypano","microfilaria"].some(k=>g[k]))add("parasite","pParasite",Object.keys(g).filter(k=>["plasmo_ring","plasmo_gam","plasmo_schiz","babesia","trypano","microfilaria"].includes(k)).map(morphName).join(" · "),true);
 for(const comment of r.comments){
  const summary=HemoPatterns.describe(comment,host.lang);
  add("pattern-"+comment.id,"reviewInterpretation",summary.title,comment.priority);
 }
 if(r.facts.Hb.status==="low"&&!r.comments.some(x=>!["platelet","granulocytes"].includes(x.id)))add("hb","pHb","Hb: "+fmt(r.facts.Hb.value));
 if(r.patterns.some(p=>p.id==="multiple-low"))add("multiple","pMultiple",["Hb","WBC","PLT"].filter(k=>r.facts[k].status==="low").join(", "));

 if(r.total>0&&!r.complete)add("incomplete","pIncomplete",r.total+" / "+session.target);
 if(r.total>0&&r.facts.WBC.value!==null&&!opts.wbcCorrected&&!c.smudge&&!opts.flags.wbcUnreliable)add("wbc","pWbc");
 if(isAdultPreview()&&spec.some(([k])=>r.facts[k].value!==null))add("preview","previewReview");
 const unknown=spec.filter(([k])=>r.facts[k].value!==null&&r.facts[k].status==="unknown").map(([k])=>k);
 if(unknown.length)add("references","pReferences",unknown.join(", "));
 const flags={SCH_COUNT_QC:"pSchQC",SCH_POPULATION:"pSchPop",SCH_ABOVE_REFERENCE:"pSchHigh",MORPH_GRADE_REVIEW:"pGrade",ISLH_30:"pAnalyzerClump",FRC_SCREEN:"pAnalyzerFrc",ISLH_26:"pAnalyzerWbc",ISLH_34:"pAnalyzerLeft",ISLH_40:"pAnalyzerNrbc"};
 for(const f of r.reviewFlags){
  if(!flags[f.id]||(f.id==="ISLH_30"&&r.comments.some(x=>x.id==="platelet")))continue;
  const e=f.evidence||{};
  const schEvidence=e.percent!=null?fmt(e.percent)+"%"+(e.limit!=null?" / "+e.limit+"%":""):"";
  add(f.id+(e.key||""),f.id==="SCH_ABOVE_REFERENCE"&&e.population==="preterm-neonate"?"pSchPreterm":flags[f.id],e.key?morphName(e.key)+": "+e.grade:schEvidence,f.id==="SCH_ABOVE_REFERENCE");
 }
 return a.sort((x,y)=>Number(y.priority)-Number(x.priority));
}
function buildAnalysis(){
 const opts=getOptions(),r=calculate();return {r,opts,items:prompts(r,opts)};
}
function renderResult(){
 $("sreResultsStack").hidden=false;
 const {r,opts,items}=lastResult;const out=$("sreOutput"),reviews=$("sreReviewList");out.replaceChildren();reviews.replaceChildren();
 const available=spec.filter(([k])=>r.facts[k].value!==null);
 if(available.length){out.append(el("h3",null,tr("facts")),el("p","sre-muted",referenceName()));const facts=el("div","sre-facts");for(const [k,u] of available){const f=r.facts[k],card=el("div","sre-fact");card.dataset.state=f.status;card.append(el("small",null,k+" · "+u),el("strong",null,fmt(f.value)),el("small",null,tr(trField(f.status))),el("small",null,referenceLabel(f.intervals)));facts.append(card);}out.append(facts);}else out.append(el("p","sre-muted",tr("noCBC")));
 if(r.total>0){row(out,tr("count"),r.total+" / "+session.target);out.append(el("p","sre-muted",tr(r.complete?"complete":"incomplete")));for(const [k,d] of Object.entries(r.differential))if(d.count>0)row(out,cellName(k),d.count+(r.complete?(" · "+fmt(d.percent)+"%"):"")+(d.absolute!==null?" · "+fmt(d.absolute)+" "+tr("abs"):""));if(session.counts.nrbc&&r.nrbcPer100!==null&&r.complete)row(out,tr("nrbc"),fmt(r.nrbcPer100));}else out.append(el("p","sre-muted",tr("noDiff")));
 for(const note of subtypeNotes())row(out,note.name,note.value);
 if(session.counts.smudge)out.append(el("p","sre-muted",tr("smudge")));
 out.append(el("h3",null,tr("morphTitle")));const grades=Object.entries(session.grades);if(grades.length){for(const [k,v] of grades)row(out,morphName(k),(v==="Present"||v==="+"?(fa()?"مشاهده شد":"Present"):v)+(globalThis.HemoClinical?.evidenceText(k,session.morphEvidence?.[k],v,fa())||""));}else out.append(el("p","sre-muted",tr("noneMorph")));
 if(session.plt!=="Adequate")row(out,tr("pltEstimate"),tr(session.plt==="Decreased"?"plateletDecreased":"plateletIncreased"));
 const sch=opts.schistocytes,n=Number(sch.examined),f=Number(sch.found);
 if(sch.examined!==undefined&&sch.found!==""&&Number.isSafeInteger(n)&&n>=1000&&Number.isSafeInteger(f)&&f>=0&&f<=n)row(out,tr("pSchCount"),fmt(f*100/n)+"% ("+f+"/"+n+")");
 if(r.consistency.length){const d=el("details"),summary=el("summary",null,tr("consistency"));d.append(summary,el("p","sre-muted",tr("calcHint")));for(const x of r.consistency)row(d,x.parameter,tr("obs")+" "+fmt(x.observed)+" · "+tr("calc")+" "+fmt(x.expected)+" · "+tr("diffValue")+" "+fmt(x.difference));out.append(d);}
 if(!items.length)reviews.append(el("p","sre-muted",tr("noFlags")));
 for(const p of items){const card=el("div","sre-prompt");card.dataset.priority=p.priority?"priority":"review";card.append(el("h3",null,tr(p.priority?"priority":"check")),el("p",null,tr(p.key)));if(p.evidence)card.append(el("small","sre-muted",p.evidence));const l=el("label","sre-check"),i=el("input");i.type="checkbox";i.checked=acknowledged.has(p.id);i.id="sreAck-"+p.id;l.append(i,el("span",null,tr("verify")));i.onchange=()=>{i.checked?acknowledged.add(p.id):acknowledged.delete(p.id);clearDraft();updateGate();};card.append(l);reviews.append(card);}
 updateGate();
}
function updateGate(){const ok=!!lastResult&&lastResult.items.every(x=>acknowledged.has(x.id));$("sreMake").disabled=!ok;$("sreGate").textContent=lastResult&&!ok?tr("draftGate"):"";}
function validate(focus=true){
 for(const [k] of spec){const i=$("sre-"+k);if(!i.validity.valid||i.value!==""&&(!Number.isFinite(Number(i.value))||(["RBC","Hb","Hct","MCV","MCH","MCHC","RDW"].includes(k)&&Number(i.value)<=0))){if(focus)i.focus();return false;}}
 return true;
}
function run(){
 checkSource();if(!validate()){invalidate();setStatus("invalid",true);return;}
 const analysis=buildAnalysis();
 if(!spec.some(([k])=>$("sre-"+k).value!=="")&&!Object.values(session.counts).some(x=>x>0)&&!Object.keys(session.grades).length&&session.plt==="Adequate"&&!Object.values(analysis.opts.flags).some(Boolean)&&analysis.opts.schistocytes.examined===undefined){invalidate();setStatus("noInput");return;}
 clearDraft();acknowledged.clear();lastResult=analysis;lastSignature=currentInput();setStatus("reviewed");renderResult();
 if(matchMedia("(max-width:760px)").matches){
  const target=analysis.r.comments.length?"sreInterpretation":"sreOutput";
  $(target).scrollIntoView({block:"start",behavior:"instant"});
 }
}
function makeDraft(){
 checkSource();if(!lastResult||$("sreMake").disabled)return;
 const {r,items}=lastResult;const lines=[tr("draftHeading")];
 if(session.header.sampleId)lines.push((fa()?"کد نمونه: ":"Sample ID: ")+session.header.sampleId);
 if(spec.some(([k])=>r.facts[k].value!==null)){lines.push(tr("refProvenance")+": "+referenceName());if(referenceMode()==="adult")lines.push(tr("adultAnyNotice"));}
 for(const [k,u] of spec){const f=r.facts[k];if(f.value!==null)lines.push(k+": "+fmt(f.value)+" "+u+" · "+tr(trField(f.status))+" · "+tr("refPrefix")+" "+referenceLabel(f.intervals));}
 if(r.total){lines.push(tr("count")+": "+r.total+" / "+session.target+" · "+tr(r.complete?"complete":"incomplete"));for(const [k,d] of Object.entries(r.differential))if(d.count>0)lines.push(cellName(k)+": "+d.count+(r.complete?" · "+fmt(d.percent)+"%":"")+(d.absolute!==null?" · "+fmt(d.absolute)+" ×10⁹/L":""));}
 for(const note of subtypeNotes())lines.push(note.name+": "+note.value);
 if(session.counts.nrbc)lines.push("NRBC: "+session.counts.nrbc+(r.complete&&r.nrbcPer100!==null?" · "+fmt(r.nrbcPer100)+" / 100 WBC":""));
 if(session.counts.smudge)lines.push(tr("smudge"));
 for(const [k,v] of Object.entries(session.grades))lines.push(morphName(k)+": "+(fa()&&(v==="Present"||v==="+")?"مشاهده شد":v)+(globalThis.HemoClinical?.evidenceText(k,session.morphEvidence?.[k],v,fa())||""));
 const sch=lastResult.opts.schistocytes,n=Number(sch.examined),f=Number(sch.found);
 if(sch.examined!==undefined&&sch.found!==""&&Number.isSafeInteger(n)&&n>=1000&&Number.isSafeInteger(f)&&f>=0&&f<=n)lines.push(tr("pSchCount")+": "+fmt(100*f/n)+"% ("+f+"/"+n+")");
 if(session.plt!=="Adequate")lines.push(tr("pltEstimate")+": "+tr(session.plt==="Decreased"?"plateletDecreased":"plateletIncreased"));
 if(r.comments.length){
  lines.push("",tr("comments"));
  for(const c of r.comments){
   const {title,text}=HemoPatterns.describe(c,host.lang);
   lines.push(title,text);
  }
 }
 const remaining=items.filter(p=>!p.id.startsWith("pattern-"));
 if(remaining.length)lines.push("",tr("draftReviewed"),...remaining.map(p=>"- "+tr(p.key)+(p.evidence?" ("+p.evidence+")":"")));
 lines.push("",tr("draftFooter"));generatedDraft=lines.join("\n");$("sreDraft").value=generatedDraft;$("sreDraftWrap").hidden=false;$("sreCopy").disabled=false;
}
$("sreSaveRefs").onclick=()=>{
 const next={};for(const [k] of spec){const a=$("sre-"+k+"-low"),b=$("sre-"+k+"-high");if(a.value===""&&b.value===""&&a.validity.valid&&b.validity.valid)continue;
 if(!a.validity.valid||!b.validity.valid||a.value===""||b.value===""||!Number.isFinite(+a.value)||!Number.isFinite(+b.value)||+a.value<0||+b.value<=+a.value){$("sreRefMessage").textContent=tr("refError");a.focus();return;}next[k]={low:+a.value,high:+b.value};}
 try{localStorage.setItem(rangeKey(),JSON.stringify(next));refs=next;if(referenceMode()==="custom"&&!Object.keys(refs).length)$("sreRefMode").value="special";renderRefsCount();invalidate();renderIndices();$("sreRefMessage").textContent=tr("refSaved");}catch{$("sreRefMessage").textContent=tr("refStorage");}
};
$("sreCopyPreset").onclick=()=>{
 // Copy the full, explicitly selected female or male adult profile.
 if(!["female","male"].includes(referenceMode()))return;
 for(const [k] of spec){const v=HemoSRE.referenceIntervals(referenceMode(),k);if(v.length!==1)continue;for(const b of ["low","high"])$("sre-"+k+"-"+b).value=v[0][b];}
 $("sreRefMessage").textContent=tr("copiedPreset");
};
$("sreRun").onclick=run;$("sreClear").onclick=()=>{resetCase();setStatus("ready");};$("sreMake").onclick=makeDraft;
$("sreCopy").onclick=async()=>{checkSource();const epoch=draftEpoch;if($("sreCopy").disabled||!$("sreDraft").value)return;try{await navigator.clipboard.writeText($("sreDraft").value);if(epoch===draftEpoch)$("sreCopyStatus").textContent=tr("copied");}catch{if(epoch===draftEpoch)$("sreCopyStatus").textContent=tr("copyFail");}};
host.addEventListener("input",e=>{
 if(e.target.closest("#sreReviewList,#sreDraftWrap,#csfSmartReview"))return;
 if(e.target.closest("#sreRefFields")){
  $("sreRefMessage").textContent="";
  return; // Editing is staged; saved limits and the current review stay in force until Save.
 }
 if(e.target.id==="sreRefMode"){
  $("sreContext").checked=false;
  renderRefsCount();
 }
 if(e.target.id==="sre-WBC")$("sreCorrection").value="unknown";
 invalidate();refreshContext();renderIndices();
});
host.querySelectorAll("[data-jump]").forEach(b=>b.onclick=()=>document.querySelector('[data-tab="'+b.dataset.jump+'"]').click());
document.addEventListener("hemo-session-replaced",resetCase);
document.addEventListener("hemo-language",()=>{
 if(host.classList.contains("active")||host.lang!==(fa()?"fa":"en")){checkSource();localize();}
});
for(const k of ["sampleId","patientName","rawWbc"])$(k).addEventListener("input",()=>{checkSource();});
$("tabSmartReview").addEventListener("click",()=>{checkSource();localize();});
resetCase();localize();setStatus("ready");
})();
