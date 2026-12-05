// ឯកសារទិន្នន័យសំណួរ៖ questions.js
// ដំណាក់កាលទី ១៖ ទំព័រទី 1 ដល់ 17 (Endocrinology, Nutrition, Adrenal Insufficiency)

const dataMET01 = [
  {
    "id": 1,
    "question": "1) Which of the following confirmed values meet the diagnostic threshold for diabetes?",
    "correct": "fasting blood glucose equal to or greater than 126mg/dl.",
    "incorrect": [
      "fasting blood glucose equal to or greater than 140mg/dl",
      "random glucose greater than 160 mg/dl",
      "2 hour post prandial glucose greater than or equal to 126 mg/dl"
    ]
  },
  {
    "id": 2,
    "question": "2) Of the following, who is at greatest risk for type 1 diabetes?",
    "correct": "Someone with family members who have celiac and thyroid disease.",
    "incorrect": [
      "Someone with family members who have type 2 diabetes.",
      "Someone who is overweight and smokes cigarettes.",
      "Someone who has a history of severe and chronic hypoglycemia."
    ]
  },
  {
    "id": 3,
    "question": "3) Which of the following best describes type 1 diabetes?",
    "correct": "auto-immune disease that attacks the beta cells of the pancreas",
    "incorrect": [
      "insulin resistance secondary to obesity",
      "hyperglycemia that can be treated with pills or insulin",
      "a disease that is more common in children who drink cows milk"
    ]
  },
  {
    "id": 4,
    "question": "4) Circle the statement that reflects the action of insulin.?",
    "correct": "all of the above",
    "incorrect": [
      "enhances lipogenesis",
      "inhibits glycogenolysis",
      "promotes protein synthesis"
    ]
  },
  {
    "id": 5,
    "question": "5) Tight glucose control reduces the risk of diabetes related complications. Circle the blood glucose targets as outlined by the American Diabetes Association.?",
    "correct": "before meal glucose 70mg/dl-130mg/dl 1-2 hours after a meal, <180mg/dl A1c<7%",
    "incorrect": [
      "before meal glucose 80mg/dl-120mg/dl, post prandial glucose 100mg/dl-140mg/dl",
      "glucose between 70mg/dl-150mg/dl A1c less than 6.5%",
      "fasting glucose <126mg/dl, random <200mg/dl"
    ]
  },
  {
    "id": 6,
    "question": "6) TR is taking 15 units of glargine at bedtime and 4 units of humalog before each meal. TR is experiencing at least one episode of hypoglycemia a day, usually between meals. TR checks glucose levels before each meal. Pre meal glucose levels are 110 mg/dl on average. What initial change in self-management would you recommend?",
    "correct": "decrease the humalog by 1 unit each meal",
    "incorrect": [
      "decrease the glargine dose by 2 units",
      "ask TR to monitor 2 hour post-prandial glucose levels",
      "ask TR to increase carbohydrate intake by 15 gms at each meal"
    ]
  },
  {
    "id": 7,
    "question": "7) Diabetes Ketoacidosis (DKA) is a dangerous condition for people with diabetes. Which of the following statements is NOT accurate?",
    "correct": "Sub-Q insulin should be given 4 hours after the intravenous insulin infusion is discontinued.",
    "incorrect": [
      "the two most important things the patient needs are fluid and insulin",
      "DKA is often precipitated by illness or infection.",
      "people with type 1 diabetes are more likely to go into DKA"
    ]
  },
  {
    "id": 8,
    "question": "8) KL is a 24 year old admitted in DKA. Which of the following insulins may be used intravenously to treat his hyperglycemia?",
    "correct": "regular",
    "incorrect": [
      "lantus",
      "NPH",
      "a basal bolus combination"
    ]
  },
  {
    "id": 9,
    "question": "9) Which of the following is a risk factor for HHNS (hyperglycemic, hyperosmolar nonketotic syndrome) in persons with type 2 diabetes.?",
    "correct": "viral infection",
    "incorrect": [
      "stress",
      "occasional alcohol intake",
      "over insulinization"
    ]
  },
  {
    "id": 10,
    "question": "10) During a diabetes education session, you notice the patient is beginning to sweat and get shaky. She uses her meter to test her blood glucose and it is 58. The patient tells you she has a box of raisins in her purse. What is the best action?",
    "correct": "advise the patient to eat about 2 tablespoons of her raisins",
    "incorrect": [
      "leave the room to get 3 glucose tablets",
      "call the doctor for orders",
      "give a glucagon injection"
    ]
  },
  {
    "id": 11,
    "question": "11) According to the Diabetes Control and Complications Trial (DCCT), patients with intensive diabetes management had a significant reduction in:?",
    "correct": "all three microvascular complications of diabetes",
    "incorrect": [
      "retinopathy progression only",
      "macrovascular complications",
      "macrovascular and microvascular complications"
    ]
  },
  {
    "id": 12,
    "question": "12) The main feature of proliferative retinopathy is: [Multiple Choice ] ?",
    "correct": "Growth of new blood vessels",
    "incorrect": [
      "Proliferation of cotton wool spots.",
      "Venous beading",
      "Thickening of the retina"
    ]
  },
  {
    "id": 13,
    "question": "13) Risk factor reduction prevents complications. Which of the following actions will reduce microvascular disease?",
    "correct": "controlling hypertension",
    "incorrect": [
      "Increasing fiber intake",
      "taking a daily aspirin",
      "stress management"
    ]
  },
  {
    "id": 14,
    "question": "14) Which of the following is an example of a peripheral sensory polyneuropathy: ?",
    "correct": "\"stocking glove\" loss of protective sensation",
    "incorrect": [
      "intermittent claudication",
      "loss of the fat pad below the metatarsal head",
      "gustatory sweating"
    ]
  },
  {
    "id": 15,
    "question": "15) Of the following, which risk factor is most predictive for future foot ulcers?",
    "correct": "history of previous foot ulceration or amputation",
    "incorrect": [
      "loss of protective sensation",
      "smoking",
      "insulin treatment"
    ]
  },
  {
    "id": 16,
    "question": "16) Which of the following is a correct retinopathy screening guideline according to the American Diabetes Association?",
    "correct": "Patients with new onset type 2 diabetes require a dilated eye exam upon diagnosis.",
    "incorrect": [
      "For both Type 1 and Type 2 diabetes, a dilated eye exam should be done upon diagnosis.",
      "Eye examinations must be provided in-person by an experienced Ophthalmologist or Optometrist.",
      "Laser photocoagulation should be provided to patients with nonproliferative retinopathy."
    ]
  },
  {
    "id": 17,
    "question": "17) Which of the following is a true statement about microvascular disease? [MultipleChoice ] ?",
    "correct": "Cigarette smoking increases risk of nephropathy.",
    "incorrect": [
      "Erectile dysfunction is an indicator of nephropathy,",
      "Alchohol consumption decreases neuropathic pain.",
      "Proteinuria is an early indicator of retinopathy."
    ]
  },
  {
    "id": 18,
    "question": "18) Which of the following findings may occur when a person with diabetes has a severe infection?",
    "correct": "hyperglycemia",
    "incorrect": [
      "hypoglycemia",
      "decreased insulin requirements",
      "somogyi effect"
    ]
  },
  {
    "id": 19,
    "question": "19) Diabetic nephropathy is a clinical syndrome characterized by the following?",
    "correct": "All of the about",
    "incorrect": [
      "Persistent albuminuria (>300 mg/d or >200 μg/min) that is confirmed on at least 2 occasions 3-6 months apart",
      "Progressive decline in the glomerular filtration rate (GFR)",
      "Elevated arterial blood pressure"
    ]
  },
  {
    "id": 20,
    "question": "20) Une patiente de 53 ans est hospitalisé pour le bilan d'une perdre du poids (anorexie, amaigrissement de 3 kg en 4 semaines, asthénie). Quel signe clinique est plus un argument pour une hyperthyroïdie?",
    "correct": "Palpitation à 120/mn",
    "incorrect": [
      "Tremblement des extrémités",
      "Hypertension",
      "Angoisse",
      "Asthénie"
    ]
  },
  {
    "id": 21,
    "question": "21) Quel facteur aggravant l'orbithopathie dysthyroïdienne devez vous rechercher?",
    "correct": "Tabagism actif",
    "incorrect": [
      "Tabagism sevré",
      "Régime sans iode",
      "Alcoolism actif",
      "Alcoolism sevré"
    ]
  },
  {
    "id": 22,
    "question": "22) Quel bilan hormonal vous prescrivez dans le premier plan pour confirmer l'hyperthyroïdie?",
    "correct": "TSH, T3L, T4L",
    "incorrect": [
      "TSH, T3L",
      "T4L, T3L",
      "THS, T4L",
      "T4L"
    ]
  },
  {
    "id": 23,
    "question": "23) Quel examen paraclinique prescrivez-vous à visée étiologique de l'hyperthyroïdie dans le premier plan?",
    "correct": "Echographie de la thyroid",
    "incorrect": [
      "TDM du cou",
      "Echocardiographie",
      "IRM du cou",
      "Scintigraphie"
    ]
  },
  {
    "id": 24,
    "question": "24) Quel est l'examen biologique pour confirmer le diagnostic de la maladie de Basedow?",
    "correct": "Ac-anti récepteur de la TSH",
    "incorrect": [
      "Ac-anti thyroglobuline",
      "Ac-anti TPO",
      "Thyroglubuline",
      "Calcitonine"
    ]
  },
  {
    "id": 25,
    "question": "25) jours après vous commencez le traitement par PTU votre patiente présente de la fièvre et douleur de la gorge. Quelle est votre mesure à prendre?",
    "correct": "Hg urgence",
    "incorrect": [
      "TSH urgence",
      "T4L urgence",
      "TSH, T3L, T4L urgence",
      "Procalcitonine urgence"
    ]
  },
  {
    "id": 26,
    "question": "26) Quelle est le bilan pré-thérapeutique (ATS) à faire chez les femmes ayant une hyperthyroïdie?",
    "correct": "bHCG",
    "incorrect": [
      "Hg",
      "Fonction rénal",
      "Procalcitonine",
      "Calcitonine"
    ]
  },
  {
    "id": 27,
    "question": "27) Les sigines et symptômes si-dessous ce sont des caractères d'une exopthalmie maligne sauf un le quel?",
    "correct": "Exopthalmie < 25mm, réductible, non douloureuse",
    "incorrect": [
      "Exopthalmie > 25mm, irréductible, douloureuse",
      "Inocclusion palpébrale (infiltration oedémateuse)",
      "Atteinte neuropathique: diplopie",
      "Atteinte inflammatoire: kératite"
    ]
  },
  {
    "id": 28,
    "question": "28) Quel est, parmi les éléments de l'anamnèse celui qui n'est pas lié à un risque de dénutrition ?",
    "correct": "le sexe masculin ou féminin",
    "incorrect": [
      "les conditions sociales (vit seul)",
      "l'antécédent de gastrectomie",
      "contexte dépression mentale",
      "le trouble de la déglutition"
    ]
  },
  {
    "id": 29,
    "question": "29) Parmi les élément de dénutrition suivants, lequel n'est pas juste ?",
    "correct": "État d'agression diminue les besoins",
    "incorrect": [
      "Déséquilibre entre les apports et les besoins",
      "Altération de composition corporelle",
      "Altération de fonction physiologique",
      "État d'agression augmente les besoins"
    ]
  },
  {
    "id": 30,
    "question": "30) Lequel n'est pas un élément clinique en faveur du diagnostic de dénutrition présentant chez un patient adulte jeune ?",
    "correct": "la perte de poids récente ≥5% en 6 mois",
    "incorrect": [
      "indice de masse corporelle inférieur à 18,5",
      "l'amyotrophie des quatre membres",
      "la diminution des capacités fonctionnelles",
      "la perte de poids récente ≥10% en 6 mois"
    ]
  },
  {
    "id": 31,
    "question": "31) Concernant l'index de masse corporelle, lequel est un élément clinique en faveur du diagnostic de dénutrition modérée présentant chez un patient âgé≥70 ans?",
    "correct": "IMC≤21",
    "incorrect": [
      "IMC≤18,5",
      "IMC≤18",
      "Albumine <20g/l",
      "Albumine <30g/l"
    ]
  },
  {
    "id": 32,
    "question": "32) Les propositions suivantes sont les indices anthropométriques dans le diagnostic dénutrition, sauf: ?",
    "correct": "Mesure tour de la hanche",
    "incorrect": [
      "Périmètre brachiale",
      "Indice de masse corporelle",
      "Pli cutané rétro-tricipital",
      "Mesure talon-genou"
    ]
  },
  {
    "id": 33,
    "question": "33) Les propositions suivantes sont les indices anthropométriques de la dénutrition, laquelle est pour mesurer la masse maigre: ?",
    "correct": "Périmètre brachiale",
    "incorrect": [
      "Indice de masse corporelle",
      "Pli cutané rétro-tricipital",
      "Mesure talon-genou",
      "Mesure tour de la hanche"
    ]
  },
  {
    "id": 34,
    "question": "34) Les propositions suivantes sont les indices anthropométriques de la dénutrition, laquelle est pour mesurer la masse grasse: ?",
    "correct": "Pli cutané rétro-tricipital",
    "incorrect": [
      "Périmètre brachiale",
      "Indice de masse corporelle",
      "Mesure talon-genou",
      "Mesure tour de la hanche"
    ]
  },
  {
    "id": 35,
    "question": "35) Parmi les propositions suivantes concernant la gravité de la dénutrition chez le sujet âgé, laquelle n'est pas juste ?",
    "correct": "Est un facteur pronostic dependant",
    "incorrect": [
      "Augmente le risque d'infection",
      "Augmente le risque de décès",
      "Augmente la durée d'hospitalisation",
      "Est un facteur pronostic indépendant"
    ]
  },
  {
    "id": 36,
    "question": "36) Face à l'aggression (Stress, traumatisme, chirurgie, infection sévère), la réponse de notre organisme donne?",
    "correct": "Diminue la production hépatique de l'albumine",
    "incorrect": [
      "Augmente la métabolisme de bas",
      "Augmente la dépense énergétique de repos",
      "Hyperproduction des protéines inflammatoires",
      "Augmente la production hépatique de l'albumine"
    ]
  },
  {
    "id": 37,
    "question": "37) Dans l'état aggression (Stress, traumatisme, chirurgie, infection sévère), une des hormones suivantes n'est pas augmentée, laquelle?",
    "correct": "La thyroxine",
    "incorrect": [
      "Le glucagon",
      "Le cortisol",
      "L'adrénaline",
      "La catécholamine"
    ]
  },
  {
    "id": 38,
    "question": "38) Parmi les propositions suivantes concernant l'albumine, une seule est fausse. Laquelle?",
    "correct": "Est le meilleur marqueur de la dénutrition aiguë",
    "incorrect": [
      "Est normalement présente dans le plasma à un taux plus élevé que celui de l'ensemble de toutes les autres protéines",
      "Est bio-synthétisée dans le foie",
      "Son taux plasmatique abaissé favorise la constitution de l'ascite chronique",
      "Constitue un bon marqueur de la dénutrition"
    ]
  },
  {
    "id": 39,
    "question": "39) Lequel est un élément biologique en faveur du diagnostic de dénutrition?",
    "correct": "albuminémie <30g/l",
    "incorrect": [
      "transthyrétinémie >300 mg/l",
      "LDL - cholestérol augmenté",
      "proteine (C) réactive est élevée",
      "transferrinémie augmentée"
    ]
  },
  {
    "id": 40,
    "question": "40) Lequel n'est pas un élément biologique nécessaire dans la condition de risque de dénutrition?",
    "correct": "Les leucocytes",
    "incorrect": [
      "Sérum albumine",
      "Sérum préalbumine",
      "Sérum cholestérol",
      "Les lymphocytes"
    ]
  },
  {
    "id": 41,
    "question": "41) Au stade d'insuffisance rénale terminale (patient dialysé): une réponse juste?",
    "correct": "La dénutrition majore le risque de mortalité",
    "incorrect": [
      "L'état nutritionnel n'a aucune influence sur le pronostic",
      "L'obésité est un facteur péjoratif qui aggrave le pronostic",
      "La perte de poids améliore le pronostic",
      "La prise de poids aggrave le pronostic"
    ]
  },
  {
    "id": 42,
    "question": "42) Parmi les propositions suivantes concernant les compléments nutritionnels oraux (CNO), laquelle n'est pas juste ?",
    "correct": "Peut remplacer les aliments normaux",
    "incorrect": [
      "Au moins 2fois / j et 2h avant les repas",
      "Ne remplace pas les aliments normaux",
      "Peut être mélangé aux aliments",
      "Les goûts sont sucrés ou salés"
    ]
  },
  {
    "id": 43,
    "question": "43) Vous préconiser une nutrition parentérale car:?",
    "correct": "Toutes ces propositions sont fausses",
    "incorrect": [
      "L'utilisation de la voie digestive est impossible en raison de l' ATCD de gastrectomie",
      "La nutrition parentérale entraine moins de risque de complication infectieuse que la nutrition entérale",
      "La nutrition parentérale entraine moins de risque d'hyperglycémie que la nutrition entérale",
      "La nutrition parentérale est moins couteuse que la nutrition entérale"
    ]
  },
  {
    "id": 44,
    "question": "44) L'obésité grade I chez un adulte jeune est défini par : ?",
    "correct": "Un IMC > 30 kg/m²",
    "incorrect": [
      "Un IMC >25 kg/m²",
      "Un IMC > 35 kg/m²",
      "Un IMC > 40 kg/m²",
      "Un IMC > 23 kg/m²"
    ]
  },
  {
    "id": 45,
    "question": "45) Les elements suivants sont à déterminer le risque de dénutrition, sauf: ?",
    "correct": "La perte de gout",
    "incorrect": [
      "La perte d'appétit",
      "Le stress psychologique",
      "La perte de poids",
      "L'index de masse corporelle"
    ]
  },
  {
    "id": 46,
    "question": "46) On préfère la nutrition entérale par rapport à la nutrition parentérale car: Une seule est fausse?",
    "correct": "Elle est demandée par les patients hôpitalisés",
    "incorrect": [
      "Elle est plus simple et moins coûteuse",
      "Elle a un effet trophique sur muqueuse intestinale",
      "Elle a moins de complications métaboliques",
      "Elle est indiquée dans le digestif fonctionnel"
    ]
  },
  {
    "id": 47,
    "question": "47) On préfère la nutrition parentérale par rapport à la nutrition entérale car: Une seule est fausse?",
    "correct": "Le patient a eu une gastrectomie partielle",
    "incorrect": [
      "Le patient a une malabsorption intestinale",
      "Le patient a une perforation intestinale",
      "Le patient a une occlusion intestinale",
      "Le patient a un vomissement incohersible"
    ]
  },
  {
    "id": 48,
    "question": "48) Un patient de 53 ans est hospitalisé pour le bilan d'une baisse de l'état général (anorexie, amaigrissement de 3 kg en 2 semaines, asthénie), diarrhées et vomissements depuis 2 semaines. Vous évoquez 2 diagnostics différenties: une gastro-entérite par intoxication alimentaire et une insuffisance surrénalienne aiguë (ISA). Quel signe clinique est plus un argument pour une ISA ?",
    "correct": "Mélanodermie",
    "incorrect": [
      "Diarrhées glairo-sanglantes",
      "Hypotension",
      "Douleurs abdominales",
      "Fièvre à 38(°C)"
    ]
  },
  {
    "id": 49,
    "question": "49) Vous suspectez une ISA chez une patiente de 45 ans, avec pour facteur déclenchant possible une infection urinaire. Parmi les critères suivants, lequel est un critère de gravité immédiate ?",
    "correct": "Confusion",
    "incorrect": [
      "FC>90/min",
      "T>38(°C)",
      "FR>20/min",
      "Diurèse <50 ml/kg/min"
    ]
  },
  {
    "id": 50,
    "question": "50) Madame F, 33 ans a été amenée par sa famille pour un malaise il y a 1 heure, sans perte de conscience. Elle se plaignait d'asthénie, anorexie et vomissements depuis 3 semaines. A l'examen clinique: PA=85/60 mmHg, FC=100/min. T=37,9°C; confusion. Abdomen sensible de façon diffuse mais particulièrement en fosse iliaque droite. Vous évoquez une ISA. Parmi les diagnostics ci-dessous, quel diagnostic différentiel évoquez-vous en urgence ?",
    "correct": "Choc septique secondaire à une appendicite compliquée",
    "incorrect": [
      "Choc hémorragique secondaire à une grossesse extra-utérine",
      "Choc cardiogénique secondaire à une embolie pulmonaire",
      "Choc hypovolémique secondaire à une insuffisance rénale aiguë",
      "Choc anaphylactique secondaire à une allergie médicamenteuse"
    ]
  },
  {
    "id": 51,
    "question": "51) Le diagnostic étiologique d'une hyponatrémie nécessite d'évaluer l'état d'hydratation extra-cellullaire et un ionogramme urinaire. Concernant cet examen, indiquez la proposition exacte.?",
    "correct": "Oriente vers une insuffisance surrénale si natriurèse >20 mmol/l",
    "incorrect": [
      "Nécessite une diurèse des 24h",
      "Difficile à réaliser car il faut une sonde urinaire",
      "Oriente vers une insuffisance surrénale si natriurèse <20 mmol/l",
      "Après injection de furosémide pour relancer la diurèse si oligurie"
    ]
  },
  {
    "id": 52,
    "question": "52) Concernant le traitement hormonal en urgence, indiquez les propositions exactes?",
    "correct": "Hémisuccinate d'hydrocortisone 50 mg IV, 4 fois / 24h",
    "incorrect": [
      "Hémisuccinate d'hydrocortisone 200 mg IV, 1 fois/24h",
      "Hémisuccinate d'hydrocortisone la voie PO est possible si pas de voie IV",
      "Hémisuccinate d'hydrocortisone à débuter dès la confirmation diagnostique",
      "Hémisuccinate d'hydrocortisone remplacé par Fludrocortisone si indisponible"
    ]
  },
  {
    "id": 53,
    "question": "53) Parmi les cas de découverte récente chez les Cambodgiens de souche, quelle est la cause la plus fréquente d'insuffisance surrénale lente?",
    "correct": "Tuberculose",
    "incorrect": [
      "Rétraction corticale",
      "Métastases d'un cancer pulmonaire",
      "Déficit enzymatique",
      "Accident des anticoagulants"
    ]
  },
  {
    "id": 54,
    "question": "54) Parmi les thérapeutiques ci-dessous, laquelle est dangereuse en présence d'une insuffisance surrénale primitive ?",
    "correct": "Potassium",
    "incorrect": [
      "Pénicilline",
      "Hydrocortisone",
      "Régime normosodé",
      "9 alpha Fluorohydrocortisone"
    ]
  },
  {
    "id": 55,
    "question": "55) Quelle est la condition qui permet de porter avec certitude le diagnostic de maladie d'Addison?",
    "correct": "Le taux de 17 OH urinaires est inférieur à 2 mg/24h et ne s'élève pas après stimulation par le synacthène",
    "incorrect": [
      "La cortisolémie est inférieure à 5 microgrammes pour 100 ml",
      "L'hypotension, l'hyponatrémie et l'hyperkaliémie sont présentes",
      "Le taux des 17 OH urinaires est inférieur à 2 mg/24h et ne s'élève pas",
      "Le taux d'ACTH plasmatique est normal"
    ]
  },
  {
    "id": 56,
    "question": "56) Une malade de 42 ans est traitée depuis 5 ans pour une authentique insuffisance surrénale chronique. Elle reste fatiguée et hypertendue. Une erreur importante dans la prescription de son traitement précisé ci-dessous est probablement responsable de ce mauvais résultat:?",
    "correct": "Flurocortisone 50 mg: un comprimé le matin",
    "incorrect": [
      "Hydrocortisone 10 mg: un comprimé le matin, à midi et le soir",
      "Vitamine (C) 50 mg: un comprimé le matin et à midi",
      "Traitement à maintenir en permanence, doses à tripler en cas d'épisode infectieux intercurrent",
      "Maintien d'une alimentation très peu salée en raison de la corticothérapie"
    ]
  },
  {
    "id": 57,
    "question": "57) Vous explorez une maladie d'Addison d'origine tuberculeuse. Parmi les propositions suivantes, concernant l'exploration hypophyso-surrénale, quelle est celle ou quelles sont celles qui est (sont) exacte(s) ?",
    "correct": "Il existe des calcifications au niveau des cortico-surrénales",
    "incorrect": [
      "Le taux d'ACTH plasmatique est bas",
      "Le test de stimulation par le synacthène est positif",
      "L'activité rénine plasmatique (ARP) est base",
      "Il existe une hypokaliémie en période de décompensation"
    ]
  },
  {
    "id": 58,
    "question": "58) Mme B, 63 ans, est amenée aux urgences par son mari pour confusion. Dans ses antécédents, on note une hypothyroïdie substituée, un diabète insulino-requérant équilibré. Son mari vous précise que depuis 3 semaines, elle est beaucoup plus fatiguée, et elle a perdu du poids. Ce qui les amène ce jour, c'est que Mme B ne sait plus ni où elle est, ni la date du jour. A cela s'ajoutent des vomissements et des douleurs abdominales diffuses. A l'examen clinique: PA=95/53 mmHg, FC=97/mn T0=38°2. Elle tient des propos confus. Vous êtes frappé par la couleur foncée de sa peau. Elle présente de francs signes de déshydratation intra et extra cellulaire. L'examen abdominal révèle une sensibilité diffuse, mais pas de défense ni de contracture. L'examen cutané retrouve un vitiligo. Le reste de l'examen est sans particularité. Quelle est votre hypothèse diagnostique :?",
    "correct": "Insuffisance surrénalienne aiguë périphérique",
    "incorrect": [
      "Insuffisance surrénalienne aiguë centrale",
      "Péritonite",
      "Sepsis sévère",
      "Lupus érythémateux disséminé en poussée"
    ]
  },
  {
    "id": 59,
    "question": "59) Mme B, 63 ans, est amenée aux urgences par son mari pour confusion. Dans ses antécédents, on note une hypothyroïdie substituée, un diabète insulino-requérant équilibré. Son mari vous précise que depuis 3 semaines, elle est beaucoup plus fatiguée, et elle a perdu du poids. Ce qui les amène ce jour, c'est que Mme B ne sait plus ni où elle est, ni la date du jour. A cela s'ajoutent des vomissements et des douleurs abdominales diffuses. A l'examen clinique: PA=95/53 mmHg, FC=97/mn, To=38°2. Elle tient des propos confus. Vous êtes frappé par la couleur foncée de sa peau. Elle présente de francs signes de déshydratation intra et extra cellulaire. L'examen abdominal révèle une sensibilité diffuse, mais pas de défense ni de contracture. L'examen cutané retrouve un vitiligo. Le reste de l'examen est sans particularité. Que signifie la mélanodermie?",
    "correct": "Excès d'ACTH",
    "incorrect": [
      "Excès de TRH",
      "Excès de TSH",
      "Déshydratation extracellulaire",
      "Exposition solaire prolongée"
    ]
  },
  {
    "id": 60,
    "question": "60) Mme B, 63 ans, est amenée aux urgences par son mari pour confusion. Dans ses antécédents, on note une hypothyroïdie substituée, un diabète insulino-requérant équilibré. Son mari vous précise que depuis 3 semaines, elle est beaucoup plus fatiguée, et elle a perdu du poids. Ce qui les amène ce jour, c'est que Mme B ne sait plus ni où elle est, ni la date du jour. A cela s'ajoutent des vomissements et des douleurs abdominales diffuses. A l'examen clinique: PA=95/53 mmHg, FC=97/mn, To=38°2. Elle tient des propos confus. Vous êtes frappé par la couleur foncée de sa peau. Elle présente de francs signes de déshydratation intra et extra cellulaire. L'examen abdominal révèle une sensibilité diffuse, mais pas de défense ni de contracture. L'examen cutané retrouve un vitiligo. Le reste de l'examen est sans particularité. Quels trouble ionique vous attendez-vous à retrouver ?",
    "correct": "Hyponatrémie",
    "incorrect": [
      "Hypokaliémie",
      "Hypermagnésémie",
      "Hypernatrémie",
      "Riens"
    ]
  },
  {
    "id": 61,
    "question": "61) Mme B, 63 ans, est amenée aux urgences par son mari pour confusion. Dans ses antécédents, on note une hypothyroïdie substituée, un diabète insulino-requérant équilibré. Son mari vous précise que depuis 3 semaines, elle est beaucoup plus fatiguée, et elle a perdu du poids. Ce qui les amène ce jour, c'est que Mme B ne sait plus ni où elle est, ni la date du jour. A cela s'ajoutent des vomissements et des douleurs abdominales diffuses. A l'examen clinique: PA=95/53 mmHg, FC=97/mn. T0=38°2. Elle tient des propos confus. Vous êtes frappé par la couleur foncée de sa peau. Elle présente de francs signes de déshydratation intra et extra cellulaire. L'examen abdominal révèle une sensibilité diffuse, mais pas de défense ni de contracture. L'examen cutané retrouve un vitiligo. Le reste de l'examen est sans particularité. Quel sera votre bilan étiologique en urgence :?",
    "correct": "Dosage cortisol et ACTH",
    "incorrect": [
      "Test au synacthène",
      "Dosage cortisol et TSH",
      "Dosage aldostérone",
      "Dosage rénine"
    ]
  },
  {
    "id": 62,
    "question": "62) Mme B, 63 ans, est amenée aux urgences par son mari pour confusion. Dans ses antécédents, on note une hypothyroïdie substituée, un diabète insulino-requérant équilibré. Son mari vous précise que depuis 3 semaines, elle est beaucoup plus fatiguée, et elle a perdu du poids. Ce qui les amène ce jour, c'est que Mme B ne sait plus ni où elle est, ni la date du jour. A cela s'ajoutent des vomissements et des douleurs abdominales diffuses. A l'examen clinique: PA=95/53 mmHg, FC=97/mn To=38°2. Elle tient des propos confus. Vous êtes frappé par la couleur foncée de sa peau. Elle présente de francs signes de déshydratation intra et extra cellulaire. L'examen abdominal révèle une sensibilité diffuse, mais pas de défense ni de contracture. L'examen cutané retrouve un vitiligo. Le reste de l'examen est sans particularité. Quelle est la principale étiologie ?",
    "correct": "Tuberculose surrénalienne et atteinte auto-immune",
    "incorrect": [
      "Hémorragie surrénalienne",
      "Thrombose surrénalienne",
      "Bloc 21 alpha hydroxylase",
      "Cancer surrénalienne"
    ]
  },
  {
    "id": 63,
    "question": "63) Mme B, 63 ans, est amenée aux urgences par son mari pour confusion. Dans ses antécédents, on note une hypothyroïdie substituée, un diabète insulino-requérant équilibré. Son mari vous précise que depuis 3 semaines, elle est beaucoup plus fatiguée, et elle a perdu du poids. Ce qui les amène ce jour, c'est que Mme B ne sait plus ni où elle est, ni la date du jour. A cela s'ajoutent des vomissements et des douleurs abdominales diffuses. A l'examen clinique: PA=95/53 mmHg, FC=97/mn, T0=38°2. Elle tient des propos confus. Vous êtes frappé par la couleur foncée de sa peau. Elle présente de francs signes de déshydratation intra et extra cellulaire. L'examen abdominal révèle une sensibilité diffuse, mais pas de défense ni de contracture. L'examen cutané retrouve un vitiligo. Le reste de l'examen est sans particularité. Quel va être votre traitement en urgence ?",
    "correct": "Remplissage vasculaire et glucocorticoïde IVSE",
    "incorrect": [
      "Apport de K+",
      "Insuline glucose",
      "Minéralocorticoïde IVSE",
      "Glucocorticoïde PO"
    ]
  },
  {
    "id": 64,
    "question": "64) Quel est le diagnostic d'un patient avec état dyspnéique fébrile après 48h d'hospitalisation? (QRU) (SBA)?",
    "correct": "Pneumonie nosocomiale",
    "incorrect": [
      "Pneumonie Inhalation",
      "Pneumonie communautaire",
      "Bronchite aigue",
      "Pneumocystose"
    ]
  },
  {
    "id": 65,
    "question": "65) Devant un tableau de Pneumonie au cours d'hospitalisation, quel examen clinique faites-vous? (QRU) (SBA)?",
    "correct": "Intérogatoire pour savoir s'il y a des troubles de deglutition",
    "incorrect": [
      "Auscultation cardiaque",
      "Examen neurologique",
      "Regardez sur son état veineux",
      "Regardez son Sonde Urinaire"
    ]
  },
  {
    "id": 66,
    "question": "66) Examen clinique montrait une toux avec des crachats verdâtres avec des crépitants basale droite, quel examen paraclinique demandez-vous pour confirmer le diagnostic ? (QRU) (SBA)?",
    "correct": "Radiographie pulmonaire",
    "incorrect": [
      "CRP + NSF + VS",
      "Tubage gastrique",
      "Bronchoscopie",
      "Échographie abdomino-pelvienne"
    ]
  },
  {
    "id": 67,
    "question": "67) La Radio pulmonaire montrait une opacité floue basale droite. Le diagnostic est confirmé pour une Pneumonie nosocomiale, quel est le germe le plus souvent peut responsable dans cette pathologie? (QRU) (SBA)?",
    "correct": "Pseudomonase spp",
    "incorrect": [
      "Streptococcus susi",
      "Streptococcus pneumoniae à SDP",
      "Staphylococcus Méti-Résistant",
      "Staphylococcus Blanc"
    ]
  },
  {
    "id": 68,
    "question": "68) Quel est le traitement proposez-vous pour une Pneumonie nosocomiale (germe indéterminé)? (QRU) (SBA)?",
    "correct": "Ceftazidime +/- Vancomycine",
    "incorrect": [
      "Ceftazidime",
      "Ceftriaxone + Moxifloxacine",
      "Amoxicilline + Acide clavulanique",
      "Cabarpenem"
    ]
  },
  {
    "id": 69,
    "question": "69) Définition d'une infection nosocomiale: (QRU) (SBA)?",
    "correct": "Après 48h d'hospitalisation",
    "incorrect": [
      "Avant d'être hospitalisé",
      "Au cours d'une hospitalisation",
      "Après une semaine d'hospitalisation",
      "Après avoir réalisé des gestes invasifs (intubé ventilé, FOGD, Sonde urinaire...)"
    ]
  },
  {
    "id": 70,
    "question": "70) Quelle antibiotiques anti-staphylococcique à choisir devant une infection due au Staph Méti-R: (QRU) (SBA)?",
    "correct": "VANCOMYCINE",
    "incorrect": [
      "OXACILLINE",
      "CEFTRIAXONE",
      "CEFTAZIDIME",
      "AMOXICILLINE"
    ]
  },
  {
    "id": 71,
    "question": "71) Quelle antibiotique peut-on donner pour une infection dû au group de Pseudomonas: (QRU) (SBA)?",
    "correct": "CEFTAZIDIME",
    "incorrect": [
      "BACTRIM",
      "OFLOXACINE",
      "CEFTRIAXONE",
      "ACIDE FUSIDIQUE"
    ]
  },
  {
    "id": 72,
    "question": "72) Quelles sont les infections nosocomiales le plus rencontrée au Cambodge: (QRU) (SBA)?",
    "correct": "Infection respiratoire",
    "incorrect": [
      "Infection digestive",
      "Infection urinaire",
      "Infection sur cathéter",
      "Infection de la plaie post opéré"
    ]
  },
  {
    "id": 73,
    "question": "73) Quel est le cause de l'hyper-éosinophilie le plus rencontré au Cambodge: (QRU) (SBA)?",
    "correct": "Cause Parasitaire",
    "incorrect": [
      "Cause allergique",
      "Utilisation des Antibiotiques",
      "Cause néoplasique",
      "Maladie du sang"
    ]
  },
  {
    "id": 74,
    "question": "74) Devant une hyperéosinophilique, quel examen demander vous en premier intention: (QRU) (SBA)?",
    "correct": "Examen parasitologie des selle",
    "incorrect": [
      "CRP+NSF+VS",
      "Les auto-anticorps",
      "BOM",
      "Coproculture"
    ]
  },
  {
    "id": 75,
    "question": "75) Un patient de 76 ans est hospitalisé dans votre service depuis 5 jours pour baisse de l'état générale. Il présente brutalement une dyspnée. Quels sont les éléments suivants qui vous paraissent des arguments en faveur d'une embolie pulmonaire ? (CM)?",
    "correct": "Un antécédent personnel de maladie thrombo-embolique veineuse, Son âge",
    "incorrect": [
      "Son âge",
      "Une fréquence cardiaque à 80/min",
      "Un antécédent de chirurgie de prothèse de hanche il y a 1 an",
      "Des crépitants"
    ]
  },
  {
    "id": 76,
    "question": "76) Vous examinez durant votre visite un patient fébrile avec une suspicion d'infection du cathéter. Parmi les signes suivants, lequel n'est pas un critère de sévérité ? (CS)?",
    "correct": "Une fréquence respiratoire >20/min",
    "incorrect": [
      "Une hypotension < 90mmHg",
      "Une oligurie <0.5ml/kg/h",
      "Des troubles de conscience",
      "Une hypoxémie < 60mmHg en air"
    ]
  },
  {
    "id": 77,
    "question": "77) Un patient hospitalisé dans votre unité a été hospitalisé pour sepsis sévère. Des hémocultures ont été réalisées à l'admission. L'examen direct a révélé des bacilles gram positif. Quel(s) germe(s) vous parait responsable(s) d'après ce résultat ? (CM)?",
    "correct": "Un staphylocoque, Un pneumocoque",
    "incorrect": [
      "Un méningocoque",
      "Un Escherichia Coli",
      "Un pneumocoque",
      "Un Pseudomonas Aeruginosa"
    ]
  },
  {
    "id": 78,
    "question": "78) Parmi les éléments biologiques suivants, lesquels évoquent un syndrome inflammatoire biologique ? (CM)?",
    "correct": "Une élévation de la CRP, Une thrombocytose, Un fibrinogène élevé",
    "incorrect": [
      "Une haptoglobine effondrée",
      "Une albumine augmentée",
      "Un fibrinogène élevé",
      "Une thrombocytose"
    ]
  },
  {
    "id": 79,
    "question": "79) Face à un patient hospitalisé confus, quels signes sont en faveur d'une encéphalopathie par carence en vitamine B1? (CM)?",
    "correct": "Une hypotension orthostatique, Une hypertonie, Des anomalies oculomotrices",
    "incorrect": [
      "Des signes de localisation",
      "Une abolition des ROT aux 4 membres",
      "Une hypertonie",
      "Des anomalies oculomotrices"
    ]
  },
  {
    "id": 80,
    "question": "80) Face à un malade choqué, quel(s) raisonnement(s) vous parait(ssent) juste(s) ? (CS)?",
    "correct": "Une pâleur et des douleurs abdominales peuvent orienter vers une hémorragie non extériorisée",
    "incorrect": [
      "Un ECG normal élimine un choc cardiogénique secondaire à un infarctus du myocarde (IDM)",
      "Une RP normale élimine un cœur pulmonaire aigu (CPA) secondaire à une embolie pulmonaire (EP)",
      "Une apyrexie élimine un choc septique secondaire à une bactériémie",
      "Des troubles de conscience et un coma orientent vers une méningite"
    ]
  },
  {
    "id": 81,
    "question": "81) Face à une insuffisance rénale aiguë et un état de choc, quel argument n'est pas en faveur d'une insuffisance surrénalienne aiguë? (CS)?",
    "correct": "Une hypernatrémie associée à une hypokaliémie",
    "incorrect": [
      "Des vomissements et diarrhées",
      "Des douleurs abdominales avec un examen abdominal normal",
      "Un traitement par corticoïdes au long court sevré brutalement",
      "Une hypoglycémie"
    ]
  },
  {
    "id": 82,
    "question": "82) Parmi les propositions suivantes concernant la Noradrénaline dans le choc septique, lesquelles sont justes ?",
    "correct": "On peut commencer à la posologie de 0.01g/kg/min IVSE, Elle doit s'associer à l'expansion volémique, Elle doit s'associer à l'antibiothérapie précoce",
    "incorrect": [
      "Elle est à débuter en urgence dès le début de la PEC",
      "Elle a un mécanisme de vasoconstriction 1 prédominant",
      "Elle doit s'associer à l'expansion volémique",
      "Elle doit s'associer à l'antibiothérapie précoce"
    ]
  },
  {
    "id": 83,
    "question": "83) H(CM) Quels sont les points suivient de l'echec antibiothérapie:?",
    "correct": "persistance des signes >48h extension localisé, apparition de métastase septique",
    "incorrect": [
      "nouvelle infection",
      "extension localisé",
      "réapparition au cours de la convalescente",
      "apparition de métastase septique"
    ]
  },
  {
    "id": 84,
    "question": "84) (CM) le choix de l'antibiothérapie tenir compte selon :?",
    "correct": "le site de l'infection, le terrain",
    "incorrect": [
      "le terrain",
      "le diagnostic bactériologique sans signe Clinique,",
      "le patient a présenté une fièvre aigue seule.",
      "la qualité de confort."
    ]
  },
  {
    "id": 85,
    "question": "85) (CM) Quel sont les 3 signes cliniques plus fréquentés Vue chez les patients présentent de Syndrome Neuro-méningé:?",
    "correct": "Fièvre, Céphalée, Nausée et Vomissement",
    "incorrect": [
      "Céphalée",
      "Nausée et Vomissement",
      "Trouble de la conscience",
      "Raideur de la nuque."
    ]
  },
  {
    "id": 86,
    "question": "86) (CS) Une jeunne fille ayant de VIH> 5ans avec CD4: 45/mm3, et encours de traitement par des TB et ARV (anti-rétroviral débuté 2 semaines après les Anti- TB) avec une bonne réponde aux traitements Mais au J35, elle se présent: Fièvre, asthénie et touxQuel l'examen nécessaire pour diagnostiquer PARADOXAL syndrome?",
    "correct": "Autre examens pour chercher des infections",
    "incorrect": [
      "Hémoculture",
      "Examen de crachat contrôle",
      "Tx CD4 et charge viral",
      "Radio pulmonaire"
    ]
  },
  {
    "id": 87,
    "question": "87) (CS) A 19-year-old man has donated blood for the first timeDespite having no risk factors for human immunodeficiency virus (HIV) infection, his blood tests positive for HIV by enzyme immunoassay (EIA)Which of the following statements is correct?",
    "correct": "EIA is an excellent screening test",
    "incorrect": [
      "EIA is currently the most specific test for HIV",
      "He might have a false-positive secondary to an unsuspected collagen vascular disease",
      "He has a 75% chance of truly being infected with HIV",
      "A Western blot test would be more Sensitive"
    ]
  },
  {
    "id": 88,
    "question": "88) (CS) A 43-year-old man developed a cough shortly after returning from a 1-month hiking trip in ThailandWhile there, he was hiking in the ForestDuring his trip, he had developed a \"flu-like\" illness consisting of fever, cough, and muscle pains, which resolved spontaneously A CXR shows a thin-walled cavity in the right upper lobe, and the sputum reveals fungal elements Which of the following is the most likely causative organism?",
    "correct": "coccidioidomycosis",
    "incorrect": [
      "ringworm",
      "Cryptococcus neoformans",
      "Candida albicans",
      "mycobacteria"
    ]
  },
  {
    "id": 89,
    "question": "89) (CS)A24-year-old woman complains of pain in the upper chest every time she eats or drinks anythingShe is HIV positive, but currently not on any antiretroviral therapyHer last CD4 count was 250/mm3Select the most likely pathogen causing infection.?",
    "correct": "Candida",
    "incorrect": [
      "Staphylococcus aureus",
      "Pcarinii",
      "Streptococcus pneumoniae",
      "Gram-negative enteric bacilli"
    ]
  },
  {
    "id": 90,
    "question": "90) (CS).A 44-year-old renal transplant patient develops severe cough and shortness of breath on exertionOn examination, he appears dyspneic, respirations 24/min, pulse 110/min, and oxygen saturation 88% His lungs are clear on auscultation and heart sounds are normalCXR shows bilateral diffuse peri-hilar infiltrates Bronchoscopy and bronchial brushings show clusters of cysts that stain with methenamine silver (silver staining) Which of the following is the most appropriate next step in management?",
    "correct": "trimethoprim-sulfamethoxazole",
    "incorrect": [
      "amphotericin B",
      "cephalosporins",
      "aminoglycosides",
      "penicillins"
    ]
  },
  {
    "id": 91,
    "question": "91) (CS).A 19-year-old woman was traveling in a rural KandalShe returned 3 weeks ago and, over the past few days, has gradually developed lower abdominal pain and diarrheaNow the symptoms are much worse with 10 stools a day consisting mostly of mucus and bloodShe is febrile, the abdomen is tender in left lower quadrant, and the remaining examination is normalHer stool is mostly comprised of blood and mucus Which of the following is the most likely causative organism?",
    "correct": "histolytica infection",
    "incorrect": [
      "Escherichia coli infection",
      "Salmonella infection",
      "Shigella infection",
      "Vibrio parahaemolyticus infection"
    ]
  },
  {
    "id": 92,
    "question": "92) (CS) A 43 years-old businesswoman is developing a new enterprise in Phnom PenhOn her most recent trip to Siem reap, she developed diffuse watery diarrhea with severe cramps 1 week after arriving The illness resolved after about 2 days with no further complications Which of the following is the most likely causative organism?",
    "correct": "Ecoli",
    "incorrect": [
      "Campylobacter",
      "Salmonella",
      "Shigella",
      "rotavirus"
    ]
  },
  {
    "id": 93,
    "question": "93) (CS) A 22-year-old university student is back travel from Kampong somTen days after arriving, she develops symptoms of anorexia, malaise, and abdominal cramps followed by a sudden onset of watery diarrhea There are no symptoms of fever or chills, and the stools are nonbloody.The most likely pathogen causing infection.?",
    "correct": "coli",
    "incorrect": [
      "Campylobacter",
      "Salmonella",
      "Shigella",
      "rotavirus"
    ]
  },
  {
    "id": 94,
    "question": "94) (CS).A31-year-old woman presents with symptoms of vulvar itching and burning made worse by urinatingShe has no fever or frequency, but has noticed a recent whitish vaginal dischargeClinical examination reveals vulvar erythema, edema, and fissuresOn speculum examination, there is a white discharge with small white plaques loosely adherent to the vaginal wallWhich of the following treatments is appropriate for her asymptomatic male sexual partner?",
    "correct": "no investigation or treatment",
    "incorrect": [
      "azole cream to the penis",
      "oral fluconazole",
      "standard urethritis investigation",
      "azithromycin plus cefixime"
    ]
  },
  {
    "id": 95,
    "question": "95) (CS)A 24-year-old man is traveling in Southeast AsiaHe is eating at local restaurants and from street vendorsHe now develops high fevers, anorexia, and frequent passage of small-volume stools containing blood, pus, and mucus This is associated with severe abdominal cramps and painful straining when having bowel movementsThe most likely pathogen causing infection.?",
    "correct": "Shigella",
    "incorrect": [
      "Campylobacter",
      "Ecoli",
      "Salmonella",
      "rotavirus"
    ]
  },
  {
    "id": 96,
    "question": "96) (CS) A27-year-old woman is on holiday on the Beach of KAMPOTShe is at a seafood restaurant and has fresh shellfish for dinner.Twenty-four hours later, she and 12 friends in the same group develops symptoms of nausea, vomiting, abdominal cramps, and watery diarrheathe most likely pathogen causing infection.?",
    "correct": "Vibrio parahaemolyticus",
    "incorrect": [
      "Vibrio cholera",
      "enterotoxigenic Ecoli",
      "Salmonella",
      "Shigella"
    ]
  },
  {
    "id": 97,
    "question": "97) (CS)-year-old man presents with diarrheaHe returned 3 weeks ago from a trip to rural MundulkirieOver the past few days, he has gradually developed lower abdominal pain and diarrheaNow the symptoms are much worse with eight stools a day consisting mostly of mucus and bloodHe is afebrile, the abdomen is tender in left lower quadrant, and the remaining examination is normalHis stool is mostly comprised of blood and mucus Which of the following is the most appropriate initial diagnostic test?",
    "correct": "examination of a wet stool specimen",
    "incorrect": [
      "stool culture",
      "stool toxin assay",
      "examination of a dried stool specimen",
      "immunofluorescence of stool specimen"
    ]
  },
  {
    "id": 98,
    "question": "98) (CS)A34-year-old man presents with diarrhea 3 weeks after returning from a trip to kg SOMOver the past few weaks, he has gradually developed severe head ache, and lower abdominal pain and diarrheaNow the symptoms are much worse with malaise, and a severe head ache, confusion. He is afebrile, the abdomen is tender in left lower quadrant, and his stools tests show tinea solium. Which offollowing the initial?",
    "correct": "Cerebral scanner with radio contrass",
    "incorrect": [
      "Cerebral MRI",
      "Lombar puncture",
      "Serology test of Tsolium antibody",
      "Abdominal ultrasound"
    ]
  },
  {
    "id": 99,
    "question": "99) (CS)A22-year-old woman HIV+ complains of vulvar itching, burning, and pain when voiding urineShe has no other symptoms of fever, vaginal discharge, or urinary frequency Physical examination reveals some vulvar ulceration but no vaginal discharge The ulcers are small 2-3-mm lesions with an erythematous base Which of the following is the most likely diagnosis?",
    "correct": "HSV infection",
    "incorrect": [
      "Trichomonas vaginalis infection",
      "Ngonorrhoeae infection",
      "Ctrachomatis infection",
      "Mgenitalium infection"
    ]
  },
  {
    "id": 100,
    "question": "100) (CM) A 30-year-old HIV+ begins an anti TB regimen for treatment of pulmonary tuberculosis that includes isoniazid One month after initiation of therapy, the man visits his primary care physician with complaints of fatigue, anorexia, and nauseaLaboratory tests show:WBC count: 8000/mm3Hemoglobin: 15.2 g/dLHematocrit: 49.7% Aspartate aminotransferase: 240 U/LAlanine aminotransferase: 285 U/L Alkaline phosphatase: 405 U/L Which of the following places this patient at increased risk for developing this complication of isoniazid therapy?",
    "correct": "Active injection drug use, Hepatitis B or C, Drink alcohol",
    "incorrect": [
      "Hepatitis B or C",
      "First-time treatment with isoniazid",
      "Drink alcoohol",
      "HIV"
    ]
  },
  {
    "id": 101,
    "question": "101) (CM).A 25-year-old HIV+ patient known more than 10 years without Anti Retro Viral treatmentOn day he develops severe head ache and right hemiplesiaOn examination, he appears malaise, head ache and right hemiplesia, BP: 14/8 mm/Hg pulse 80/min, and his CD4 count 57 cells/mm3 Which of the following is the most appropriate next step in management?",
    "correct": "test serology of anti body of toxoplasmosis, Cerebral scan, cotrimoxazole",
    "incorrect": [
      "amphotericin B",
      "Cerebral scan",
      "Lumbar puncture",
      "cotrimoxazole"
    ]
  },
  {
    "id": 102,
    "question": "102) Le jeune homme B, 15 ans, sans antécédent particulier, vient à la consultation de néphrologie pour syndrome œdémateux. Il apporte avec lui des examens suivants: urée =0.40g/L créatinine =85μmol/L albuminémie =18g/L. Vous pensez à un syndrome néphrotique idiopathique. Quel est l'examen complémentaire pour confirmer le diagnostic ?",
    "correct": "Protéinurie des 24 heures",
    "incorrect": [
      "Uroculture (ECBU)",
      "Bandelette urinaire",
      "Electrophorèse des protéines urinaires",
      "Electrophorèse des protéines plasmatiques"
    ]
  },
  {
    "id": 103,
    "question": "103) Monsieur M, âgé de 50 ans est venu voir un médecin de ville pour un bilan de santé. Le médecin a trouvé une protéinurie des 24 heures à quantité néphrotique mais cette protéinurie est négative en bandelette urinaire. Le patient est donc adressé à la consultation de néphrologie. Devant ce contexte, quel est le diagnostic le plus probable ?",
    "correct": "Myélome multiple à chaînes légères",
    "incorrect": [
      "Néphropathie lupique",
      "Nécrose tubulaire aiguë",
      "Néphropathie diabétique",
      "Syndrome néphrotique idiopathique"
    ]
  },
  {
    "id": 104,
    "question": "104) Mademoiselle S, de 20 ans, sans antécédent particulier sauf diabétique chez les parents, se présente à la consultation pour syndrome œdémateux. Elle apporte quelques résultats biologiques réalisés en ville qui montrent: GB=6 giga/L, Hb=125g/L plaquettes = 115giga/L, urée = 0.45g/L, créatinine =90μmol/L, albuminémie =22 g/L, protéinurie =5 g/24h, pas d'hématurie. Quel est le diagnostic le plus probable ?",
    "correct": "Néphropathie lupique",
    "incorrect": [
      "Glomerulonephrite aiguë",
      "Néphropathie diabétique",
      "Syndrome néphrotique idiopathique",
      "Maladie de Berger (néphropathie à IgA)"
    ]
  },
  {
    "id": 105,
    "question": "105) Vous voyez Monsieur D, 25 ans, sans antécédent particulier, en consultation externe pour œdème des paupières et des membres inférieurs. Il apporte des résultats biologiques qui montrent: Na=140 mmo/l; K=4,2 mmol/l; Créat =90 μmol/l; Ca=1,9 mmol/L (76 mg/L). Pour compléter ce bilan biologique, quel dosage vous semble le plus approprié en 1° intention?",
    "correct": "Dosage de l'albuminémie",
    "incorrect": [
      "Dosage de la PTH",
      "Dosage de la TSH",
      "Dosage de la vitamine (D)",
      "Dosage de la phosphorémie"
    ]
  },
  {
    "id": 106,
    "question": "106) Monsieur N de 56 ans, hypertendu sous diurétique thiazidique, se présente à la consultation pour un œdème des membres inférieurs. Il apporte un résultat biologique qui montre: - Na=140 mmo/I; K=4 mmol/l; Créat=100 μmol/l - Ca=80 mg/L; albuminémie = 25 g/L Quel est le diagnostic le plus probable ?",
    "correct": "Fausse hypocalcémie",
    "incorrect": [
      "Hypercalcémie",
      "Vraie hypocalcémie",
      "Vraie normocalcémie",
      "Fausse normocalcémie"
    ]
  },
  {
    "id": 107,
    "question": "107) Vous voyez en consultation un homme de 64 ans suivi pour une Insuffisance rénale chronique d'origine diabétique. Le dernier bilan biologique a montré: - Na=140 mmo/l; K=5 mmol/l; Créat=500 μmol/l - Ca=2 mmol/L (80 mg/L); albuminémie =40 g/L. Parmi les traitements ci-dessous, lequel est le plus approprié dans ce contexte en 1° intention ?",
    "correct": "Alfacalcidol",
    "incorrect": [
      "Ergocalciférol",
      "Cholécalciférol",
      "Calcium et vitamine (D)",
      "Carbonate de calcium"
    ]
  },
  {
    "id": 108,
    "question": "108) Vous avez reçu un patient avec un tableau d'insuffisance rénale chronique terminale, mais la calcémie est à 112 mg/L. Parmi les étiologies suivantes, laquelle est la plus probable?",
    "correct": "Myélome multiple",
    "incorrect": [
      "Néphroangiosclérose",
      "Néphropathie lupique",
      "Syndrome néphrotique",
      "Néphropathie diabétique"
    ]
  },
  {
    "id": 109,
    "question": "109) Monsieur D, 65 ans, est adressé aux urgences pour état somnolent. Les examens sanguins montrent: Hb=95g/L, Na+=130mmol/L, K+=7.6mmol/L, Cl=110mmol/L, urée =1.45g/L, créatinine =1425μmol/L, Bicarbonates =18 mmol/L, GB=9.2giga/L, plaquettes = 280giga/L CRP=45mg/L. Pour les urgences suivantes, laquelle nécessite le traitement immédiat ?",
    "correct": "Hyperkaliémie",
    "incorrect": [
      "Anémie",
      "Hyponatrémie",
      "Insuffisance rénale",
      "Acidose métabolique"
    ]
  },
  {
    "id": 110,
    "question": "110) Monsieur K, 65 ans, diabétique, vient vous voir à la consultation pour œdème des membres inférieurs. Les résultats sanguins du même jour montrent : urée =0.95g/L et créatinine =260μmol/L. Il y a 6 mois, la créatininémie était à 250μmol/L. Vous décidez de proposer un diurétique en plus des antihypertenseurs. Quel médicament prescrivez-vous ?",
    "correct": "Furosemide",
    "incorrect": [
      "Bumétamide",
      "Acétazolamide",
      "Spironolactone",
      "Hydrochlorothiazide"
    ]
  },
  {
    "id": 111,
    "question": "111) Une jeune femme de 30 ans vous est adressée par un médecin de ville pour nausées et vomissements répétés. On note dans ces antécédents des épisodes d'œdème généralisé il y a 10 ans. Les résultats biologiques montrent : urée =2,56 g/L, créatinine =1580 μmol/L et une atrophie des 2 reins avec dédifférenciation cortico-médullaire à l'échographie. Quelles sont les causes les plus probables de cette insuffisance rénale chronique ?",
    "correct": "Glomerulonephrite rapidement progressive",
    "incorrect": [
      "Maladie de Berger",
      "Néphropathie lupique",
      "Syndrome d'Alport",
      "Néphropathie diabétique"
    ]
  },
  {
    "id": 112,
    "question": "112) Le jeune homme B, 15 ans, sans antécédent particulier, vient à la consultation de néphrologie pour syndrome œdémateux. Il apporte avec lui des examens suivants: urée =0.40g/L, créatinine =85μmol/L, albuminémie =18g/L. Vous pensez à un syndrome néphrotique idiopathique. Quel est l'examen complémentaire pour confirmer le diagnostic ?",
    "correct": "Protéinurie des 24 heures",
    "incorrect": [
      "Uroculture (ECBU)",
      "Bandelette urinaire",
      "Electrophorèse des protéines urinaires",
      "Electrophorèse des protéines plasmatiques"
    ]
  },
  {
    "id": 113,
    "question": "113) Monsieur M, âgé de 50 ans est venu voir un médecin de ville pour un bilan de santé. Le médecin a trouvé une protéinurie des 24 heures à quantité néphrotique mais cette protéinurie est négative en bandelette urinaire. Le patient est donc adressé à la consultation de néphrologie. Devant ce contexte, quel est le diagnostic le plus probable ?",
    "correct": "Myélome multiple à chaînes légères",
    "incorrect": [
      "Néphropathie lupique",
      "Nécrose tubulaire aiguë",
      "Néphropathie diabétique",
      "Syndrome néphrotique idiopathique"
    ]
  },
  {
    "id": 114,
    "question": "114) Mademoiselle S, de 20 ans, sans antécédent particulier sauf diabétique chez les parents, se présente à la consultation pour syndrome œdémateux. Elle apporte quelques résultats biologiques réalisés en ville qui montrent: GB=6 giga/L Hb=125g/L, plaquettes = 115giga/L, urée =0.45g/L, créatinine =90μmol/L, albuminémie =22 g/L, protéinurie =5 g/24h. pas d'hématurie. Quel est le diagnostic le plus probable ?",
    "correct": "Néphropathie lupique",
    "incorrect": [
      "Glomerulonephrite aiguë",
      "Néphropathie diabétique",
      "Syndrome néphrotique idiopathique",
      "Maladie de Berger (néphropathie à IgA)"
    ]
  },
  {
    "id": 115,
    "question": "115) Vous voyez Monsieur .D, 25 ans, sans antécédent particulier, en consultation externe pour œdème des paupières et des membres inférieurs. Il apporte des résultats biologiques qui montrent :Na=140 mmo/l; K=4,2 mmol/l; Créat =90 μmol/l; Ca=1,9 mmol/L (76 mg/L). Pour compléte ce bilan biologique, quel dosage vous semble le plus approprié en 1° intention?",
    "correct": "Dosage de l'albuminémie",
    "incorrect": [
      "Dosage de la PTH",
      "Dosage de la TSH",
      "Dosage de la vitamine.D",
      "Dosage de la phosphorémie"
    ]
  },
  {
    "id": 116,
    "question": "116) Monsieur N de 56 ans, hypertendu sous diurétique thiazidique, se présente à la consultation pour un œdème des membres inférieurs. Il apporte un résultat biologique qui montre: - Na=140 mmo/I; K=4 mmol/l; Créat=100 μmol/l - Ca=80 mg/L; albuminémie = 25 g/L Quel est le diagnostic le plus probable ?",
    "correct": "Fausse hypocalcémie",
    "incorrect": [
      "Hypercalcémie",
      "Vraie hypocalcémie",
      "Vraie normocalcémie",
      "Fausse normocalcémie"
    ]
  },
  {
    "id": 117,
    "question": "117) Vous voyez en consultation un homme de 64 ans suivi pour une Insuffisance rénale chronique d'origine diabétique. Le dernier bilan biologique a montré: - Na=140 mmo/l; K=5 mmol/l; Créat=500 μmol/l - Ca=2 mmol/L (80 mg/L); albuminémie =40 g/L. Parmi les traitements ci-dessous, lequel est le plus approprié dans ce contexte en 1° intention ?",
    "correct": "Alfacalcidol",
    "incorrect": [
      "Ergocalciférol",
      "Cholécalciférol",
      "Calcium et vitamine.D",
      "Carbonate de calcium"
    ]
  },
  {
    "id": 118,
    "question": "118) Vous avez reçu un patient avec un tableau d'insuffisance rénale chronique terminale, mais la calcémie est à 112 mg/L. Parmi les étiologies suivantes, laquelle est la plus probable?",
    "correct": "Myélome multiple",
    "incorrect": [
      "Néphroangiosclérose",
      "Néphropathie lupique",
      "Syndrome néphrotique",
      "Néphropathie diabétique"
    ]
  },
  {
    "id": 119,
    "question": "119) Monsieur D, 65 ans, est adressé aux urgences pour état somnolent. Les examens sanguins montrent: Hb=95g/L, Na+=130mmol/L, K+=7.6mmol/L, Cl=110mmol/L, urée =1.45g/L, créatinine =1425μmol/L, Bicarbonates =18 mmol/L, GB=9.2giga/L, plaquettes = 280giga/L CRP=45mg/L. Pour les urgences suivantes, laquelle nécessite le traitement immédiat ?",
    "correct": "Hyperkaliémie",
    "incorrect": [
      "Anémie",
      "Hyponatrémie",
      "Insuffisance rénale",
      "Acidose métabolique"
    ]
  },
  {
    "id": 120,
    "question": "120) Monsieur K, 65 ans, diabétique, vient vous voir à la consultation pour œdème des membres inférieurs. Les résultats sanguins du même jour montrent : urée =0.95g/L et créatinine =260μmol/L. Il y a 6 mois, la créatininémie était à 250μmol/L. Vous décidez de proposer un diurétique en plus des antihypertenseurs. Quel médicament prescrivez-vous ?",
    "correct": "Furosemide",
    "incorrect": [
      "Bumétamide",
      "Acétazolamide",
      "Spironolactone",
      "Hydrochlorothiazide"
    ]
  },
  {
    "id": 121,
    "question": "121) Une jeune femme de 30 ans vous est adressée par un médecin de ville pour nausées et vomissements répétés. On note dans ces antécédents des épisodes d'œdème généralisé il y a 10 ans. Les résultats biologiques montrent : urée =2,56 g/L, créatinine =1580 μmol/L et une atrophie des 2 reins avec dédifférenciation cortico-médullaire à l'échographie. Quelles sont les causes les plus probables de cette insuffisance rénale chronique ?",
    "correct": "Glomerulonephrite rapidement progressive",
    "incorrect": [
      "Maladie de Berger",
      "Néphropathie lupique",
      "Syndrome d'Alport",
      "Néphropathie diabétique"
    ]
  },
  {
    "id": 122,
    "question": "122) Quel est le paramètre qui ne correspond pas au tableau biologique d'une insuffisance rénale fonctionnelle ?",
    "correct": "Diminution de la concentration uréique urinaire",
    "incorrect": [
      "Augmentation de l'urée sanguine",
      "Augmentation de la créatininémie",
      "Diminution de la natriurèse",
      "Hématocrite augmenté"
    ]
  },
  {
    "id": 123,
    "question": "123) Une femme de 35 ans sans ATCD médical, a eu une septicémie post-abortum, compliqué d'une insuffisance rénale auguë anurique justifiant le recours à des hémodialyse répétées. 6 semaines plus tard, la diurèse n'a toujours pas repris. Parmis les causes suivantes, quelle est celle qui vous parait expliquer le plus vraisemblablement la persistance de l'insuffisance rénale ?",
    "correct": "Nécrose corticale bilatérale",
    "incorrect": [
      "Néphrocalcinose",
      "Thrombose des veines rénales",
      "Obstacle sur les voies urinaires",
      "Aucune des propositions n'est correcte"
    ]
  }
  // សូមបន្តដាក់សំណួរទី 124 នៅខាងក្រោមនេះក្នុងដំណាក់កាលទី ៣...
 
,
  {
    "id": 55,
    "question": "55) Quelle est la condition qui permet de porter avec certitude le diagnostic de maladie d'Addison?",
    "correct": "Le taux de 17 OH urinaires est inférieur à 2 mg/24h et ne s'élève pas après stimulation par le synacthène",
    "incorrect": [
      "La cortisolémie est inférieure à 5 microgrammes pour 100 ml",
      "L'hypotension, l'hyponatrémie et l'hyperkaliémie sont présentes",
      "Le taux des 17 OH urinaires est inférieur à 2 mg/24h et ne s'élève pas",
      "Le taux d'ACTH plasmatique est normal"
    ]
  },
  {
    "id": 56,
    "question": "56) Une malade de 42 ans est traitée depuis 5 ans pour une authentique insuffisance surrénale chronique. Elle reste fatiguée et hypertendue. Une erreur importante dans la prescription de son traitement précisé ci-dessous est probablement responsable de ce mauvais résultat:?",
    "correct": "Flurocortisone 50 mg: un comprimé le matin",
    "incorrect": [
      "Hydrocortisone 10 mg: un comprimé le matin, à midi et le soir",
      "Vitamine (C) 50 mg: un comprimé le matin et à midi",
      "Traitement à maintenir en permanence, doses à tripler en cas d'épisode infectieux intercurrent",
      "Maintien d'une alimentation très peu salée en raison de la corticothérapie"
    ]
  },
  {
    "id": 57,
    "question": "57) Vous explorez une maladie d'Addison d'origine tuberculeuse. Parmi les propositions suivantes, concernant l'exploration hypophyso-surrénale, quelle est celle ou quelles sont celles qui est (sont) exacte(s) ?",
    "correct": "Il existe des calcifications au niveau des cortico-surrénales",
    "incorrect": [
      "Le taux d'ACTH plasmatique est bas",
      "Le test de stimulation par le synacthène est positif",
      "L'activité rénine plasmatique (ARP) est base",
      "Il existe une hypokaliémie en période de décompensation"
    ]
  },
  {
    "id": 58,
    "question": "58) Mme B, 63 ans, est amenée aux urgences par son mari pour confusion. Dans ses antécédents, on note une hypothyroïdie substituée, un diabète insulino-requérant équilibré. Son mari vous précise que depuis 3 semaines, elle est beaucoup plus fatiguée, et elle a perdu du poids. Ce qui les amène ce jour, c'est que Mme B ne sait plus ni où elle est, ni la date du jour. A cela s'ajoutent des vomissements et des douleurs abdominales diffuses. A l'examen clinique: PA=95/53 mmHg, FC=97/mn T0=38°2. Elle tient des propos confus. Vous êtes frappé par la couleur foncée de sa peau. Elle présente de francs signes de déshydratation intra et extra cellulaire. L'examen abdominal révèle une sensibilité diffuse, mais pas de défense ni de contracture. L'examen cutané retrouve un vitiligo. Le reste de l'examen est sans particularité. Quelle est votre hypothèse diagnostique :?",
    "correct": "Insuffisance surrénalienne aiguë périphérique",
    "incorrect": [
      "Insuffisance surrénalienne aiguë centrale",
      "Péritonite",
      "Sepsis sévère",
      "Lupus érythémateux disséminé en poussée"
    ]
  },
  {
    "id": 59,
    "question": "59) Mme B, 63 ans, est amenée aux urgences par son mari pour confusion. Dans ses antécédents, on note une hypothyroïdie substituée, un diabète insulino-requérant équilibré. Son mari vous précise que depuis 3 semaines, elle est beaucoup plus fatiguée, et elle a perdu du poids. Ce qui les amène ce jour, c'est que Mme B ne sait plus ni où elle est, ni la date du jour. A cela s'ajoutent des vomissements et des douleurs abdominales diffuses. A l'examen clinique: PA=95/53 mmHg, FC=97/mn, To=38°2. Elle tient des propos confus. Vous êtes frappé par la couleur foncée de sa peau. Elle présente de francs signes de déshydratation intra et extra cellulaire. L'examen abdominal révèle une sensibilité diffuse, mais pas de défense ni de contracture. L'examen cutané retrouve un vitiligo. Le reste de l'examen est sans particularité. Que signifie la mélanodermie?",
    "correct": "Excès d'ACTH",
    "incorrect": [
      "Excès de TRH",
      "Excès de TSH",
      "Déshydratation extracellulaire",
      "Exposition solaire prolongée"
    ]
  },
  {
    "id": 60,
    "question": "60) Mme B, 63 ans, est amenée aux urgences par son mari pour confusion. Dans ses antécédents, on note une hypothyroïdie substituée, un diabète insulino-requérant équilibré. Son mari vous précise que depuis 3 semaines, elle est beaucoup plus fatiguée, et elle a perdu du poids. Ce qui les amène ce jour, c'est que Mme B ne sait plus ni où elle est, ni la date du jour. A cela s'ajoutent des vomissements et des douleurs abdominales diffuses. A l'examen clinique: PA=95/53 mmHg, FC=97/mn, To=38°2. Elle tient des propos confus. Vous êtes frappé par la couleur foncée de sa peau. Elle présente de francs signes de déshydratation intra et extra cellulaire. L'examen abdominal révèle une sensibilité diffuse, mais pas de défense ni de contracture. L'examen cutané retrouve un vitiligo. Le reste de l'examen est sans particularité. Quels trouble ionique vous attendez-vous à retrouver ?",
    "correct": "Hyponatrémie",
    "incorrect": [
      "Hypokaliémie",
      "Hypermagnésémie",
      "Hypernatrémie",
      "Riens"
    ]
  },
  {
    "id": 61,
    "question": "61) Mme B, 63 ans, est amenée aux urgences par son mari pour confusion. Dans ses antécédents, on note une hypothyroïdie substituée, un diabète insulino-requérant équilibré. Son mari vous précise que depuis 3 semaines, elle est beaucoup plus fatiguée, et elle a perdu du poids. Ce qui les amène ce jour, c'est que Mme B ne sait plus ni où elle est, ni la date du jour. A cela s'ajoutent des vomissements et des douleurs abdominales diffuses. A l'examen clinique: PA=95/53 mmHg, FC=97/mn. T0=38°2. Elle tient des propos confus. Vous êtes frappé par la couleur foncée de sa peau. Elle présente de francs signes de déshydratation intra et extra cellulaire. L'examen abdominal révèle une sensibilité diffuse, mais pas de défense ni de contracture. L'examen cutané retrouve un vitiligo. Le reste de l'examen est sans particularité. Quel sera votre bilan étiologique en urgence :?",
    "correct": "Dosage cortisol et ACTH",
    "incorrect": [
      "Test au synacthène",
      "Dosage cortisol et TSH",
      "Dosage aldostérone",
      "Dosage rénine"
    ]
  },
  {
    "id": 62,
    "question": "62) Mme B, 63 ans, est amenée aux urgences par son mari pour confusion. Dans ses antécédents, on note une hypothyroïdie substituée, un diabète insulino-requérant équilibré. Son mari vous précise que depuis 3 semaines, elle est beaucoup plus fatiguée, et elle a perdu du poids. Ce qui les amène ce jour, c'est que Mme B ne sait plus ni où elle est, ni la date du jour. A cela s'ajoutent des vomissements et des douleurs abdominales diffuses. A l'examen clinique: PA=95/53 mmHg, FC=97/mn To=38°2. Elle tient des propos confus. Vous êtes frappé par la couleur foncée de sa peau. Elle présente de francs signes de déshydratation intra et extra cellulaire. L'examen abdominal révèle une sensibilité diffuse, mais pas de défense ni de contracture. L'examen cutané retrouve un vitiligo. Le reste de l'examen est sans particularité. Quelle est la principale étiologie ?",
    "correct": "Tuberculose surrénalienne et atteinte auto-immune",
    "incorrect": [
      "Hémorragie surrénalienne",
      "Thrombose surrénalienne",
      "Bloc 21 alpha hydroxylase",
      "Cancer surrénalienne"
    ]
  },
  {
    "id": 63,
    "question": "63) Mme B, 63 ans, est amenée aux urgences par son mari pour confusion. Dans ses antécédents, on note une hypothyroïdie substituée, un diabète insulino-requérant équilibré. Son mari vous précise que depuis 3 semaines, elle est beaucoup plus fatiguée, et elle a perdu du poids. Ce qui les amène ce jour, c'est que Mme B ne sait plus ni où elle est, ni la date du jour. A cela s'ajoutent des vomissements et des douleurs abdominales diffuses. A l'examen clinique: PA=95/53 mmHg, FC=97/mn, T0=38°2. Elle tient des propos confus. Vous êtes frappé par la couleur foncée de sa peau. Elle présente de francs signes de déshydratation intra et extra cellulaire. L'examen abdominal révèle une sensibilité diffuse, mais pas de défense ni de contracture. L'examen cutané retrouve un vitiligo. Le reste de l'examen est sans particularité. Quel va être votre traitement en urgence ?",
    "correct": "Remplissage vasculaire et glucocorticoïde IVSE",
    "incorrect": [
      "Apport de K+",
      "Insuline glucose",
      "Minéralocorticoïde IVSE",
      "Glucocorticoïde PO"
    ]
  },
  {
    "id": 64,
    "question": "64) Quel est le diagnostic d'un patient avec état dyspnéique fébrile après 48h d'hospitalisation? (QRU) (SBA)?",
    "correct": "Pneumonie nosocomiale",
    "incorrect": [
      "Pneumonie Inhalation",
      "Pneumonie communautaire",
      "Bronchite aigue",
      "Pneumocystose"
    ]
  },
  {
    "id": 65,
    "question": "65) Devant un tableau de Pneumonie au cours d'hospitalisation, quel examen clinique faites-vous? (QRU) (SBA)?",
    "correct": "Intérogatoire pour savoir s'il y a des troubles de deglutition",
    "incorrect": [
      "Auscultation cardiaque",
      "Examen neurologique",
      "Regardez sur son état veineux",
      "Regardez son Sonde Urinaire"
    ]
  },
  {
    "id": 66,
    "question": "66) Examen clinique montrait une toux avec des crachats verdâtres avec des crépitants basale droite, quel examen paraclinique demandez-vous pour confirmer le diagnostic ? (QRU) (SBA)?",
    "correct": "Radiographie pulmonaire",
    "incorrect": [
      "CRP + NSF + VS",
      "Tubage gastrique",
      "Bronchoscopie",
      "Échographie abdomino-pelvienne"
    ]
  },
  {
    "id": 67,
    "question": "67) La Radio pulmonaire montrait une opacité floue basale droite. Le diagnostic est confirmé pour une Pneumonie nosocomiale, quel est le germe le plus souvent peut responsable dans cette pathologie? (QRU) (SBA)?",
    "correct": "Pseudomonase spp",
    "incorrect": [
      "Streptococcus susi",
      "Streptococcus pneumoniae à SDP",
      "Staphylococcus Méti-Résistant",
      "Staphylococcus Blanc"
    ]
  },
  {
    "id": 68,
    "question": "68) Quel est le traitement proposez-vous pour une Pneumonie nosocomiale (germe indéterminé)? (QRU) (SBA)?",
    "correct": "Ceftazidime +/- Vancomycine",
    "incorrect": [
      "Ceftazidime",
      "Ceftriaxone + Moxifloxacine",
      "Amoxicilline + Acide clavulanique",
      "Cabarpenem"
    ]
  },
  {
    "id": 69,
    "question": "69) Définition d'une infection nosocomiale: (QRU) (SBA)?",
    "correct": "Après 48h d'hospitalisation",
    "incorrect": [
      "Avant d'être hospitalisé",
      "Au cours d'une hospitalisation",
      "Après une semaine d'hospitalisation",
      "Après avoir réalisé des gestes invasifs (intubé ventilé, FOGD, Sonde urinaire...)"
    ]
  },
  {
    "id": 70,
    "question": "70) Quelle antibiotiques anti-staphylococcique à choisir devant une infection due au Staph Méti-R: (QRU) (SBA)?",
    "correct": "VANCOMYCINE",
    "incorrect": [
      "OXACILLINE",
      "CEFTRIAXONE",
      "CEFTAZIDIME",
      "AMOXICILLINE"
    ]
  },
  {
    "id": 71,
    "question": "71) Quelle antibiotique peut-on donner pour une infection dû au group de Pseudomonas: (QRU) (SBA)?",
    "correct": "CEFTAZIDIME",
    "incorrect": [
      "BACTRIM",
      "OFLOXACINE",
      "CEFTRIAXONE",
      "ACIDE FUSIDIQUE"
    ]
  },
  {
    "id": 72,
    "question": "72) Quelles sont les infections nosocomiales le plus rencontrée au Cambodge: (QRU) (SBA)?",
    "correct": "Infection respiratoire",
    "incorrect": [
      "Infection digestive",
      "Infection urinaire",
      "Infection sur cathéter",
      "Infection de la plaie post opéré"
    ]
  },
  {
    "id": 73,
    "question": "73) Quel est le cause de l'hyper-éosinophilie le plus rencontré au Cambodge: (QRU) (SBA)?",
    "correct": "Cause Parasitaire",
    "incorrect": [
      "Cause allergique",
      "Utilisation des Antibiotiques",
      "Cause néoplasique",
      "Maladie du sang"
    ]
  },
  {
    "id": 74,
    "question": "74) Devant une hyperéosinophilique, quel examen demander vous en premier intention: (QRU) (SBA)?",
    "correct": "Examen parasitologie des selle",
    "incorrect": [
      "CRP+NSF+VS",
      "Les auto-anticorps",
      "BOM",
      "Coproculture"
    ]
  },
  {
    "id": 75,
    "question": "75) Un patient de 76 ans est hospitalisé dans votre service depuis 5 jours pour baisse de l'état générale. Il présente brutalement une dyspnée. Quels sont les éléments suivants qui vous paraissent des arguments en faveur d'une embolie pulmonaire ? (CM)?",
    "correct": "Un antécédent personnel de maladie thrombo-embolique veineuse, Son âge",
    "incorrect": [
      "Son âge",
      "Une fréquence cardiaque à 80/min",
      "Un antécédent de chirurgie de prothèse de hanche il y a 1 an",
      "Des crépitants"
    ]
  },
  {
    "id": 76,
    "question": "76) Vous examinez durant votre visite un patient fébrile avec une suspicion d'infection du cathéter. Parmi les signes suivants, lequel n'est pas un critère de sévérité ? (CS)?",
    "correct": "Une fréquence respiratoire >20/min",
    "incorrect": [
      "Une hypotension < 90mmHg",
      "Une oligurie <0.5ml/kg/h",
      "Des troubles de conscience",
      "Une hypoxémie < 60mmHg en air"
    ]
  },
  {
    "id": 77,
    "question": "77) Un patient hospitalisé dans votre unité a été hospitalisé pour sepsis sévère. Des hémocultures ont été réalisées à l'admission. L'examen direct a révélé des bacilles gram positif. Quel(s) germe(s) vous parait responsable(s) d'après ce résultat ? (CM)?",
    "correct": "Un staphylocoque, Un pneumocoque",
    "incorrect": [
      "Un méningocoque",
      "Un Escherichia Coli",
      "Un pneumocoque",
      "Un Pseudomonas Aeruginosa"
    ]
  },
  {
    "id": 78,
    "question": "78) Parmi les éléments biologiques suivants, lesquels évoquent un syndrome inflammatoire biologique ? (CM)?",
    "correct": "Une élévation de la CRP, Une thrombocytose, Un fibrinogène élevé",
    "incorrect": [
      "Une haptoglobine effondrée",
      "Une albumine augmentée",
      "Un fibrinogène élevé",
      "Une thrombocytose"
    ]
  },
  {
    "id": 79,
    "question": "79) Face à un patient hospitalisé confus, quels signes sont en faveur d'une encéphalopathie par carence en vitamine B1? (CM)?",
    "correct": "Une hypotension orthostatique, Une hypertonie, Des anomalies oculomotrices",
    "incorrect": [
      "Des signes de localisation",
      "Une abolition des ROT aux 4 membres",
      "Une hypertonie",
      "Des anomalies oculomotrices"
    ]
  },
  {
    "id": 80,
    "question": "80) Face à un malade choqué, quel(s) raisonnement(s) vous parait(ssent) juste(s) ? (CS)?",
    "correct": "Une pâleur et des douleurs abdominales peuvent orienter vers une hémorragie non extériorisée",
    "incorrect": [
      "Un ECG normal élimine un choc cardiogénique secondaire à un infarctus du myocarde (IDM)",
      "Une RP normale élimine un cœur pulmonaire aigu (CPA) secondaire à une embolie pulmonaire (EP)",
      "Une apyrexie élimine un choc septique secondaire à une bactériémie",
      "Des troubles de conscience et un coma orientent vers une méningite"
    ]
  },
  {
    "id": 81,
    "question": "81) Face à une insuffisance rénale aiguë et un état de choc, quel argument n'est pas en faveur d'une insuffisance surrénalienne aiguë? (CS)?",
    "correct": "Une hypernatrémie associée à une hypokaliémie",
    "incorrect": [
      "Des vomissements et diarrhées",
      "Des douleurs abdominales avec un examen abdominal normal",
      "Un traitement par corticoïdes au long court sevré brutalement",
      "Une hypoglycémie"
    ]
  },
  {
    "id": 82,
    "question": "82) Parmi les propositions suivantes concernant la Noradrénaline dans le choc septique, lesquelles sont justes ?",
    "correct": "On peut commencer à la posologie de 0.01g/kg/min IVSE, Elle doit s'associer à l'expansion volémique, Elle doit s'associer à l'antibiothérapie précoce",
    "incorrect": [
      "Elle est à débuter en urgence dès le début de la PEC",
      "Elle a un mécanisme de vasoconstriction 1 prédominant",
      "Elle doit s'associer à l'expansion volémique",
      "Elle doit s'associer à l'antibiothérapie précoce"
    ]
  },
  {
    "id": 83,
    "question": "83) H(CM) Quels sont les points suivient de l'echec antibiothérapie:?",
    "correct": "persistance des signes >48h extension localisé, apparition de métastase septique",
    "incorrect": [
      "nouvelle infection",
      "extension localisé",
      "réapparition au cours de la convalescente",
      "apparition de métastase septique"
    ]
  },
  {
    "id": 84,
    "question": "84) (CM) le choix de l'antibiothérapie tenir compte selon :?",
    "correct": "le site de l'infection, le terrain",
    "incorrect": [
      "le terrain",
      "le diagnostic bactériologique sans signe Clinique,",
      "le patient a présenté une fièvre aigue seule.",
      "la qualité de confort."
    ]
  },
  {
    "id": 85,
    "question": "85) (CM) Quel sont les 3 signes cliniques plus fréquentés Vue chez les patients présentent de Syndrome Neuro-méningé:?",
    "correct": "Fièvre, Céphalée, Nausée et Vomissement",
    "incorrect": [
      "Céphalée",
      "Nausée et Vomissement",
      "Trouble de la conscience",
      "Raideur de la nuque."
    ]
  },
  {
    "id": 86,
    "question": "86) (CS) Une jeunne fille ayant de VIH> 5ans avec CD4: 45/mm3, et encours de traitement par des TB et ARV (anti-rétroviral débuté 2 semaines après les Anti- TB) avec une bonne réponde aux traitements Mais au J35, elle se présent: Fièvre, asthénie et touxQuel l'examen nécessaire pour diagnostiquer PARADOXAL syndrome?",
    "correct": "Autre examens pour chercher des infections",
    "incorrect": [
      "Hémoculture",
      "Examen de crachat contrôle",
      "Tx CD4 et charge viral",
      "Radio pulmonaire"
    ]
  },
  {
    "id": 87,
    "question": "87) (CS) A 19-year-old man has donated blood for the first timeDespite having no risk factors for human immunodeficiency virus (HIV) infection, his blood tests positive for HIV by enzyme immunoassay (EIA)Which of the following statements is correct?",
    "correct": "EIA is an excellent screening test",
    "incorrect": [
      "EIA is currently the most specific test for HIV",
      "He might have a false-positive secondary to an unsuspected collagen vascular disease",
      "He has a 75% chance of truly being infected with HIV",
      "A Western blot test would be more Sensitive"
    ]
  },
  {
    "id": 88,
    "question": "88) (CS) A 43-year-old man developed a cough shortly after returning from a 1-month hiking trip in ThailandWhile there, he was hiking in the ForestDuring his trip, he had developed a \"flu-like\" illness consisting of fever, cough, and muscle pains, which resolved spontaneously A CXR shows a thin-walled cavity in the right upper lobe, and the sputum reveals fungal elements Which of the following is the most likely causative organism?",
    "correct": "coccidioidomycosis",
    "incorrect": [
      "ringworm",
      "Cryptococcus neoformans",
      "Candida albicans",
      "mycobacteria"
    ]
  },
  {
    "id": 89,
    "question": "89) (CS)A24-year-old woman complains of pain in the upper chest every time she eats or drinks anythingShe is HIV positive, but currently not on any antiretroviral therapyHer last CD4 count was 250/mm3Select the most likely pathogen causing infection.?",
    "correct": "Candida",
    "incorrect": [
      "Staphylococcus aureus",
      "Pcarinii",
      "Streptococcus pneumoniae",
      "Gram-negative enteric bacilli"
    ]
  },
  {
    "id": 90,
    "question": "90) (CS).A 44-year-old renal transplant patient develops severe cough and shortness of breath on exertionOn examination, he appears dyspneic, respirations 24/min, pulse 110/min, and oxygen saturation 88% His lungs are clear on auscultation and heart sounds are normalCXR shows bilateral diffuse peri-hilar infiltrates Bronchoscopy and bronchial brushings show clusters of cysts that stain with methenamine silver (silver staining) Which of the following is the most appropriate next step in management?",
    "correct": "trimethoprim-sulfamethoxazole",
    "incorrect": [
      "amphotericin B",
      "cephalosporins",
      "aminoglycosides",
      "penicillins"
    ]
  },
  {
    "id": 91,
    "question": "91) (CS).A 19-year-old woman was traveling in a rural KandalShe returned 3 weeks ago and, over the past few days, has gradually developed lower abdominal pain and diarrheaNow the symptoms are much worse with 10 stools a day consisting mostly of mucus and bloodShe is febrile, the abdomen is tender in left lower quadrant, and the remaining examination is normalHer stool is mostly comprised of blood and mucus Which of the following is the most likely causative organism?",
    "correct": "histolytica infection",
    "incorrect": [
      "Escherichia coli infection",
      "Salmonella infection",
      "Shigella infection",
      "Vibrio parahaemolyticus infection"
    ]
  },
  {
    "id": 92,
    "question": "92) (CS) A 43 years-old businesswoman is developing a new enterprise in Phnom PenhOn her most recent trip to Siem reap, she developed diffuse watery diarrhea with severe cramps 1 week after arriving The illness resolved after about 2 days with no further complications Which of the following is the most likely causative organism?",
    "correct": "Ecoli",
    "incorrect": [
      "Campylobacter",
      "Salmonella",
      "Shigella",
      "rotavirus"
    ]
  },
  {
    "id": 93,
    "question": "93) (CS) A 22-year-old university student is back travel from Kampong somTen days after arriving, she develops symptoms of anorexia, malaise, and abdominal cramps followed by a sudden onset of watery diarrhea There are no symptoms of fever or chills, and the stools are nonbloody.The most likely pathogen causing infection.?",
    "correct": "coli",
    "incorrect": [
      "Campylobacter",
      "Salmonella",
      "Shigella",
      "rotavirus"
    ]
  },
  {
    "id": 94,
    "question": "94) (CS).A31-year-old woman presents with symptoms of vulvar itching and burning made worse by urinatingShe has no fever or frequency, but has noticed a recent whitish vaginal dischargeClinical examination reveals vulvar erythema, edema, and fissuresOn speculum examination, there is a white discharge with small white plaques loosely adherent to the vaginal wallWhich of the following treatments is appropriate for her asymptomatic male sexual partner?",
    "correct": "no investigation or treatment",
    "incorrect": [
      "azole cream to the penis",
      "oral fluconazole",
      "standard urethritis investigation",
      "azithromycin plus cefixime"
    ]
  },
  {
    "id": 95,
    "question": "95) (CS)A 24-year-old man is traveling in Southeast AsiaHe is eating at local restaurants and from street vendorsHe now develops high fevers, anorexia, and frequent passage of small-volume stools containing blood, pus, and mucus This is associated with severe abdominal cramps and painful straining when having bowel movementsThe most likely pathogen causing infection.?",
    "correct": "Shigella",
    "incorrect": [
      "Campylobacter",
      "Ecoli",
      "Salmonella",
      "rotavirus"
    ]
  },
  {
    "id": 96,
    "question": "96) (CS) A27-year-old woman is on holiday on the Beach of KAMPOTShe is at a seafood restaurant and has fresh shellfish for dinner.Twenty-four hours later, she and 12 friends in the same group develops symptoms of nausea, vomiting, abdominal cramps, and watery diarrheathe most likely pathogen causing infection.?",
    "correct": "Vibrio parahaemolyticus",
    "incorrect": [
      "Vibrio cholera",
      "enterotoxigenic Ecoli",
      "Salmonella",
      "Shigella"
    ]
  },
  {
    "id": 97,
    "question": "97) (CS)-year-old man presents with diarrheaHe returned 3 weeks ago from a trip to rural MundulkirieOver the past few days, he has gradually developed lower abdominal pain and diarrheaNow the symptoms are much worse with eight stools a day consisting mostly of mucus and bloodHe is afebrile, the abdomen is tender in left lower quadrant, and the remaining examination is normalHis stool is mostly comprised of blood and mucus Which of the following is the most appropriate initial diagnostic test?",
    "correct": "examination of a wet stool specimen",
    "incorrect": [
      "stool culture",
      "stool toxin assay",
      "examination of a dried stool specimen",
      "immunofluorescence of stool specimen"
    ]
  },
  {
    "id": 98,
    "question": "98) (CS)A34-year-old man presents with diarrhea 3 weeks after returning from a trip to kg SOMOver the past few weaks, he has gradually developed severe head ache, and lower abdominal pain and diarrheaNow the symptoms are much worse with malaise, and a severe head ache, confusion. He is afebrile, the abdomen is tender in left lower quadrant, and his stools tests show tinea solium. Which offollowing the initial?",
    "correct": "Cerebral scanner with radio contrass",
    "incorrect": [
      "Cerebral MRI",
      "Lombar puncture",
      "Serology test of Tsolium antibody",
      "Abdominal ultrasound"
    ]
  },
  {
    "id": 99,
    "question": "99) (CS)A22-year-old woman HIV+ complains of vulvar itching, burning, and pain when voiding urineShe has no other symptoms of fever, vaginal discharge, or urinary frequency Physical examination reveals some vulvar ulceration but no vaginal discharge The ulcers are small 2-3-mm lesions with an erythematous base Which of the following is the most likely diagnosis?",
    "correct": "HSV infection",
    "incorrect": [
      "Trichomonas vaginalis infection",
      "Ngonorrhoeae infection",
      "Ctrachomatis infection",
      "Mgenitalium infection"
    ]
  },
  {
    "id": 100,
    "question": "100) (CM) A 30-year-old HIV+ begins an anti TB regimen for treatment of pulmonary tuberculosis that includes isoniazid One month after initiation of therapy, the man visits his primary care physician with complaints of fatigue, anorexia, and nauseaLaboratory tests show:WBC count: 8000/mm3Hemoglobin: 15.2 g/dLHematocrit: 49.7% Aspartate aminotransferase: 240 U/LAlanine aminotransferase: 285 U/L Alkaline phosphatase: 405 U/L Which of the following places this patient at increased risk for developing this complication of isoniazid therapy?",
    "correct": "Active injection drug use, Hepatitis B or C, Drink alcohol",
    "incorrect": [
      "Hepatitis B or C",
      "First-time treatment with isoniazid",
      "Drink alcoohol",
      "HIV"
    ]
  },
  {
    "id": 101,
    "question": "101) (CM).A 25-year-old HIV+ patient known more than 10 years without Anti Retro Viral treatmentOn day he develops severe head ache and right hemiplesiaOn examination, he appears malaise, head ache and right hemiplesia, BP: 14/8 mm/Hg pulse 80/min, and his CD4 count 57 cells/mm3 Which of the following is the most appropriate next step in management?",
    "correct": "test serology of anti body of toxoplasmosis, Cerebral scan, cotrimoxazole",
    "incorrect": [
      "amphotericin B",
      "Cerebral scan",
      "Lumbar puncture",
      "cotrimoxazole"
    ]
  },
  {
    "id": 102,
    "question": "102) Le jeune homme B, 15 ans, sans antécédent particulier, vient à la consultation de néphrologie pour syndrome œdémateux. Il apporte avec lui des examens suivants: urée =0.40g/L créatinine =85μmol/L albuminémie =18g/L. Vous pensez à un syndrome néphrotique idiopathique. Quel est l'examen complémentaire pour confirmer le diagnostic ?",
    "correct": "Protéinurie des 24 heures",
    "incorrect": [
      "Uroculture (ECBU)",
      "Bandelette urinaire",
      "Electrophorèse des protéines urinaires",
      "Electrophorèse des protéines plasmatiques"
    ]
  },
  {
    "id": 103,
    "question": "103) Monsieur M, âgé de 50 ans est venu voir un médecin de ville pour un bilan de santé. Le médecin a trouvé une protéinurie des 24 heures à quantité néphrotique mais cette protéinurie est négative en bandelette urinaire. Le patient est donc adressé à la consultation de néphrologie. Devant ce contexte, quel est le diagnostic le plus probable ?",
    "correct": "Myélome multiple à chaînes légères",
    "incorrect": [
      "Néphropathie lupique",
      "Nécrose tubulaire aiguë",
      "Néphropathie diabétique",
      "Syndrome néphrotique idiopathique"
    ]
  },
  {
    "id": 104,
    "question": "104) Mademoiselle S, de 20 ans, sans antécédent particulier sauf diabétique chez les parents, se présente à la consultation pour syndrome œdémateux. Elle apporte quelques résultats biologiques réalisés en ville qui montrent: GB=6 giga/L, Hb=125g/L plaquettes = 115giga/L, urée = 0.45g/L, créatinine =90μmol/L, albuminémie =22 g/L, protéinurie =5 g/24h, pas d'hématurie. Quel est le diagnostic le plus probable ?",
    "correct": "Néphropathie lupique",
    "incorrect": [
      "Glomerulonephrite aiguë",
      "Néphropathie diabétique",
      "Syndrome néphrotique idiopathique",
      "Maladie de Berger (néphropathie à IgA)"
    ]
  },
  {
    "id": 105,
    "question": "105) Vous voyez Monsieur D, 25 ans, sans antécédent particulier, en consultation externe pour œdème des paupières et des membres inférieurs. Il apporte des résultats biologiques qui montrent: Na=140 mmo/l; K=4,2 mmol/l; Créat =90 μmol/l; Ca=1,9 mmol/L (76 mg/L). Pour compléter ce bilan biologique, quel dosage vous semble le plus approprié en 1° intention?",
    "correct": "Dosage de l'albuminémie",
    "incorrect": [
      "Dosage de la PTH",
      "Dosage de la TSH",
      "Dosage de la vitamine (D)",
      "Dosage de la phosphorémie"
    ]
  },
  {
    "id": 106,
    "question": "106) Monsieur N de 56 ans, hypertendu sous diurétique thiazidique, se présente à la consultation pour un œdème des membres inférieurs. Il apporte un résultat biologique qui montre: - Na=140 mmo/I; K=4 mmol/l; Créat=100 μmol/l - Ca=80 mg/L; albuminémie = 25 g/L Quel est le diagnostic le plus probable ?",
    "correct": "Fausse hypocalcémie",
    "incorrect": [
      "Hypercalcémie",
      "Vraie hypocalcémie",
      "Vraie normocalcémie",
      "Fausse normocalcémie"
    ]
  },
  {
    "id": 107,
    "question": "107) Vous voyez en consultation un homme de 64 ans suivi pour une Insuffisance rénale chronique d'origine diabétique. Le dernier bilan biologique a montré: - Na=140 mmo/l; K=5 mmol/l; Créat=500 μmol/l - Ca=2 mmol/L (80 mg/L); albuminémie =40 g/L. Parmi les traitements ci-dessous, lequel est le plus approprié dans ce contexte en 1° intention ?",
    "correct": "Alfacalcidol",
    "incorrect": [
      "Ergocalciférol",
      "Cholécalciférol",
      "Calcium et vitamine (D)",
      "Carbonate de calcium"
    ]
  },
  {
    "id": 108,
    "question": "108) Vous avez reçu un patient avec un tableau d'insuffisance rénale chronique terminale, mais la calcémie est à 112 mg/L. Parmi les étiologies suivantes, laquelle est la plus probable?",
    "correct": "Myélome multiple",
    "incorrect": [
      "Néphroangiosclérose",
      "Néphropathie lupique",
      "Syndrome néphrotique",
      "Néphropathie diabétique"
    ]
  },
  {
    "id": 109,
    "question": "109) Monsieur D, 65 ans, est adressé aux urgences pour état somnolent. Les examens sanguins montrent: Hb=95g/L, Na+=130mmol/L, K+=7.6mmol/L, Cl=110mmol/L, urée =1.45g/L, créatinine =1425μmol/L, Bicarbonates =18 mmol/L, GB=9.2giga/L, plaquettes = 280giga/L CRP=45mg/L. Pour les urgences suivantes, laquelle nécessite le traitement immédiat ?",
    "correct": "Hyperkaliémie",
    "incorrect": [
      "Anémie",
      "Hyponatrémie",
      "Insuffisance rénale",
      "Acidose métabolique"
    ]
  },
  {
    "id": 110,
    "question": "110) Monsieur K, 65 ans, diabétique, vient vous voir à la consultation pour œdème des membres inférieurs. Les résultats sanguins du même jour montrent : urée =0.95g/L et créatinine =260μmol/L. Il y a 6 mois, la créatininémie était à 250μmol/L. Vous décidez de proposer un diurétique en plus des antihypertenseurs. Quel médicament prescrivez-vous ?",
    "correct": "Furosemide",
    "incorrect": [
      "Bumétamide",
      "Acétazolamide",
      "Spironolactone",
      "Hydrochlorothiazide"
    ]
  },
  {
    "id": 111,
    "question": "111) Une jeune femme de 30 ans vous est adressée par un médecin de ville pour nausées et vomissements répétés. On note dans ces antécédents des épisodes d'œdème généralisé il y a 10 ans. Les résultats biologiques montrent : urée =2,56 g/L, créatinine =1580 μmol/L et une atrophie des 2 reins avec dédifférenciation cortico-médullaire à l'échographie. Quelles sont les causes les plus probables de cette insuffisance rénale chronique ?",
    "correct": "Glomerulonephrite rapidement progressive",
    "incorrect": [
      "Maladie de Berger",
      "Néphropathie lupique",
      "Syndrome d'Alport",
      "Néphropathie diabétique"
    ]
  },
  {
    "id": 112,
    "question": "112) Le jeune homme B, 15 ans, sans antécédent particulier, vient à la consultation de néphrologie pour syndrome œdémateux. Il apporte avec lui des examens suivants: urée =0.40g/L, créatinine =85μmol/L, albuminémie =18g/L. Vous pensez à un syndrome néphrotique idiopathique. Quel est l'examen complémentaire pour confirmer le diagnostic ?",
    "correct": "Protéinurie des 24 heures",
    "incorrect": [
      "Uroculture (ECBU)",
      "Bandelette urinaire",
      "Electrophorèse des protéines urinaires",
      "Electrophorèse des protéines plasmatiques"
    ]
  },
  {
    "id": 113,
    "question": "113) Monsieur M, âgé de 50 ans est venu voir un médecin de ville pour un bilan de santé. Le médecin a trouvé une protéinurie des 24 heures à quantité néphrotique mais cette protéinurie est négative en bandelette urinaire. Le patient est donc adressé à la consultation de néphrologie. Devant ce contexte, quel est le diagnostic le plus probable ?",
    "correct": "Myélome multiple à chaînes légères",
    "incorrect": [
      "Néphropathie lupique",
      "Nécrose tubulaire aiguë",
      "Néphropathie diabétique",
      "Syndrome néphrotique idiopathique"
    ]
  },
  {
    "id": 114,
    "question": "114) Mademoiselle S, de 20 ans, sans antécédent particulier sauf diabétique chez les parents, se présente à la consultation pour syndrome œdémateux. Elle apporte quelques résultats biologiques réalisés en ville qui montrent: GB=6 giga/L Hb=125g/L, plaquettes = 115giga/L, urée =0.45g/L, créatinine =90μmol/L, albuminémie =22 g/L, protéinurie =5 g/24h. pas d'hématurie. Quel est le diagnostic le plus probable ?",
    "correct": "Néphropathie lupique",
    "incorrect": [
      "Glomerulonephrite aiguë",
      "Néphropathie diabétique",
      "Syndrome néphrotique idiopathique",
      "Maladie de Berger (néphropathie à IgA)"
    ]
  },
  {
    "id": 115,
    "question": "115) Vous voyez Monsieur .D, 25 ans, sans antécédent particulier, en consultation externe pour œdème des paupières et des membres inférieurs. Il apporte des résultats biologiques qui montrent :Na=140 mmo/l; K=4,2 mmol/l; Créat =90 μmol/l; Ca=1,9 mmol/L (76 mg/L). Pour compléte ce bilan biologique, quel dosage vous semble le plus approprié en 1° intention?",
    "correct": "Dosage de l'albuminémie",
    "incorrect": [
      "Dosage de la PTH",
      "Dosage de la TSH",
      "Dosage de la vitamine.D",
      "Dosage de la phosphorémie"
    ]
  },
  {
    "id": 116,
    "question": "116) Monsieur N de 56 ans, hypertendu sous diurétique thiazidique, se présente à la consultation pour un œdème des membres inférieurs. Il apporte un résultat biologique qui montre: - Na=140 mmo/I; K=4 mmol/l; Créat=100 μmol/l - Ca=80 mg/L; albuminémie = 25 g/L Quel est le diagnostic le plus probable ?",
    "correct": "Fausse hypocalcémie",
    "incorrect": [
      "Hypercalcémie",
      "Vraie hypocalcémie",
      "Vraie normocalcémie",
      "Fausse normocalcémie"
    ]
  },
  {
    "id": 117,
    "question": "117) Vous voyez en consultation un homme de 64 ans suivi pour une Insuffisance rénale chronique d'origine diabétique. Le dernier bilan biologique a montré: - Na=140 mmo/l; K=5 mmol/l; Créat=500 μmol/l - Ca=2 mmol/L (80 mg/L); albuminémie =40 g/L. Parmi les traitements ci-dessous, lequel est le plus approprié dans ce contexte en 1° intention ?",
    "correct": "Alfacalcidol",
    "incorrect": [
      "Ergocalciférol",
      "Cholécalciférol",
      "Calcium et vitamine.D",
      "Carbonate de calcium"
    ]
  },
  {
    "id": 118,
    "question": "118) Vous avez reçu un patient avec un tableau d'insuffisance rénale chronique terminale, mais la calcémie est à 112 mg/L. Parmi les étiologies suivantes, laquelle est la plus probable?",
    "correct": "Myélome multiple",
    "incorrect": [
      "Néphroangiosclérose",
      "Néphropathie lupique",
      "Syndrome néphrotique",
      "Néphropathie diabétique"
    ]
  },
  {
    "id": 119,
    "question": "119) Monsieur D, 65 ans, est adressé aux urgences pour état somnolent. Les examens sanguins montrent: Hb=95g/L, Na+=130mmol/L, K+=7.6mmol/L, Cl=110mmol/L, urée =1.45g/L, créatinine =1425μmol/L, Bicarbonates =18 mmol/L, GB=9.2giga/L, plaquettes = 280giga/L CRP=45mg/L. Pour les urgences suivantes, laquelle nécessite le traitement immédiat ?",
    "correct": "Hyperkaliémie",
    "incorrect": [
      "Anémie",
      "Hyponatrémie",
      "Insuffisance rénale",
      "Acidose métabolique"
    ]
  },
  {
    "id": 120,
    "question": "120) Monsieur K, 65 ans, diabétique, vient vous voir à la consultation pour œdème des membres inférieurs. Les résultats sanguins du même jour montrent : urée =0.95g/L et créatinine =260μmol/L. Il y a 6 mois, la créatininémie était à 250μmol/L. Vous décidez de proposer un diurétique en plus des antihypertenseurs. Quel médicament prescrivez-vous ?",
    "correct": "Furosemide",
    "incorrect": [
      "Bumétamide",
      "Acétazolamide",
      "Spironolactone",
      "Hydrochlorothiazide"
    ]
  },
  {
    "id": 121,
    "question": "121) Une jeune femme de 30 ans vous est adressée par un médecin de ville pour nausées et vomissements répétés. On note dans ces antécédents des épisodes d'œdème généralisé il y a 10 ans. Les résultats biologiques montrent : urée =2,56 g/L, créatinine =1580 μmol/L et une atrophie des 2 reins avec dédifférenciation cortico-médullaire à l'échographie. Quelles sont les causes les plus probables de cette insuffisance rénale chronique ?",
    "correct": "Glomerulonephrite rapidement progressive",
    "incorrect": [
      "Maladie de Berger",
      "Néphropathie lupique",
      "Syndrome d'Alport",
      "Néphropathie diabétique"
    ]
  },
  {
    "id": 122,
    "question": "122) Quel est le paramètre qui ne correspond pas au tableau biologique d'une insuffisance rénale fonctionnelle ?",
    "correct": "Diminution de la concentration uréique urinaire",
    "incorrect": [
      "Augmentation de l'urée sanguine",
      "Augmentation de la créatininémie",
      "Diminution de la natriurèse",
      "Hématocrite augmenté"
    ]
  },
  {
    "id": 123,
    "question": "123) Une femme de 35 ans sans ATCD médical, a eu une septicémie post-abortum, compliqué d'une insuffisance rénale auguë anurique justifiant le recours à des hémodialyse répétées. 6 semaines plus tard, la diurèse n'a toujours pas repris. Parmis les causes suivantes, quelle est celle qui vous parait expliquer le plus vraisemblablement la persistance de l'insuffisance rénale ?",
    "correct": "Nécrose corticale bilatérale",
    "incorrect": [
      "Néphrocalcinose",
      "Thrombose des veines rénales",
      "Obstacle sur les voies urinaires",
      "Aucune des propositions n'est correcte"
    ]
  }
  // សូមបន្តដាក់សំណួរទី 124 នៅខាងក្រោមនេះក្នុងដំណាក់កាលទី ៣...

,
  {
    "id": 124,
    "question": "124) Parmis les éléments suivants, donnez celui (ceux) qui ne représente(nt) pas une circonstance favorisante à l'apparition d'une hyperkaliémie dans l'insuffisance rénale aiguë :?",
    "correct": "Hyperhydratation",
    "incorrect": [
      "Hémolyse",
      "Rhabdomyolyse",
      "Hémorragie digestive",
      "Acidose"
    ]
  },
  {
    "id": 125,
    "question": "125) Lors d'une insuffisance rénale aiguë le risque vital immédiat est lié à l'un des facteurs suivants :?",
    "correct": "L'hyperkaliémie",
    "incorrect": [
      "L'hyperuricémie",
      "L'élévation de l'urée",
      "La rétention hydrique",
      "L'hypotension artérielle"
    ]
  },
  {
    "id": 126,
    "question": "126) Les médicaments suivants sont renommés susceptibles de déclancher des insuffisances rénales aiguës dans certaines conditions, sauf un. Lequel ?",
    "correct": "Insuline",
    "incorrect": [
      "Amphotericine .B",
      "Aminosides",
      "Glafénine",
      "Produit de Contraste Iodée"
    ]
  },
  {
    "id": 127,
    "question": "127) Parmis les mécanismes de l'insuffisance rénale aiguë, Les affirmations suivantes sont exactes, sauf un, lequel ?",
    "correct": "Gradient de pression entre les tubules et les capillaires glomérulaires",
    "incorrect": [
      "La résistance artériolaire efférente diminue",
      "La résistance artériolaire afférente augmente",
      "Diminution du débit sanguin renal",
      "Augmentation de pression dans la chambre urinaire"
    ]
  },
  {
    "id": 128,
    "question": "128) Le mécanisme de l'adaptation apparait au cours de l'insuffisance rénale aiguë fonctionnelle :?",
    "correct": "Vasoconstriction post-glomérulaire, réabsorption de Na et d'eau au niveau tubulaire.",
    "incorrect": [
      "Vasoconstriction pré-glomérulaire, inhibition de la réabsorption de Na et d'eau au niveau tubulaire.",
      "Vasodilatation pré et post-glomérulaire, réabsorption de Potassium et d'eau au niveau tubulaire.",
      "Vasoconstriction pré-glomérulaire, réabsorption de Na et d'eau au niveau tubulaire.",
      "Vasoconstriction post-glomérulaire, réabsorption de phosphate et de la créatinine au niveau tubulaire."
    ]
  },
  {
    "id": 129,
    "question": "129) Chez un malade attaint d'insuffisance rénale chronique, on observe souvent une tendance hémorragique anormale. Parmi les examens suivants, lequel est habituellement perturbé ?",
    "correct": "Temps de saignement",
    "incorrect": [
      "Numération des plaquettes",
      "Fibrinogène",
      "Temps de Quick",
      "Temps de céphaline activé"
    ]
  },
  {
    "id": 130,
    "question": "130) La qualité minimum de protéine nécessaire pour maintenir une balance azotée chez les malades en insuffisance rénale chronique est :?",
    "correct": "0.5g/kg de poids",
    "incorrect": [
      "1g/kg de poids",
      "2,25g/kg de poids",
      "3 g/kg de poids",
      "4g/kg de poids"
    ]
  },
  {
    "id": 131,
    "question": "131) L'anémie de l'insuffisance rénale chronique présante les caractéristiques suivantes, sauf une, laquelle :?",
    "correct": "Parfaitement corrigée par l'épuration extra rénale",
    "incorrect": [
      "Liée à un déficit en érythropoiétine",
      "Normochrome",
      "Peu régénérative",
      "Demie vie des GRs diminuée"
    ]
  },
  {
    "id": 132,
    "question": "132) Un homme de 55 ans est en hémodialyse depuis 5 ans pour insuffisance rénale terminale causée par une HTA. Il est actuellement asymptomatique et anurique. Une échographie rénale révèle des kystes simples au niveau du rein gauche, aucune anomalie rénale n'est visible à droite.Conduite à tenir:?",
    "correct": "Echographie de controle dans 1 an",
    "incorrect": [
      "Néphrectomie du rein gauche",
      "Artériographie avec embolisation de l'artère rénale gauche",
      "Scanner abdominale",
      "Angiographie par voie veineuse"
    ]
  },
  {
    "id": 133,
    "question": "133) Parmi les diurétiques suivants, quell est celui qui n'est pas contre-indiqué en cas d'insuffisance rénale ?",
    "correct": "Furosemide",
    "incorrect": [
      "Spironolactone",
      "Diurétique thiazidique",
      "Diurétique épagneurs de potassium",
      "Association de diurétique thiazidique et épagneurs de potassium."
    ]
  },
  {
    "id": 134,
    "question": "134) Dans la maladie rénale chronique, l'argument qu'on doit penser à l'origine glomérulaire :?",
    "correct": "Contexte de maladie générale, présance de proteinuriae > 3g/hématurie et HTA",
    "incorrect": [
      "Contexte de maladie générale, absance de proteinurie/ hématurie et HTA",
      "Contexte de maladie générale, présance de proteinurie/ hématurie mais pas d'HTA",
      "Contexte de maladie infectieuse, présance de proteinuria > 3g/ hématurie et HTA",
      "Contexte de maladie générale, présance de proteinuria <3g/ hématurie et HTA"
    ]
  },
  {
    "id": 135,
    "question": "135) Les moyens thérapeutiques pour ralentir la progression de l'insuffisance rénale chronique :?",
    "correct": "Bon contrôle de PA<13/8 cmHg et protéinurie <0.5g/j, restriction protidique (0,8 à 1g/kg/j)",
    "incorrect": [
      "Bon contrôle de PA<13/8cmHg et proteinuria <0,5g/j, restriction protidique (1 à 2g/kg/j)",
      "Bon contrôle de PA<13/8 cmHg et protéinurie <1,5g/j, restriction protidique (0,8 à 1g/kg/j)",
      "Bon contrôle de PA < 13/8cmHg et protéinurie <1g/j, restriction protidique (1g à 1,5g/kg/j)",
      "Bon contrôle de PA<13/8 cmHg et proteinuria > 1g/j, restriction protidique (0,8 à 1g/kg/j)"
    ]
  },
  {
    "id": 136,
    "question": "136) Devant une insuffisance rénale chronique de cause inconnue, on peut évoquer à son origine une néphropathie interstitielle chronique si l'on constate :?",
    "correct": "Une leucocyturie à 50 000/ml à une protéinurie de 0,3 g/24h",
    "incorrect": [
      "Protéinurie >5g/24h",
      "Une hématurie de l'ordre de 100 000/ml associée à une protéinurie de 1g/24h",
      "Un syndrome néphrotique",
      "Présance d'auto anticorp anti MBG"
    ]
  },
  {
    "id": 137,
    "question": "137) La dialyse péritonéale est une dialyse :?",
    "correct": "Continue avec un cathétère péritoneal, poches plastiques souples de 2 ou 3 litres contenant un dialysat riche en glucose et bonne système de connection.",
    "incorrect": [
      "Discontinue avec un cathétère péritoneal, poches plastiques souples de 2 ou 3 litres contenant un dialysat riche en glucose et bonne système de connection.",
      "Continue avec un catheter fémoral, poches plastiques souples de 2 ou 3 litres contenant un dialysat riche en glucose et bonne système de connection.",
      "Discontinue avec un cathétère péritoneal, poches plastiques souples de 4 ou 5 litres contenant un dialysat riche en glucose et bonne système de connection.",
      "Continue avec un cathétère péritoneal, poches plastiques souples de 2 ou 3 litres contenant un dialysat riche en sodium et bonne système de connection."
    ]
  },
  {
    "id": 138,
    "question": "138) Combien y-a-t-il d'échanges de dyalisat par jour au cours de la DPCA (dialyse péritonéale continue ambulatoire)?",
    "correct": "3 à 4",
    "incorrect": [
      "1 à 2",
      "2 à 3",
      "4 à 5",
      "5 à 6"
    ]
  },
  {
    "id": 139,
    "question": "139) Un phénomène d'ultrafiltration au cours de l'hémodialyse :?",
    "correct": "Phénomène passif permettant le passage d'eau et des solutés à travers de la membrane, grâce au gradient de pression",
    "incorrect": [
      "Phénomène actif permettant le passage d'eau et des solutés à travers de la membrane, grâce au gradient de pression",
      "Phénomène actif permettant le passage d'eau et des solutés à travers de la membrane, grâce au gradient de concentration",
      "Phénomène passif permettant le passage d'eau et des solvants à travers de la membrane, grâce au gradient de concentration",
      "Phénomène passif permettant le passage des substances du compartiment plus concentré vers le compartiment moins concentré, grâce au gradient de concentration"
    ]
  },
  {
    "id": 140,
    "question": "140) les Incidents-accidents en hémodialyse, sauf un, lequel ?",
    "correct": "Cécité complete",
    "incorrect": [
      "Choc anaphylatique",
      "Syndrome de déséquilibre",
      "Nausées, vomissements, crampe musculaire",
      "Problèmes cardiaques"
    ]
  },
  {
    "id": 141,
    "question": "141) Qu'est-ce qu'une fistule artério-veineuse?",
    "correct": "Anastomose vasculaire sous cutané entre la veine et l'artère",
    "incorrect": [
      "Anastomose vasculaire sous cutané entre l'artère et l'artère",
      "Anastomose vasculaire sous cutané entre la veine et la veine",
      "Anastomose vasculaire sous cutané entre la veine et les capillaires",
      "Anastomose vasculaire entre l'artère et les capillaires"
    ]
  },
  {
    "id": 142,
    "question": "142) L'ostéoblaste est une cellule qui assure :?",
    "correct": "la formation osseuse",
    "incorrect": [
      "la résorption osseuse",
      "la réparation du cartilage",
      "la sécrétion du liquide synovial",
      "l'orientation des travées"
    ]
  },
  {
    "id": 143,
    "question": "143) Une de ces hormones freine la résorption ostéoplastique. Laquelle :?",
    "correct": "la calcitonine",
    "incorrect": [
      "la PTH",
      "la thyroxine",
      "la 1-25OH)2 OH-D3",
      "le cortisol"
    ]
  },
  {
    "id": 144,
    "question": "144) Une femme de 58 ans, ménopausée depuis près de 10 ans, présente sur l'absorptiométrie au rayon X une densitométrie osseuse de T score -2.5, avec douleur lombaire d'apparition spontanée. Ce symptôme disparait quelque temps après. Sa densitométrie est l'un des cas suivant:?",
    "correct": "ostéoporose fracturaire",
    "incorrect": [
      "ostéopénie",
      "ostéoporose",
      "ostéoporose préfracturaire",
      "Toutes les réponses sont justes"
    ]
  },
  {
    "id": 145,
    "question": "145) L'ostéoporose peut survenir chez les sujets exposés à une corticothérapie prolongée. Laquelle de ces réponse est inexacte :?",
    "correct": "l'action directe sur les osteoclasts",
    "incorrect": [
      "une dose moyenne à 7.5 mg d'équivalent prednisolone",
      "l'âge (plus de 65 ans) est un facteur de risque",
      "l'augmentation du risque de fracture",
      "Toutes les réponses sont inexactes"
    ]
  },
  {
    "id": 146,
    "question": "146) Parmi les éléments du mécanisme des ostéonécroses cortico-induites, lequel n'est pas justifié dans le processus de la perte osseuse.?",
    "correct": "Elles prédominent à l'une des têtes fémorales, puis au condyle femoral",
    "incorrect": [
      "Elles sont préférentiellement épiphysaires, plus rarement métaphysaires.",
      "Elles surviennent précocement mais sont souvent détectées après plusieurs mois de traitement",
      "La dose cumulée et la dose journalière (>20 mg/j) les facteurs de risque les plus importants.",
      "L'IRM est l'examen de choix pour détecter les ostéonécroses (de petite taille)."
    ]
  },
  {
    "id": 147,
    "question": "147) Une femme de 50 ans, récemment ménopausée, n'a jamais bénéficié d'examen gynécologique, vient vous consulter pour son problème osseux. Laquelle de ces propositions vous semble justifiée pour éviter une fragilisation osseuse.?",
    "correct": "supplémentation en calcium",
    "incorrect": [
      "supplémentation en vitamine (D)",
      "traitement par les biphosphonates",
      "supplémentation hormonale",
      "traitement par le raloxifène"
    ]
  },
  {
    "id": 148,
    "question": "148) Ces résultats biologiques suivants concernent l'hyperparathyroidie primitive, laquelle vous parait le plus convenable.?",
    "correct": "Toutes les réponses sont exactes",
    "incorrect": [
      "Hypercalcémie",
      "Hypercalciurie",
      "Hypophosphorémie",
      "Elévation des phophatases alcalines"
    ]
  },
  {
    "id": 149,
    "question": "149) A la différence des autres ostéopathies fragilisantes, le diagnostic de l'ostéomalacie par carence de vitamine D est évoqué devant :?",
    "correct": "bassin en coeur de carte à jouer",
    "incorrect": [
      "les douleurs par tassements vertébraux",
      "l'effondrement de la densitométrie osseuse",
      "l'hypertransparence osseuse à la radiographie",
      "Toutes les réponses sont fausses"
    ]
  },
  {
    "id": 150,
    "question": "150) Lequel de ces médicaments ne diminue pas le risque de déminéralisation quand vous prescrivez à une femme ostéoporotique.?",
    "correct": "Bétamétasone",
    "incorrect": [
      "anticonvulsivants",
      "tamoxifene",
      "estrogènes",
      "progsérone"
    ]
  },
  {
    "id": 151,
    "question": "151) Parmi ces éléments relevant de la déminéralisation, lequel concerne le plus l'ostéoporose?",
    "correct": "l'âge, le sexe",
    "incorrect": [
      "les antécédents familiaux",
      "le terrain: éthylisme, tabagisme",
      "les habitudes alimentaires: apports en Ca",
      "la prise de médicaments: biphosphonates, corticoids"
    ]
  },
  {
    "id": 152,
    "question": "152) The following statements are about macule, tick the correct answer?",
    "correct": "Macule represents a change in color of the skin, not raised or depressed compared to the skin surface usually < 10mm in diameter",
    "incorrect": [
      "Macule is a palpable skin lesion < 5 mm in diameter",
      "Macule is a palpable skin lesion > 5 mm in diameter",
      "Macule represents a change in color of the skin, not raised or depressed compared to the skin surface usually > 10mm in diameter",
      "Macule is non-blanchable punctate foci of hemorrhage lesion"
    ]
  },
  {
    "id": 153,
    "question": "153) A 10 months old boy consulted for a hyperpigmented non-palpable skin lesion with 30 mm in diameter on the buttock What is your appropriate diagnosis? Tick the incorrect answer?",
    "correct": "Solar lentigo",
    "incorrect": [
      "Congenital dermal melanocytosis",
      "Congenital nevus",
      "Café- au- lait spot",
      "Speckled lentiginous nevus"
    ]
  },
  {
    "id": 154,
    "question": "154) The following statements are about papule, tick the correct answer:?",
    "correct": "Papule is an elevated, solid skin lesion usually < 5 mm in diameter",
    "incorrect": [
      "Papule is an elevated, flat topped skin lesion > 10mm in diameter",
      "Papule is an elevated skin lesion containing clear liquid",
      "Papule is an elevated skin lesion containing yellow liquid",
      "Papule is an non- palpable skin lesion"
    ]
  },
  {
    "id": 155,
    "question": "155) A 45 year-old man with 45kg, consulted for a hypopigmented patches on the body since about 5 years On physical examination those patches are numbness He has an enlargement of the ulnar nerve of the right hand What would be your best diagnosis? Tick the correct answer:?",
    "correct": "Leprosy",
    "incorrect": [
      "Vitiligo",
      "Post-inflammatory hypopigmentation",
      "Nevus anemicus",
      "Pityriasis versicolor"
    ]
  },
  {
    "id": 156,
    "question": "156) A 65 year-old lady consulted for a hyperpigmented patch on the left cheek for 4 years She reported that the skin lesion is changing during the last 6 months, it get darker with different colors, larger The plaque was asymmetric with irregular border With a suspicion of lentigo maligna, you would like to perform the following procedures Which one the most appropriate?",
    "correct": "A spindle (part of dark brown and part of light brown) skin biopsy",
    "incorrect": [
      "A curettage for culture",
      "A curettage for histopathology",
      "A CO2 Laser- therapy, take the crust for culture and histopathology",
      "An electrodessication and send the burned out tissue to histopathology"
    ]
  },
  {
    "id": 157,
    "question": "157) A 6 year-old boy brought to you for multiple flesh-colored pimples on the body The parents reported that those lesion are appeared soon after his first school and it does itch sometimes On examination the kid has dry skin Multiple, waxy non-follicular papules and nodules are with central umbilicated What would be your best diagnosis?",
    "correct": "Mollucum contagiosum",
    "incorrect": [
      "Folliculitis",
      "Furuncle",
      "Furunculosis",
      "Acne"
    ]
  },
  {
    "id": 158,
    "question": "158) A 14 year-old boy which is in the nearby primary school, brought to you for multiple papules and nodule on the centrofacial area since very young age Parents reported that the kid take regularly medication for his epileptic problem Examination we found additionally white patch on the body and skin colored papules on the periungual areas What would be your best diagnosis?",
    "correct": "Tuberous sclerosis",
    "incorrect": [
      "Acne",
      "Folliculitis",
      "Molluscum contagiosum",
      "Furuncle"
    ]
  },
  {
    "id": 159,
    "question": "159) A 24 year-old woman consulted for multiple erythematous lesion on the both legs This is the 6th times of the same problem she has this year Those lesions are painful to the touch, infiltrated and hot You made a diagnosis of erythema nodosum The following cause you should check Tick the incorrect answer?",
    "correct": "Food allergy",
    "incorrect": [
      "Throat infection",
      "Sarcoidosis",
      "Tuberculosis",
      "Leprosy"
    ]
  },
  {
    "id": 160,
    "question": "160) Urticaria is a skin disease defined by an eruption with (which answer is correct)?",
    "correct": "transient papules and oedematous plaques",
    "incorrect": [
      "fixed and not transient papules",
      "papules and vesicles",
      "macules and vesicles",
      "scales and papules"
    ]
  },
  {
    "id": 161,
    "question": "161) Psoriasis is a skin disease with (which answer is correct)?",
    "correct": "erythema, plaques, scales",
    "incorrect": [
      "erythema, plaques, crusts",
      "erythema, vesicles, scales",
      "erythema, papules, erosions",
      "no erythema, macules and scales"
    ]
  },
  {
    "id": 162,
    "question": "162) Panniculitis is characterized by (which answer is correct)?",
    "correct": "palpable nodules",
    "incorrect": [
      "macules",
      "papules",
      "ulcerations",
      "urticae (wheals)"
    ]
  },
  {
    "id": 163,
    "question": "163) If a young man has a generalized eruption with target lesions on his hands, what would be your best diagnosis (which answer is correct):?",
    "correct": "erythema multiforme",
    "incorrect": [
      "contact dermatitis",
      "bullous pemphigoid",
      "urticaria",
      "pemphigus vulgaris"
    ]
  },
  {
    "id": 164,
    "question": "164) A 35 year-old man presented with multiple urticarial plaques with strong pruritous He reported, sometimes he has swelling on the lips and the tongue, Abdominal pain and dyspnea were also reported You made a diagnosis of urticarial with angioedema The following medications would be an appropriate treatment, which answer is incorrect?",
    "correct": "high dose of systemic antibiotic",
    "incorrect": [
      "systemic steroids",
      "systemic antihistamines",
      "topical corticoids",
      "subcutaneous adrenaline"
    ]
  },
  {
    "id": 165,
    "question": "165) A 35 year-old man presented with multiple urticarial plaques with strong pruritous He reported, sometimes he has swelling on the lips and the tongue, Abdominal pain and dyspnea were also reported You made a diagnosis of urticarial with angioedema The following laboratory examinations would be very helpful for you to find out the cause of the urticarial Which test you would think it doesn't help you much?",
    "correct": "Syphilis serology",
    "incorrect": [
      "Skin prick test",
      "Thyroid function test and antibody",
      "Specific IgE",
      "stools examinations"
    ]
  },
  {
    "id": 166,
    "question": "166) A 60 year-old woman consulted for burning lesion on the lower lip since 3 days The patient was travelling to province which take more than 6 hours We saw group of vesicle on erythematous base and erosion What would be your best diagnosis?",
    "correct": "Herpes simplex",
    "incorrect": [
      "Dermatitis herpetiformis",
      "Herpes gestationis",
      "Varicella",
      "Zoster"
    ]
  },
  {
    "id": 167,
    "question": "167) A 7 year-old boy brought to you for skin lesion around the nose and on the ears Those lesion are started on the ears with itching and small vesicle confluence to plaques We saw multiple erosions and plaques with honey-yellow crust on perinasal areas What would be your appropriate diagnosis?",
    "correct": "Impetigo",
    "incorrect": [
      "Tinea faciei",
      "Lupus erythematosus",
      "Herpes simplex",
      "Varicella"
    ]
  },
  {
    "id": 168,
    "question": "168) A 10 year-old boy brought to the Department of pediatricdermatology for high fever, vomiting, weakness (sleeping all the time) and skin rashes since 3 days We saw purpura and ecchymosis which are with central necrosis and mostly located on the trunk, but axillary area and limbs was also affected What would be your best diagnosis?",
    "correct": "Meningococcemia",
    "incorrect": [
      "Scorbut",
      "Idiopathic thrombocytopenic purpura",
      "Leukocytoclastic vasculitis",
      "Dengue fever"
    ]
  },
  {
    "id": 169,
    "question": "169) What kind of skin lesion you see in the picture?",
    "image": "https://raw.githubusercontent.com/chamroeunchet-blip/des-mcq-s2/refs/heads/main/1.png",
    "correct": "An ulcer",
    "incorrect": [
      "An erosion",
      "A fissuration",
      "An excoriation",
      "A fistule"
    ]
  },
  {
    "id": 170,
    "question": "170) What kind of skin lesion you see in the picture?",
    "image": "https://raw.githubusercontent.com/chamroeunchet-blip/des-mcq-s2/refs/heads/main/2.png",
    "correct": "Pustules",
    "incorrect": [
      "Vesicles",
      "Nodules",
      "Papules",
      "Patches"
    ]
  },
  {
    "id": 171,
    "question": "171) What kind of skin lesion you see in the picture?",
    "image": "https://raw.githubusercontent.com/chamroeunchet-blip/des-mcq-s2/refs/heads/main/3.png",
    "correct": "Patches",
    "incorrect": [
      "Vesicles",
      "Papules",
      "Pustules",
      "Wheal"
    ]
  },
  {
    "id": 172,
    "question": "172) What kind of configuration lesion you see in the picture?",
    "image": "https://raw.githubusercontent.com/chamroeunchet-blip/des-mcq-s2/refs/heads/main/4.png",
    "correct": "Serpiginous",
    "incorrect": [
      "Annular",
      "Reticular",
      "Dermatoma",
      "Target lesion"
    ]
  },
  {
    "id": 173,
    "question": "173) What kind of skin lesion you see in the picture?",
    "image": "https://raw.githubusercontent.com/chamroeunchet-blip/des-mcq-s2/refs/heads/main/5.png",
    "correct": "Purpura",
    "incorrect": [
      "Telangiectasia",
      "Livedo reticularis",
      "Livedo racemosa",
      "Cutis marmorata"
    ]
  },
  {
    "id": 174,
    "question": "174) What kind of configuration lesion you see in the picture?",
    "image": "https://raw.githubusercontent.com/chamroeunchet-blip/des-mcq-s2/refs/heads/main/6.png",
    "correct": "Annular",
    "incorrect": [
      "Reticular",
      "Serpiginous",
      "Dermatoma",
      "Target lesion"
    ]
  },
  {
    "id": 175,
    "question": "175) What kind of skin lesion you see in the picture?",
    "image": "https://raw.githubusercontent.com/chamroeunchet-blip/des-mcq-s2/refs/heads/main/7.png",
    "correct": "Scale",
    "incorrect": [
      "Crust",
      "Scar",
      "Atrophic",
      "Erosion"
    ]
  }
  // សូមបន្តដាក់សំណួរទី 176 នៅខាងក្រោមនេះក្នុងដំណាក់កាលទី ៤ (ដំណាក់កាលបញ្ចប់)...

,
  {
    "id": 176,
    "question": "176) Une jeune femme de 21 ans est hospitalisée pour une douleur du membre inférieur gauche 3 jours après un avortement spontané à 15 semaines d'aménorrhées. L'interrogatoire retrouve un antécédent d'avortement spontané 6 mois avant un épisode de polyarthralgie il y a 1 an traité par antalgiques sans bilan complémentaire. T 37,9° C, PA 130/60 mmHg, Fc 80/min, SpO2 98% en air. L'auscultation cardio-pulmonaire est sans particularités. Mollet gauche inflammatoire et œdématié. Le bilan réalisé avant tout traitement note: GB 3.2 G/L dont 63% de neutrophiles et 37% de lymphocytes; Hb 11g/dL; plaquettes 120 G/L, TCA 84 (témoin 32); TP 98%. Quelle est l'hypothèse diagnostique la plus probable ?",
    "correct": "Thrombophlébite compliquant un syndrome des antiphospholipides",
    "incorrect": [
      "Thrombophlébite compliquant un avortement spontané",
      "Thrombophlébite compliquée d'une embolie pulmonaire",
      "Thrombophlébite compliquant un lupus érythémateux aigu disséminé",
      "Avortement spontané compliqué d'un érysipèle"
    ]
  },
  {
    "id": 177,
    "question": "177) Une patiente de 62 ans est hospitalisée pour AEG fébrile depuis 3 mois. Depuis 6 mois elle a perdu 10 kg. Vous notez un purpura des 2 membres inférieurs infiltré et un souffle systolique aortique. T 37,9° C, PA 190/90 mmHg, FC 90/min, RR 22/min. SpO2 98% en air. L'auscultation cardio-pulmonaire est sans particularités. Le bilan réalisé avant tout traitement note: VS 72, CRP 150, GB 12,4 G/L dont 80% de neutrophiles; Hb 11g/dL; plaquettes 180 G/L, Bilan hépatique normal; créatinine 150 mcmol/l, urée 0,52 g/l; BU protéine ++, hématies +++ nitrites 0. La radio de thorax est normale. Vous suspectez une polyartérite noueuse mais vous voulez éliminer un diagnostic différentiel en urgence, lequel plus précisément ?",
    "correct": "Endocardite infectieuse subaiguë",
    "incorrect": [
      "Glomerulonephrite paranéoplasique",
      "Myxome de l'oreillette gauche",
      "Embolies de cholestérol",
      "Lupus érythémateux aiguë"
    ]
  },
  {
    "id": 178,
    "question": "178) Chez cette patiente le diagnostic de PAN est fortement suspecté avec en plus à l'examen neurologique des paresthésies du pied droit suspectes de mononévrite. Le bilan biologique est en faveur d'une hépatite B chronique active. Quel critère de gravité de PAN menace le pronostic vital à court-terme ?",
    "correct": "Insuffisance rénale aiguë",
    "incorrect": [
      "Perte de poids > 4 kg",
      "Mononeuropathie",
      "Hypertension artérielle",
      "Hyperéosinophilie"
    ]
  },
  {
    "id": 179,
    "question": "179) Une jeune femme de 27 ans sans antécédents personnels ni familiaux est hospitalisée pour une fièvre à 38°C intermittente depuis 1 mois, pas d'étiologie retrouvée à l'examen, sans amélioration après une antibiothérapie probabiliste par amoxicilline dans l'hypothèse d'une infection urinaire. Le bilan biologique montre GB 3 G/L avec 50% de neutrophiles et 50% de lymphocytes, Hb 11g/dL; plaquettes 90 G/L. Quel examen complémentaire vous paraît le plus utile en 1ère intension à ce stade ?",
    "correct": "Anticorps anti-VIH en ELISA",
    "incorrect": [
      "Anticorps anti-nucléaires de type ACAN en IFI",
      "Anticorps anti-nucléaires de type ACAN en ELISA",
      "Anticorps anti-DNA natifs en ELISA",
      "Anticorps anti-mycoplasme en ELISA"
    ]
  },
  {
    "id": 180,
    "question": "180) Une jeune femme de 32 ans aux antécédents personnels de vitiligo, et familial d'Hypothyroidie est hospitalisée pour une fièvre à 38°C intermittente depuis 1 mois, polyarthralgie sas polyarthrite à l'examen. Le bilan biologique montre GB 3 G/L avec 80% de neutrophiles et 20% de lymphocytes, Hb 11g/dL; plaquettes 90 G/L. Bilirubine toltale 30 dont 20 de libre. Quel examen complémentaire vous paraît le plus utile en 1ère intension à ce stade ?",
    "correct": "Anticorps anti-nucléaires de type ACAN en IFI",
    "incorrect": [
      "Anticorps anti-VIH en ELISA",
      "Anticorps anti-nucléaires de type ACAN en ELISA",
      "Anticorps anti-DNA natifs en ELISA",
      "Anticorps anti-mycoplasme en ELISA"
    ]
  },
  {
    "id": 181,
    "question": "181) Une jeune femme de 37 ans aux antécédents de lupus consulte pour une récidive par éruption cutanée de la face et polyarthrite. Vous examinez son ordonnance ci-dessous. Parmi les classes médicamenteuses et molécules qu'elle prend, quelle est la plus probablement responsable de lupus induit?",
    "correct": "Antiépileptique : cabamazépine",
    "incorrect": [
      "Antihypertenseur: inhibiteur calcique",
      "Contraception: microprogestatif",
      "Antituberculeux: rifampicine",
      "Immunosuppresseur : plaquenil"
    ]
  },
  {
    "id": 182,
    "question": "182) Un patient de 63 ans est diagnostiqué pour une vascularite giganto-cellulaire de Horton et mis sous corticoïdes à la posologie de 1 mg/kg. Il a des antécédents de diabète non-insulinodépendant depuis 10 ans et de HTA; il a pour traitement régulier DAONIL et TRIATEC. A quelle complication aiguë est-il le plus à risque pendant le premier mois de traitement ?",
    "correct": "Hyperglycémie",
    "incorrect": [
      "Hypertenstion",
      "Hyperkaliémie",
      "Hypersomnie",
      "hypernatrémie"
    ]
  },
  {
    "id": 183,
    "question": "183) Vous recevez en consultation de médecine interne Mlle R, 27 ans, venant de la province Preah Vihea. Elle est adressée par son médecin traitant pour suspicion de lupus érythémateux disséminé. Elle a un antécédent de thyroïdite de Hashimoto et une fracture du poignet gauche. Elle n'a pas d'antécédents gynécologiques et n'a pas d'allergie. Elle prend pour traitement LEVOTHYROX 1/jour et une contraception œstro-progestative. Elle ne fume pas et ne boit pas. Elle se plaint de polyarthralgies matinales des poignets et des doigts, une photosensibilité et une toux irritative depuis 3 semaines. L'examen cutané retrouve un érythème malaire typique en ailes de papillon. Pas de signes d'arthrite nets. Matité basale pulmonaire droite et diminution du murmure vésiculaire en bas droite. Auscultation cardiaque normale. T: 37.3° C, PA: 130/60 mmHg, FC: 100/min, FR: 24/min. D'après la classification << ARA >>, Combien de critères cliniques de lupus retenez-vous ?",
    "correct": "3",
    "incorrect": [
      "4",
      "5",
      "6",
      "7"
    ]
  },
  {
    "id": 184,
    "question": "184) Vous recevez en consultation de médecine interne Mlle R, 27 ans, venant de la province Preah Vihea. Elle est adressée par son médecin traitant pour suspicion de lupus érythémateux disséminé. Elle a un antécédent de thyroïdite de Hashimoto et une fracture du poignet gauche. Elle n'a pas d'antécédents gynécologiques et n'a pas d'allergie. Elle prend pour traitement LEVOTHYROX 1/jour et une contraception œstro-progestative. Elle ne fume pas et ne boit pas. Elle se plaint de polyarthralgies matinales des poignets et des doigts, une photosensibilité et une toux irritative depuis 3 semaines. L'examen cutané retrouve un érythème malaire typique en ailes de papillon. Pas de signes d'arthrite nets. Matité basale pulmonaire droite et diminution du murmure vésiculaire en bas droite. Auscultation cardiaque normale. T: 37.3° C, PA: 130/60 mmHg, FC: 100/min, FR: 24/min. Vous avez prescrit un bilan biologique dont voici les résultats. Hb 11g/dl, GB 3.5G/L dont 80% de PNN; Plaquettes 450 G/L. Na 142, K 3,5; Chlore 110; Bicarbonates 24; Créat 70 mcmol/l; CRP 10. Bilan hépatique normal. Bilan de coagulation normal. D'après la classification << ARA >>, Combien de critère(s) biologique(s) de lupus retenez-vous ?",
    "correct": "1",
    "incorrect": [
      "2",
      "3",
      "4"
    ]
  },
  {
    "id": 185,
    "question": "185) Vous recevez en consultation de médecine interne Mlle R, 27 ans, venant de la province Preah Vihea. Elle est adressée par son médecin traitant pour suspicion de lupus érythémateux disséminé. Elle a un antécédent de thyroïdite de Hashimoto et une fracture du poignet gauche. Elle n'a pas d'antécédents gynécologiques et n'a pas d'allergie. Elle prend pour traitement LEVOTHYROX 1/jour et une contraception œstro-progestative. Elle ne fume pas et ne boit pas. Elle se plaint de polyarthralgies matinales des poignets et des doigts, une photosensibilité et une toux irritative depuis 3 semaines. L'examen cutané retrouve un érythème malaire typique en ailes de papillon. Pas de signes d'arthrite nets. Matité basale pulmonaire droite et diminution du murmure vésiculaire en bas droite. Auscultation cardiaque normale. T: 37.3° C, PA: 130/60 mmHg, FC: 100/min, FR: 24/min. Quel examen biologique d'auto-immunité le plus spécifique choisissez-vous?",
    "correct": "Anticorps anti-DNA natifs",
    "incorrect": [
      "Anticorps anti nucléaires (ACAN) en IFI",
      "Anticorps anti-cardiolipides",
      "Anticorps anti- Scl-70",
      "Anticorps anti-phospholipides"
    ]
  },
  {
    "id": 186,
    "question": "186) Vous recevez en consultation de médecine interne Mlle R, 27 ans, venant de la province Preah Vihea. Elle est adressée par son médecin traitant pour suspicion de lupus érythémateux disséminé. Elle a un antécédent de thyroïdite de Hashimoto et une fracture du poignet gauche. Elle n'a pas d'antécédents gynécologiques et n'a pas d'allergie. Elle prend pour traitement LEVOTHYROX 1/jour et une contraception œstro-progestative. Elle ne fume pas et ne boit pas. Elle se plaint de polyarthralgies matinales des poignets et des doigts, une photosensibilité et une toux irritative depuis 3 semaines. L'examen cutané retrouve un érythème malaire typique en ailes de papillon. Pas de signes d'arthrite nets. Matité basale pulmonaire droite et diminution du murmure vésiculaire en bas droite. Auscultation cardiaque normale. T: 37.3° C, PA: 130/60 mmHg, FC: 100/min, FR: 24/min. Quel est le diagnostique étiologique que vous évoquez à l'atteinte pulmonaire ?",
    "correct": "Pleurésie lupique",
    "incorrect": [
      "Embolie pulmonaire",
      "Fibrose pulmonaire",
      "Hypertension artérielle pulmonaire",
      "Hémorragie intra-alvéolaire"
    ]
  },
  {
    "id": 187,
    "question": "187) Vous recevez en consultation de médecine interne Mlle R, 27 ans, venant de la province Preah Vihea. Elle est adressée par son médecin traitant pour suspicion de lupus érythémateux disséminé. Elle a un antécédent de thyroïdite de Hashimoto et une fracture du poignet gauche. Elle n'a pas d'antécédents gynécologiques et n'a pas d'allergie. Elle prend pour traitement LEVOTHYROX 1/jour et une contraception œstro-progestative. Elle ne fume pas et ne boit pas. Elle se plaint de polyarthralgies matinales des poignets et des doigts, une photosensibilité et une toux irritative depuis 3 semaines. L'examen cutané retrouve un érythème malaire typique en ailes de papillon. Pas de signes d'arthrite nets. Matité basale pulmonaire droite et diminution du murmure vésiculaire en bas droite. Auscultation cardiaque normale. T: 37.3° C, PA: 130/60 mmHg, FC: 100/min, FR: 24/min Le diagnostic de Lupus est affirmé sur les critères de l'ARA, y compris un bilan d'auto-immunité en faveur. Vous allez prescrire un traitement par corticoïdes et Hydroxychloroquine (Plaquenil). Quel bilan pré-thérapeutique prescrivez-vous ?",
    "correct": "Examen fond d'œil",
    "incorrect": [
      "Radiographie pulmonaire",
      "Fonction rénale",
      "Fonction hépatique",
      "Bilan infectieux"
    ]
  },
  {
    "id": 188,
    "question": "188) L'état de la patiente s'améliore sous traitement : les douleurs articulaires et le tableau thoracique disparaissent, ce qui vous permet d'arrêter rapidement la corticothérapie. Elle poursuite le Plaquenil régulièrement. Vous la revoyez en urgence 1 an après pour un tableau de douleurs diffuses et frissons depuis 1 semaine, mal calmé par du paracétamol (3g/j). elle se plaint aussi de dyspnée et d'épistaxis depuis 3 jours. Elle a voyagé toute la nuit depuis son domicile, et quand vous la voyez à Phnom Penh le matin: T: 37,3° C, PA 120/70, FC 120/min régulier, SpO2 98% en air, FR 26/min Pâleur et subictère. Auscultation cardio-pulmonaire normale. Epistaxis antérieur sans lésion ORL évidente. Examen articulaire sans anomalie. L'examen abdominal retrouve une splénomégalie sans hépatomégalie. Quelle est votre hypothèse diagnostique no1?",
    "correct": "Anémie hémolytique auto-immune",
    "incorrect": [
      "Purpura thrombopénique auto-immune",
      "Hémorragie Digestive",
      "Accès palustre",
      "CIVD"
    ]
  },
  {
    "id": 189,
    "question": "189) L'état de la patiente s'améliore sous traitement : les douleurs articulaires et le tableau thoracique disparaissent, ce qui vous permet d'arrêter rapidement la corticothérapie. Elle poursuite le Plaquenil régulièrement. Vous la revoyez en urgence 1 an après pour un tableau de douleurs diffuses et frissons depuis 1 semaine, mal calmé par du paracétamol (3g/j). elle se plaint aussi de dyspnée et d'épistaxis depuis 3 jours. Elle a voyagé toute la nuit depuis son domicile, et quand vous la voyez à Phnom Penh le matin: T: 37,3° C, PA 120/70, FC 120/min régulier, SpO2 98% en air, FR 26/min. Pâleur et subictère. Auscultation cardio-pulmonaire normale. Epistaxis antérieur sans lésion ORL évidente. Examen articulaire sans anomalie. L'examen abdominal retrouve une splénomégalie sans hépatomégalie. Quel examen biologique réalisez-vous en urgence en faveur de votre hypothèse no1 ?",
    "correct": "NFS, réticulocyte, Haptoglobine",
    "incorrect": [
      "Plaquettes",
      "Test Paludisme",
      "Bilan de coagulation: TP, TCA",
      "EPS"
    ]
  },
  {
    "id": 190,
    "question": "190) L'état de la patiente s'améliore sous traitement: les douleurs articulaires et le tableau thoracique disparaissent, ce qui vous permet d'arrêter rapidement la corticothérapie. Elle poursuite le Plaquenil régulièrement. Vous la revoyez en urgence 1 an après pour un tableau de douleurs diffuses et frissons depuis 1 semaine, mal calmé par du paracétamol (3g/j). elle se plaint aussi de dyspnée et d'épistaxis depuis 3 jours. Elle a voyagé toute la nuit depuis son domicile, et quand vous la voyez à Phnom Penh le matin: T: 37,3° C, PA 120/70, FC 120/min régulier, SpO2 98% en air, FR 26/min Pâleur et subictère. Auscultation cardio-pulmonaire normale. Epistaxis antérieur sans lésion ORL évidente. Examen articulaire sans anomalie. L'examen abdominal retrouve une splénomégalie sans hépatomégalie. Quel est le principe votre traitement en urgence ?",
    "correct": "Corticothérapie forte dose",
    "incorrect": [
      "Splénectomie",
      "Anti-TNF alpha",
      "Transfusion",
      "Plasma cytaphérèse"
    ]
  },
  {
    "id": 191,
    "question": "191) What is primary prevention in cancer?",
    "correct": "To prevent individuals from exposing to risk factors of cancers",
    "incorrect": [
      "To protect individuals from having cancer diseases",
      "To cure the individuals from the early stage of diseases",
      "To prevent the individuals from developing a pre-cancerous lesion to a cancer",
      "To cure a primary cancer disease thus the disease will be prevented"
    ]
  },
  {
    "id": 192,
    "question": "192) What is secondary prevention in cancer?",
    "correct": "To prevent the individuals from developing a pre-cancerous lesion to a cancer by screening methods",
    "incorrect": [
      "To protect individuals from having cancer diseases",
      "To screen individuals from primary metastasis to secondary metastasis of cancer",
      "To prevent individuals from exposing to risk factors of cancers",
      "To cure individuals from primary cancer disease thus the disease will be prevented"
    ]
  },
  {
    "id": 193,
    "question": "193) What is tertiary prevention of cancer?",
    "correct": "To take multi-disciplinary approach to make curative intent for individuals",
    "incorrect": [
      "To protect individuals from having cancer diseases",
      "To screen individuals from primary metastasis to secondary metastasis of cancer",
      "To prevent individuals from exposing to risk factors of cancers",
      "To prevent the individuals from developing a pre-cancerous lesion to a cancer"
    ]
  },
  {
    "id": 194,
    "question": "194) If grouped, what are the major risk factors of cancers. Please choose the best answer?",
    "correct": "Genetic factors and Environmental risk factors",
    "incorrect": [
      "Nutrition, Environment, Genetic risk factors",
      "Modifiable and non-modifiable risk factors",
      "Auto-immune and non self risk factors",
      "Genetic mutation, nutrition risk factors"
    ]
  },
  {
    "id": 195,
    "question": "195) What is correct answer regarding to the risk factors of colon cancer?",
    "correct": "Lynch syndrome (HNPCC), Familial Polyposis, Non healthy Diet, Tobacco, Alcohol",
    "incorrect": [
      "Pollution, diet, BRCA1 mutation",
      "Lynch syndrome (HNPCC), Non-healthy diet, radiation exposure",
      "BRCA1-2 mutation, radiation exposure",
      "Pollution, Non-healthy diet, Tobacco"
    ]
  },
  {
    "id": 196,
    "question": "196) Regarding public health measure for cancer screening, there are two main major measures to be considered for making the program, please choose the best answer.?",
    "correct": "Opportunistic vs Population-based screening",
    "incorrect": [
      "Individual screening vs community-based screening",
      "Public vs private health care centers screening",
      "Hospital based vs Community based screening",
      "Individual based vs hospital based screening"
    ]
  },
  {
    "id": 197,
    "question": "197) What are the criteria to take in account for making the decision to choose a screening program?",
    "correct": "Important of disease, resources, impact on disease outcomes, cost-effectiveness, Consequences",
    "incorrect": [
      "Important disease, Resource available, Impact on disease outcomes, funding, Cost-effectiveness",
      "Funding, Human resource, sustainability, cost-effectiveness, important of disease",
      "Important of disease, funding, cost-effectiveness, consequence",
      "Cost-effectiveness, resources, impact, funding, sustanability"
    ]
  },
  {
    "id": 198,
    "question": "198) What is sensitivity of a test?",
    "correct": "Ability of the test to identify positive results. Proportion of actual positives which are correctly identified as such",
    "incorrect": [
      "The probability to have cancer following a positive test result. Proportion of positive test results which are TRUE POSITIVE",
      "Ability of the test to identify negative results. Proportion of negatives which are correctly identified",
      "The probability and ability of the test to identify negative results.",
      "The probability to be healthy following a negative test result. Proportion of negative test results which are TRUE NEGATIVE"
    ]
  },
  {
    "id": 199,
    "question": "199) What is specificity of a test?",
    "correct": "Ability of the test to identify negative results. Proportion of negatives which are correctly identified",
    "incorrect": [
      "The probability to have cancer following a positive test result. Proportion of positive test results which are TRUE POSITIVE",
      "The probability and ability of the test to identify negative results.",
      "The probability to be healthy following a negative test result. Proportion of negative test results which are TRUE NEGATIVE",
      "Ability of the test to identify positive results. Proportion of actual positives which are correctly identified as such"
    ]
  },
  {
    "id": 200,
    "question": "200) What is Positive predictive value?",
    "correct": "The probability to have cancer following a positive test result. Proportion of positive test results which are TRUE POSITIVE",
    "incorrect": [
      "Ability of the test to identify negative results. Proportion of negatives which are correctly identified",
      "The probability and ability of the test to identify negative results.",
      "The probability to be healthy following a negative test result. Proportion of negative test results which are TRUE NEGATIVE",
      "Ability of the test to identify positive results. Proportion of actual positives which are correctly identified as such"
    ]
  },
  {
    "id": 201,
    "question": "201) What is Negative predictive value?",
    "correct": "The probability to be healthy following a negative test result. Proportion of negative test results which are TRUE NEGATIVE",
    "incorrect": [
      "The probability to have cancer following a positive test result. Proportion of positive test results which are TRUE POSITIVE",
      "Ability of the test to identify negative results. Proportion of negatives which are correctly identified",
      "The probability and ability of the test to identify negative results.",
      "Ability of the test to identify positive results. Proportion of actual positives which are correctly identified as such"
    ]
  },
  {
    "id": 202,
    "question": "202) What is a best answer regarding primary and secondary prevention of Cervical cancer?",
    "correct": "Vaccination of bivalent HPV can prevent cervical cancer up to 80%",
    "incorrect": [
      "It is alternative to do a screening test after Vaccination",
      "Women up to 35 years old is systematically recommended to do screening test",
      "Screening can be done 5 years if negative on PAP smear",
      "Vaccination is also mandatory for married women"
    ]
  },
  {
    "id": 203,
    "question": "203) What is a best answer regarding primary and secondary Hepato-Cellular Carcinoma?",
    "correct": "Currently, there is a national program (Cambodia) for primary prevention on HCC, it is the vaccination of hepatitis (B)",
    "incorrect": [
      "Hepatic ultrasound is the best method to detect early HCC disease",
      "The best choice for public early detection of HCC (secondary prevention) is to have a hepatic MRI with contrast",
      "Detection of Alpha-foeto-protein cancer be an effective way to find HCC at early stage",
      "Alpha-Foeto-protein and hepatic ultrasound must be done every month for cirrhotic patients"
    ]
  },
  {
    "id": 204,
    "question": "204) What is the best answer regarding primary and secondary prevention of colon cancers?",
    "correct": "FOBT can reduce mortality rate of colorectal cancer up to 30%",
    "incorrect": [
      "The effective method to reduce colon cancer is to have an effective primary prevention by suppressing risk factors",
      "Colonoscopy can reduce incidence of colorectal cancer up to 60%",
      "FOBT can reduce incidence of colorectal cancer up to 50%",
      "Colonoscopy can reduce mortality rate of colorectal cancer up to 60%"
    ]
  },
  {
    "id": 205,
    "question": "205) What is the best answer regarding primary and secondary prevention of lung cancer?",
    "correct": "Public health measure to reduce the consumption of tobacco would be feasible to reduce lung cancer incidence",
    "incorrect": [
      "PET Scan is the best public screening test for early detection of lung cancer",
      "Chest-X ray could be the best choice for early detection of lung cancer",
      "The only best way to detect lung cancer at early stage is to have a health check-up with bronchoscopy",
      "At least Thoracic high sensitivity CAT Scan will help to reduce lung cancer incidence"
    ]
  },
  {
    "id": 206,
    "question": "206) M. S DR âgé de 75 ans, vient vous voir en consultation pour la douleur lombaire très intense avec un déficit sensitive et motrice des 2 membres inférieurs, une constipation depuis 7 jours. Il est en cours d'un traitement hormonal pour son cancer de la prostate découverte depuis 7 mois. Quel est votre diagnostic ?",
    "correct": "Syndrome de compression médullaire",
    "incorrect": [
      "Calcul rénal.",
      "Effets indésirables de traitement hormonal.",
      "Ostéophyte.",
      "Pyélonéphrite Aiguë."
    ]
  },
  {
    "id": 207,
    "question": "207) En cas d'un syndrome de compression médullaire par une métastase osseuse suit à un IRM rachidienne, En cas de la présence d'un signe de l'épidurite, voulez-vous ajouter quel médicament de plus ?",
    "correct": "Corticoïdes.",
    "incorrect": [
      "Paracétamol.",
      "Aspirine.",
      "Ibuprofène.",
      "Diazépam."
    ]
  },
  {
    "id": 208,
    "question": "208) Dans quel cas la radiothérapie de la colonne rachidienne est indiquée dans le syndrome de compression médullaire compliqué par un cancer de la prostate ?",
    "correct": "Après l'intervention chirurgicale.",
    "incorrect": [
      "Le traitement chirurgical est possible.",
      "L'apparition du déficit neurologique dans les 48 premières heures.",
      "L'apparition du déficit neurologique dans les 24 premières heures.",
      "L'apparition du déficit neurologique dans les 72 premières heures."
    ]
  },
  {
    "id": 209,
    "question": "209) Dans certain cancer, un syndrome de lyse tumorale apparait?",
    "correct": "Le plus souvent pendant la chimiothérapie ou dans les jours qui suivent (entre 1 et 5 jours).",
    "incorrect": [
      "2 semaines après le traitement par la chimiothérapie.",
      "Quelque mois plus tard après avoir finis le traitement.",
      "Lorsqu'il y a des sites métastatiques multiples.",
      "3 semaines après le traitement par la chimiothérapie."
    ]
  },
  {
    "id": 210,
    "question": "210) Qu'est-ce qu'on voit à la radiographie thoracique dans un syndrome cave supérieur compliqué par une tumeur?",
    "correct": "Elargissement du médiastin.",
    "incorrect": [
      "Opacité micronodulaire.",
      "Encombrement des sinus costo diaphragmatique.",
      "Epaississement bronchique.",
      "Opacité retrouvé surtout dans l'apex du poumon droite."
    ]
  },
  {
    "id": 211,
    "question": "211) Comment traiter une thrombose diagnostiquée chez un patient cancéreux ?",
    "correct": "Héparine Bas Poids Moléculaire 200 UI/kg/j jusqu'à une amélioration.",
    "incorrect": [
      "Commencer tout d'abord pas Aspirine.",
      "Héparine Bas Poids Moléculaire 200 UI/kg/j (en 1 ou 2 injections SC). Puis Anticoagulant orale SINTROM avec INR>2,0 et <3,0",
      "Anticoagulant orale SINTROM avec INR>2,0 et < 3,0 puis Héparine Bas Poids Moléculaire 200 UI/kg/j (en 1 ou 2 injections SC).",
      "Héparine Bas Poids Moléculaire 400 UI/kg/j jusqu'à une amélioration."
    ]
  },
  {
    "id": 212,
    "question": "212) Concernant le critère de la gravité de la neutropénie fébrile, le taux des Polynucléaires neutrophiles (≤500-<1000/mm3) est classé dans quel grade de l'OMS?",
    "correct": "Grade 3",
    "incorrect": [
      "Normal",
      "Grade 1",
      "Grade 2",
      "Grade 4"
    ]
  },
  {
    "id": 213,
    "question": "213) Quel est la première question urgente pourra être posé au patient dans le cas d'une suspicion de la neutropénie fébrile suite à une chimiothérapie d'un cancer?",
    "correct": "(A) En cas de neutropénie grade 3 ou 4: Le malade est-il fébrile. En cas de fièvre: Le malade est-il neutropénique",
    "incorrect": [
      "Vous avez quoi comme le type de cancer",
      "Quelle est le protocole de la chimiothérapie que vous avez reçu",
      "Quand est-ce que vous avez reçu le traitement",
      "Est-ce que c'est la première cure de traitement"
    ]
  },
  {
    "id": 214,
    "question": "214) Quel est le risque principal causer le décès dans la neutropénie fébrile suite à une chimiothérapie d'un cancer?",
    "correct": "Choc septique.",
    "incorrect": [
      "La déshydratation causée par la fièvre.",
      "Choc cardiogénique.",
      "Choc hypovolémique.",
      "Choc anaphylactique."
    ]
  },
  {
    "id": 215,
    "question": "215) Le recours au Facteurs de croissance hématopoïétiques de manière préventive, prophylaxie secondaire, est indiqué dans quel cas ?",
    "correct": "Suite à un épisode de neutropénie fébrile post chimiothérapie.",
    "incorrect": [
      "Dès la première cure da la chimiothérapie.",
      "Avant commencer la chimiothérapie.",
      "S'il y a une demande d'un patient.",
      "Patient à haut risque d'une infection grave."
    ]
  },
  {
    "id": 216,
    "question": "216) L' OMS adefinit paliers trois de la douleur, le paracétamol codéine est classé dans :?",
    "correct": "Palier 2",
    "incorrect": [
      "Palier 1",
      "Palier 3",
      "Anti inflammatoire",
      "Anti pyrétique"
    ]
  },
  {
    "id": 217,
    "question": "217) Quelle est le type de la douleur cancéreux?",
    "correct": "Douleur chronique",
    "incorrect": [
      "Douleur aigue",
      "Douleur post-traumatisme",
      "Douleur pose opératoire",
      "Douleur nocturne"
    ]
  },
  {
    "id": 218,
    "question": "218) Dose équivalente de la morphine par voir oral et sous cutanée?",
    "correct": "Dose oral = Dose SC/2",
    "incorrect": [
      "Dose oral Dose SC/3",
      "Dose oral Dose SC/4",
      "Dose oral Dose SC/5",
      "Dose oral Dose SC"
    ]
  },
  {
    "id": 219,
    "question": "219) Quelle est l' effets indésirables le plus fréquent de la morphine :?",
    "correct": "Constipation",
    "incorrect": [
      "Nausées",
      "Vomissement",
      "Vertige",
      "Somnolence"
    ]
  },
  {
    "id": 220,
    "question": "220) Quelle est la méthode plus simple et couramment pour évaluation la douleur ?",
    "correct": "Auto-évaluation",
    "incorrect": [
      "Hétéro-évaluation",
      "Echelle NCCPC",
      "Echelle GED-DI",
      "Echelle EDINN"
    ]
  },
  {
    "id": 221,
    "question": "221) Une dame de 23ans avec grossesse de 12SA, G1P0A0 ente pour une consultation anté-natale. Un hémogramme demandé de façon systématique retrouve des globules rouges à 4000.000/mm3, une hémoglobine à 9g/dl, Ht à 28%, VGM à 70fl, CCMH à 30%, GB à 8000/mm3, plaquettes à 400 000/mm3. Vous êtes interne au service d'hématologie et vous êtes invité(e) pour donner vos avis concernant cette anomalie. Comment interprétez-vous cet hémogramme?",
    "correct": "Une anémie hypochrome michrocytaire avec la taux de plaquette et de GB normale.",
    "incorrect": [
      "Une anémie hypochrome microcytaire avec leucopénie et thrombocytose.",
      "Une anémie normochrome normocytaire avec la taux de plaquettes et GB dans la limite normale.",
      "Une anémie normochrome macrocytaire avec thrombopénie et leucopénie.",
      "Aucune réponse juste."
    ]
  },
  {
    "id": 222,
    "question": "222) Une dame de 23ans avec grossesse de 12SA, G1P0A0 ente pour une consultation anté-natale. Un hémogramme demandé de façon systématique retrouve des globules rouges à 4000.000/mm3 une hémoglobine à 9g/dl, Ht à 28%, VGM à 70fl, CCMH à 30%, GB à 8000/mm3, plaquettes à 400 000/mm3. Vous êtes interne au service d'hématologie et vous êtes invité(e) pour donner vos avis concernant cette anomalie. Quels hypothèses de diagnostiques pensez-vous?",
    "correct": "Une thalassémie ou carence en fer",
    "incorrect": [
      "Une anémie hémolytique Auto-immune",
      "Une anémie réfractaire",
      "Une anémie par carence en vitamine B12",
      "Leucémie Aigue"
    ]
  },
  {
    "id": 223,
    "question": "223) Une dame de 23ans avec grossesse de 12SA, G1P0A0 ente pour une consultation anté-natale. Un hémogramme demandé de façon systématique retrouve des globules rouges à 4000.000/mm3, une hémoglobine à 9g/dl Ht à 28%, VGM à 70fl, CCMH à 30%, GB à 8000/mm3, plaquettes à 400 000/mm3. Vous êtes interne au service d'hématologie et vous êtes invité(e) pour donner vos avis concernant cette anomalie. A l'interrogatoire, elle est une seule enfant dans la famille. Son père et sa mère sont en bonne santé. Elle n'a aucun signe hémorragique. A l'examen clinique, vous trouvez une splénomégalie de 2cm sous rebord costale gauche sans autre anomalie. La TA 110/80 mmHg, FC 86/mm RR 20/mn. Quel est votre prise en charge?",
    "correct": "Bilan paraclinique pour trouver la cause de son anémie.",
    "incorrect": [
      "La transfusion en urgence",
      "Augmentation de la dose de fer qu'elle prend pour sa grossesse",
      "Suplémentation vitaminique",
      "Interruption de la grossesse"
    ]
  },
  {
    "id": 224,
    "question": "224) Une dame de 23ans avec grossesse de 12SA, G1P0A0 ente pour une consultation anté-natale. Un hémogramme demandé de façon systématique retrouve des globules rouges à 4000.000/mm3, une hémoglobine à 9g/dl Ht à 28%, VGM à 70fl, CCMH à 30%, GB à 8000/mm3., plaquettes à 400 000/mm3. Vous êtes interne au service d'hématologie et vous êtes invité(e) pour donner vos avis concernant cette anomalie. Vous demandez d'ajouter le taux de réticulocyte et un électrophorese des hémoglobines. Le taux de Réticulocyte est à 4%. L'électrophorese des Hb: - Hb A: 40% - Hb A2: 15% - Hb F: 20% - Hb E: 25% Quel est la cause de son anémie?",
    "correct": "Beta/E thalassémie",
    "incorrect": [
      "Beta thalassémie majeur",
      "Beta thalassémie mineur",
      "Alpha thalassémie modérée avec délétion de 3 genes.",
      "Aucune réponse correcte"
    ]
  },
  {
    "id": 225,
    "question": "225) Une dame de 23ans avec grossesse de 12SA, G1P0A0 ente pour une consultation anté-natale. Un hémogramme demandé de façon systématique retrouve des globules rouges à 4000.000/mm3 une hémoglobine à 9g/dl, Ht à 28%, VGM à 70fl, CCMH à 30%, GB à 8000/mm3, plaquettes à 400 000/mm3. Vous êtes interne au service d'hématologie et vous êtes invité(e) pour donner vos avis concernant cette anomalie. Vous annoncez le diagnostique au patiente et sa famille. Pour donner le conseil génétique, vous demandez à son mari une électrophorese des Hb qui est tout à fait normale. Comment définir le risque de ses enfants?",
    "correct": "50% de beta thalassémie mineur et 50% d'hémoglobinopathie E heterozygote",
    "incorrect": [
      "25% de beta thalassémie majeur, 75% normale",
      "25% d'alfa thalassémie silencieuse, 75% normale",
      "50% de beta thalassémie mineur et 50% normale",
      "Pas de réponse correcte"
    ]
  },
  {
    "id": 226,
    "question": "226) Une jeune femme de 18 ans vient consulter son médecin traitant pour une fatigue depuis un mois. L'examen clinique retrouve des petites adénopathies cervicales, axillaires et inguinales. L'hémogramme demandé montre les résultats suivants : Hématies: 3,8 T/L Leucocytes: 23 G/L, Hémoglobine: 120 g/l PN 31%, Hématocrite: 36% PE: 0%, V.G.M.: 92 fl PB: 0%, C.C.M.H. 33% Lymp.: 65%, Mono.: 4% Plaquettes: 135 G/L, Interprétez cet hémogramme:?",
    "correct": "Hyperleucocytose, thrombopénie",
    "incorrect": [
      "Anémie normocytaire Normochrome",
      "Bicytopénie",
      "Hyperleucocytose",
      "Hémogramme Normale"
    ]
  },
  {
    "id": 227,
    "question": "227) Une jeune femme de 18 ans vient consulter son médecin traitant pour une fatigue depuis un mois. L'examen clinique retrouve des petites adénopathies cervicales, axillaires et inguinales. L'hémogramme demandé montre les résultats suivants: Hématies: 3,8 T/L Leucocytes: 23 G/L, Hémoglobine: 120 g/l PN: 31%, Hématocrite: 36% PE: 0%, V.G.M.: 92 fl PB: 0%, C.C.M.H. 33% Lymp.: 65% Mono.: 4% Plaquettes: 135 G/L. Quels sont les diagnostics à envisager?",
    "correct": "Infection",
    "incorrect": [
      "Aplasie médullaire",
      "Leucémie Aigue",
      "PTI",
      "Leucémie chronique"
    ]
  },
  {
    "id": 228,
    "question": "228) Une jeune femme de 18 ans vient consulter son médecin traitant pour une fatigue depuis un mois. L'examen clinique retrouve des petites adénopathies cervicales, axillaires et inguinales. L'hémogramme demandé montre les résultats suivants: Hématies: 3,8 T/L Leucocytes: 23 G/L, Hémoglobine: 120 g/l PN: 31%, Hématocrite: 36% PE: 0%, V.G.M.: 92 fl PB: 0%, C.C.M.H. 33% Lymp.: 65%, Mono.: 4%, Plaquettes: 135 G/L. Quels examens complémentaires allez-vous demander ?",
    "correct": "Examen ORL + marqueurs infectieux",
    "incorrect": [
      "Myéllogramme",
      "Auto-anticorps",
      "TDM Thoraco-abomino-pélvienne",
      "Ponction ganglion obligatoire"
    ]
  },
  {
    "id": 229,
    "question": "229) Un homme de 30 ans, sans antécédent médical, consulte pour une asthénie modérée et une sensation de gêne post prandiale dans l'hypochondre gauche. Votre examen révèle une splénomégalie isolée, débordant le grill costal de 4 cm. Hématies: 4,8 T/L Leucocytes: 80 G/L, Hémoglobine: 140 g/l PN: 70%, Hématocrite: 43% PE: 0%, V.G.M.: 90 fl PB: 0%, C.C.M.H. 33% Lymp.: 3%, Mono.: 1%, Plaquettes: 550 G/L Myéloblastes: 2%, Promyélocytes 5% Myélocytes: 9% V.S. 8 mm/1h Métamyélo.: 10%. Quel est le diagnostic le plus vraisemblable ?",
    "correct": "Leucémie chronic myéloblastique",
    "incorrect": [
      "Leucémie aigue",
      "Leucémie chronic Lymphoblastique",
      "Thrombocytose Essentielle",
      "Infection Bactérienne"
    ]
  },
  {
    "id": 230,
    "question": "230) Un homme de 30 ans, sans antécédent médical, consulte pour une asthénie modérée et une sensation de gêne post prandiale dans l'hypochondre gauche. Votre examen révèle une splénomégalie isolée débordant le grill costal de 4 cm. Hématies: 4,8 T/L Leucocytes: 80 G/L, Hémoglobine: 140 g/l PN: 70% Hématocrite: 43% PE: 0% V.G.M.: 90 fl PB: 0%, C.C.M.H. 33% Lymp.: 3%, Mono.: 1% Plaquettes: 550 G/L Myéloblastes: 2%, Promyélocytes 5%, Myélocytes: 9%, V.S. 8 mm/1h, Métamyélo.: 10%. Quels examens faut-il pratiquer ?",
    "correct": "Myélogramme + BCR-abl",
    "incorrect": [
      "TDM abdominopelvienne pour rechercher tumeure de rate",
      "Biopsie Rate",
      "Coloscopie",
      "rechercher parasitoses"
    ]
  }
];

// សម្រាប់ផ្នែកផ្សេងទៀត (អ្នកអាចបន្ថែមសំណួរចូលតាមក្រោយ ឬបែងចែកពី dataMET01 មកដាក់ក៏បាន)
const dataMET02 = [

  {
    "id": 1,
    "question": "1) Under Sub-Decree No. 61, how should a doctor handle a patient's private medical information?",
    "correct": "Keep it confidential unless required by law or consent is given",
    "incorrect": [
      "Disclose it in full if the patient's condition is life-threatening",
      "Submit all patient information to administrative staff for record-sharing",
      "Share it if the family requests it"
    ]
  },
  {
    "id": 2,
    "question": "2) A doctor performs a procedure outside their formal training due to lack of specialists in a rural area. What is the BEST ethical judgment?",
    "correct": "Justifiable only if within competence and necessity",
    "incorrect": [
      "Acceptable if patient consents",
      "Always acceptable in low-resource settings",
      "Always unethical"
    ]
  },
  {
    "id": 3,
    "question": "3) In a busy hospital setting, many doctors routinely provide only brief explanations before procedures due to time constraints. A junior doctor adopts this practice without ensuring that patients fully understand the risks and alternatives. Which statement is the MOST accurate ethical judgment?",
    "correct": "Unethical despite being common, as it compromises valid informed consent",
    "incorrect": [
      "Acceptable because it reflects common practice in the institution",
      "Acceptable if patients do not raise concerns or complaints",
      "Acceptable if the procedure is low risk",
      "Justifiable in high workload settings where efficiency is necessary"
    ]
  },
  {
    "id": 4,
    "question": "4) A doctor is involved in a case of suspected gross negligence resulting in a patient's death at a national hospital. The patient's family raises concerns and is considering further action. What is the MOST appropriate understanding of how the case may be handled?",
    "correct": "The hospital handles the case internally first unless a legal complaint is filed",
    "incorrect": [
      "The Medical Council of Cambodia handles the case first",
      "The case may be handled by the hospital, the Medical Council of Cambodia, and the court at the same time",
      "The case should be referred directly to the court, as it involves a patient death"
    ]
  },
  {
    "id": 5,
    "question": "5) Which of the following best defines medical professionalism?",
    "correct": "Commitment to high standard of behaviors expected by society and patients",
    "incorrect": [
      "The ability to make independent clinical decisions",
      "Strict adherence to institutional policies and clinical guidelines",
      "Possessing medical knowledge, technical and non-technical skills"
    ]
  },
  {
    "id": 6,
    "question": "6) A conscious adult patient is assessed to have decision-making capacity and refuses a recommended life-saving surgery after receiving adequate information. The patient's family strongly disagrees and insists that the surgery should proceed. What is the MOST appropriate action?",
    "correct": "Respect the patient's decision after confirming capacity and ensuring informed refusal",
    "incorrect": [
      "Allow the family to decide, as they will provide ongoing care",
      "Delay the decision and negotiate with the family until agreement is reached",
      "Proceed with surgery in the patient's best interest despite refusal",
      "Seek legal intervention to override the patient's refusal"
    ]
  },
  {
    "id": 7,
    "question": "7) Which of the following is NOT a disciplinary action that the Medical Council of Cambodia may impose under the Royal Decree?",
    "correct": "Mandatory retraining in a specific medical course before resuming clinical duties",
    "incorrect": [
      "Temporary or permanent prohibition from professional practice",
      "A formal letter warning",
      "Deletion of the physician's name from the Medical Council register",
      "Reprimand with record in personal file"
    ]
  },
  {
    "id": 8,
    "question": "8) A patient previously expressed refusal of a recommended surgery during a consultation. The patient is now unconscious and presents in an emergency where the same intervention is immediately required to save life. No family members are present, and no formal documentation of the prior refusal is available. What is the MOST appropriate action?",
    "correct": "Proceed with life-saving treatment under the presumption of implied consent in emergencies",
    "incorrect": [
      "Transfer the patient to another facility for further decision-making",
      "Delay intervention until the patient regains capacity",
      "Wait for family members to provide consent",
      "Respect the prior refusal and withhold treatment"
    ]
  },
  {
    "id": 9,
    "question": "9) In a busy hospital, a patient signs a consent form before surgery but was not properly informed about risks or alternatives. Which statement is MOST accurate?",
    "correct": "Consent is invalid due to lack of information",
    "incorrect": [
      "Consent is valid if the doctor believes it is beneficial",
      "Consent is valid if family agrees",
      "Consent is valid because it is signed"
    ]
  },
  {
    "id": 10,
    "question": "10) A doctor posts a clinical photo on social media showing a patient's condition. The patient's face is blurred, and no name or direct identifiers are included. The patient gave verbal consent during the consultation. The post is framed as raising awareness about a rare disease.",
    "correct": "Ethically permissible only if consent is informed, specific to public sharing, and contextual identification risk is carefully assessed",
    "incorrect": [
      "Unethical because any patient image sharing on social media is inherently inappropriate",
      "Acceptable if the post contributes to general medical awareness",
      "Acceptable if verbal consent was obtained and no direct identifiers are present"
    ]
  },
  {
    "id": 11,
    "question": "11) A patient with severe infection refuses antibiotics despite understanding the risks. The doctor believes treatment is necessary to save the patient. What is the MOST appropriate action?",
    "correct": "Respect refusal after ensuring informed decision",
    "incorrect": [
      "Discharge the patient immediately",
      "Ask family to override patient decision",
      "Administer antibiotics without consent",
      "Transfer to another department"
    ]
  },
  {
    "id": 12,
    "question": "12) A colleague notices that a doctor has developed a medical condition affecting their ability to make safe clinical decisions but continues practicing. What is the most appropriate professional response?",
    "correct": "Raise concern through appropriate channels to protect patient safety",
    "incorrect": [
      "Discuss informally but take no further action",
      "Report directly to police",
      "Ignore the issue to respect colleague autonomy"
    ]
  },
  {
    "id": 13,
    "question": "13) Which of the following scenarios is an example of an ethical dilemma?",
    "correct": "A patient refuses chemotherapy, but their family insists the doctor proceed with treatment.",
    "incorrect": [
      "A physician completes a referral to a specialist as requested by the patient.",
      "A patient requests their medical records and the clinic provides them as required by law.",
      "A nurse notices a patient is in severe pain but has no standing orders for pain relief"
    ]
  },
  {
    "id": 14,
    "question": "14) You see a colleague posting unprofessional content online about patients. What is the MOST appropriate action?",
    "correct": "Privately address the colleague first",
    "incorrect": [
      "Ignore it",
      "Comment on their post",
      "Inform the head of department"
    ]
  },
  {
    "id": 15,
    "question": "15) Virtue ethics focuses on:",
    "correct": "The moral characters of the individual",
    "incorrect": [
      "The consequences of actions",
      "The duties of the healthcare provider",
      "Following institutional policies, clinical protocols and rules"
    ]
  },
  {
    "id": 16,
    "question": "16) Altruism is best demonstrated when a physician:",
    "correct": "Prioritizes the patient's needs, even when it involves personal inconvenience or added burden",
    "incorrect": [
      "Chooses to limit after-hours duties to preserve personal well-being and prevent burnout",
      "Manages each consultation efficiently to maintain productivity and meet institutional targets",
      "Refers complex cases to colleagues to optimize care continuity and reduce potential errors"
    ]
  },
  {
    "id": 17,
    "question": "17) A senior doctor delegates a clinical procedure to a junior colleague who is not trained to perform it. A complication occurs. Who holds primary professional responsibility?",
    "correct": "The senior doctor who delegated the task",
    "incorrect": [
      "The head of department",
      "The junior doctor only",
      "The patient for consenting"
    ]
  },
  {
    "id": 18,
    "question": "18) Which of the following best reflects the attribute of accountability?",
    "correct": "Taking responsibility for one's decisions, actions, and their consequences",
    "incorrect": [
      "Relying on teamwork to handle complex decisions",
      "Prioritizing patient care over documentation when time is limited",
      "Responding to patient complaints"
    ]
  },
  {
    "id": 19,
    "question": "19) A doctor continues to see patients after their health practitioner license has expired, believing renewal is only an administrative formality. What is the most appropriate professional judgment?",
    "correct": "A violation regardless of intent or competence",
    "incorrect": [
      "Acceptable if the doctor is competent",
      "Acceptable if renewal is in process",
      "Acceptable if patients are informed"
    ]
  },
  {
    "id": 20,
    "question": "20) Which of the following is NOT a requirement for obtaining a health practitioner license in Cambodia under the 2016 Law Regulation of Health Practitioners?",
    "correct": "Absence of criminal conviction",
    "incorrect": [
      "Good health (fitness to practice)",
      "Registration with the relevant Health Professional Council",
      "Completion of mandatory continuing professional development (CPD) credits prior to first registration",
      "Recent qualification or recent practice (within the last 5 years)"
    ]
  },
  {
    "id": 21,
    "question": "21) Deontology is best described as:",
    "correct": "Ethics based on duties and moral rules",
    "incorrect": [
      "Ethics based on personal virtues",
      "Ethics based on evidence-based medicine",
      "Ethics based on the greatest benefits for all principle"
    ]
  },
  {
    "id": 22,
    "question": "22) A patient asks about their terminal diagnosis. The family asks the doctor not to tell them. What is the BEST approach?",
    "correct": "Assess patient preference for information",
    "incorrect": [
      "Tell patient everything immediately",
      "Avoid discussion",
      "Follow family request"
    ]
  },
  {
    "id": 23,
    "question": "23) A general practitioner in a rural health center performs a complex surgical procedure outside their certified scope because no specialist is available and the patient's condition is deteriorating. The patient later develops complications. What is the MOST appropriate professional judgment?",
    "correct": "The action may be understandable in context but still requires justification against professional standards and patient safety",
    "incorrect": [
      "The action is justified because of limited resources",
      "The action is acceptable if the doctor had good intentions",
      "The action is acceptable if the patient's family provided consent"
    ]
  },
  {
    "id": 24,
    "question": "24) A doctor who recently graduated has not yet obtained a physician license but begins seeing patients independently in a private clinic, arguing that they are fully trained and competent. What is the most appropriate interpretation under the Law on Regulation of Health Practitioners 2016?",
    "correct": "A violation because both registration and a valid license are required",
    "incorrect": [
      "Acceptable if supervised by a senior doctor",
      "Acceptable if the doctor is clinically competent",
      "Acceptable if patients provide consent"
    ]
  },
  {
    "id": 25,
    "question": "25) Utilitarianism focuses on",
    "correct": "The consequences of actions and maximizing overall good",
    "incorrect": [
      "Developing good character traits",
      "Following rules and obligations",
      "Respecting patient choices"
    ]
  },
  {
    "id": 26,
    "question": "26) An elderly patient with confusion refuses treatment. It is unclear if they understand the situation. What is the BEST next step?",
    "correct": "Assess decision-making capacity",
    "incorrect": [
      "Ignore refusal",
      "Respect refusal immediately",
      "Ask family to decide"
    ]
  },
  {
    "id": 27,
    "question": "27) What is the primary purpose of Sub-Decree No. 61 on the Code of Conduct for Physicians in Cambodia?",
    "correct": "To define the ethical and professional responsibilities of medical doctors",
    "incorrect": [
      "To establish national standards for medical licensing",
      "To regulate continuing professional development requirements",
      "To provide legal procedures for handling malpractice lawsuits"
    ]
  },
  {
    "id": 28,
    "question": "28) Two patients need dialysis, but only one machine is available. One patient has a significantly higher chance of survival with treatment. What is the MOST ethically justifiable approach?",
    "correct": "Allocate the machine to the patient with the better prognosis",
    "incorrect": [
      "Divide treatment time equally between both patients",
      "Treat the patient who arrived first to ensure fairness in access",
      "Select randomly to avoid bias",
      "Prioritize the patient who is younger who has higher chance of survival contributing to more social benefits in the long run"
    ]
  },
  {
    "id": 29,
    "question": "29) A competent adult patient refuses a life-saving blood transfusion due to religious beliefs. The doctor respects the decision. Which ethical principle is MOST directly upheld?",
    "correct": "Autonomy",
    "incorrect": [
      "Non-maleficence",
      "Justice",
      "Beneficence"
    ]
  },
  {
    "id": 30,
    "question": "30) A doctor is invited to participate in a short online health education video discussing a common medical condition and general preventive measures. The content is accurate, balanced, and does not explicitly recommend any specific product. At the end of the video, a company's supplement product is briefly shown. The doctor receives a modest honorarium, and the collaboration is disclosed.",
    "correct": "Potentially ethically problematic due to implicit endorsement and conflict of interest despite educational framing",
    "incorrect": [
      "Ethically acceptable if the doctor's professional opinion remains independent and disclosure is provided",
      "Ethically acceptable because the educational content is accurate and no direct endorsement is made",
      "Ethically justified if the video increases public awareness and promotes health-seeking behavior"
    ]
  },
  {
    "id": 31,
    "question": "31) Which competency best reflects the ability to explain normal human structure and functions?",
    "correct": "Demonstrate knowledge and application of biomedical sciences",
    "incorrect": [
      "Demonstrate effective communication with patients",
      "Practice medicine in a broader community context",
      "Demonstrate understanding of telemedicine"
    ]
  },
  {
    "id": 32,
    "question": "32) A learner who explains the scientific basis for disease presentations is demonstrating competence in:",
    "correct": "Biomedical sciences",
    "incorrect": [
      "Behavioral sciences",
      "Leadership",
      "Health surveillance"
    ]
  },
  {
    "id": 33,
    "question": "33) Which factor is specifically included when justifying the selection of appropriate investigations for a clinical case?",
    "correct": "Prevalence of the disease",
    "incorrect": [
      "Patient social media preference",
      "Doctor's personal habit",
      "Hospital advertising policy"
    ]
  },
  {
    "id": 34,
    "question": "34) A student who explains the principles underlying investigative techniques is meeting which indicator?",
    "correct": "Understanding investigative principles",
    "incorrect": [
      "Safe prescribing",
      "Community orientation",
      "Peer-assisted learning"
    ]
  },
  {
    "id": 35,
    "question": "35) Selecting appropriate management for common diseases, including prevention, most directly reflects:",
    "correct": "Biomedical science application",
    "incorrect": [
      "Leadership in governance",
      "Medical advertising standards",
      "Research dissemination"
    ]
  },
  {
    "id": 36,
    "question": "36) Knowledge of drug actions, therapeutics, pharmacokinetics, side effects, and interactions belongs to:",
    "correct": "Biomedical sciences",
    "incorrect": [
      "Communication and Collaboration",
      "Community-based screening",
      "Quality planning"
    ]
  },
  {
    "id": 37,
    "question": "37) According to the BMSc framework, antimicrobial use should:",
    "correct": "Follow national guidelines and avoid overuse",
    "incorrect": [
      "Be maximized to ensure broad coverage",
      "Be delegated to non-clinical staff",
      "Ignore local resistance patterns"
    ]
  },
  {
    "id": 38,
    "question": "38) Applying bio-psycho-social concepts of health, illness, and disease is part of:",
    "correct": "Behavioral sciences",
    "incorrect": [
      "Governance",
      "Informed consent",
      "Telemedicine"
    ]
  },
  {
    "id": 39,
    "question": "39) Which topic is specifically named under behavioral sciences?",
    "correct": "Human behavior at an individual and societal level",
    "incorrect": [
      "ICD-11 coding",
      "Advertising of private services",
      "Management of cold chain systems"
    ]
  },
  {
    "id": 40,
    "question": "40) Discussion of behavioral change and treatment compliance belongs to:",
    "correct": "Behavioral sciences",
    "incorrect": [
      "Patient safety",
      "Professional boundary management",
      "Statistical analysis"
    ]
  },
  {
    "id": 41,
    "question": "41) Managing patients with dependence issues, self-harm, and stigmatized behaviors is listed under:",
    "correct": "Behavioral sciences",
    "incorrect": [
      "Leadership",
      "Health informatics",
      "Advertising ethics"
    ]
  },
  {
    "id": 42,
    "question": "42) Conducting and documenting a comprehensive history including mental, family, and social history belongs to:",
    "correct": "Clinical assessment, diagnosis, and management",
    "incorrect": [
      "Quality control",
      "Commercial conflict management",
      "Governance responsibility"
    ]
  },
  {
    "id": 43,
    "question": "43) A thorough and respectful physical and mental state examination should be:",
    "correct": "Sensitive, efficient, and systematic",
    "incorrect": [
      "Rushed to save time",
      "Performed only after laboratory confirmation",
      "Limited to physical findings"
    ]
  },
  {
    "id": 44,
    "question": "44) Making accurate observations of clinical phenomena and critically analyzing data most directly supports:",
    "correct": "Clinical reasoning",
    "incorrect": [
      "Public advertising",
      "Team supervision",
      "Billing systems"
    ]
  },
  {
    "id": 45,
    "question": "45) Selecting relevant investigations and correctly interpreting and recording findings is part of:",
    "correct": "Clinical assessment and diagnosis",
    "incorrect": [
      "Community orientation",
      "Emotional resilience only",
      "Health center licensing"
    ]
  },
  {
    "id": 46,
    "question": "46) Determining differential diagnoses and defending clinical reasoning demonstrates:",
    "correct": "Diagnostic competence",
    "incorrect": [
      "Administrative compliance only",
      "Advertising professionalism",
      "Statistical coding alone"
    ]
  },
  {
    "id": 47,
    "question": "47) Writing and implementing a management plan based on clinical reasoning reflects:",
    "correct": "Clinical assessment and management",
    "incorrect": [
      "Management and leadership",
      "Peer-assisted learning",
      "Commercial disclosure"
    ]
  },
  {
    "id": 48,
    "question": "48) Which action is explicitly included under emergency care?",
    "correct": "Prescribing drugs safely and effectively",
    "incorrect": [
      "Advertising specialist services",
      "Updating social media communication",
      "Negotiating fees"
    ]
  },
  {
    "id": 49,
    "question": "49) Developing management plans in different disciplines most strongly reflects:",
    "correct": "Cross-disciplinary clinical reasoning",
    "incorrect": [
      "Website communication standards",
      "Health commercial arrangements",
      "Personal beliefs policy"
    ]
  },
  {
    "id": 50,
    "question": "50) Placing patient needs and safety at the center of care is an example of:",
    "correct": "Patient-centered quality and safety practice",
    "incorrect": [
      "Resource marketing",
      "Research ethics committee work only",
      "Hospital credentialing"
    ]
  },
  {
    "id": 51,
    "question": "51) Accepting responsibility for personal circumstances that may impair performance primarily promotes:",
    "correct": "Patient safety",
    "incorrect": [
      "Financial gain",
      "Marketing autonomy",
      "Specialty registration"
    ]
  },
  {
    "id": 52,
    "question": "52) In the event of a therapeutic incident, the clinician should first:",
    "correct": "Act promptly to minimize harm and prevent recurrence",
    "incorrect": [
      "Hide the event",
      "Publish the case online",
      "Ignore it if no complaint is made"
    ]
  },
  {
    "id": 53,
    "question": "53) Documentation of therapeutic errors should include:",
    "correct": "Actions taken to minimize impact and prevent recurrence",
    "incorrect": [
      "Only the names of staff on duty",
      "Personal opinions about the patient",
      "Advertising implications"
    ]
  },
  {
    "id": 54,
    "question": "54) Reporting incidents according to institutional requirements is intended to promote:",
    "correct": "A culture of safety",
    "incorrect": [
      "Professional advertising",
      "Private income generation",
      "Specialty competition"
    ]
  },
  {
    "id": 55,
    "question": "55) Proper patient identification and informed consent before procedures are linked in the framework because both support:",
    "correct": "Safe medical practice",
    "incorrect": [
      "Public relations",
      "Telemarketing",
      "Community elections"
    ]
  },
  {
    "id": 56,
    "question": "56) Infection prevention and control in patient interactions includes:",
    "correct": "Hand hygiene and PPE use",
    "incorrect": [
      "Marketing transparency",
      "Leadership elections",
      "Research publishing only"
    ]
  },
  {
    "id": 57,
    "question": "57) Adopting a patient-centered approach while promoting empowerment and continuity of care is part of:",
    "correct": "Primary care and community-based medicine",
    "incorrect": [
      "Pharmaceutical marketing",
      "Statistical research design",
      "Media communication"
    ]
  },
  {
    "id": 58,
    "question": "58) Managing multiple simultaneous acute and chronic complaints reflects a:",
    "correct": "Comprehensive approach",
    "incorrect": [
      "Holistic approach only",
      "Financial approach",
      "Restrictive referral approach"
    ]
  },
  {
    "id": 59,
    "question": "59) First-contact care should be accessible regardless of:",
    "correct": "Race, age, gender, ethnicity, or religion",
    "incorrect": [
      "Only insurance status",
      "Only occupation",
      "Only residence in the capital"
    ]
  },
  {
    "id": 60,
    "question": "60) Reconciling the needs of individual patients with those of the community and available resources is called:",
    "correct": "Community orientation",
    "incorrect": [
      "Commercial alignment",
      "Defensive medicine",
      "Data triangulation"
    ]
  },
  {
    "id": 61,
    "question": "61) Taking cultural and additional dimensions into account is part of a:",
    "correct": "Holistic approach",
    "incorrect": [
      "Punitive approach",
      "Technology-only approach",
      "Specialty-only approach"
    ]
  },
  {
    "id": 62,
    "question": "62) Participating in disease surveillance and screening is an example of:",
    "correct": "Serving a broader community context",
    "incorrect": [
      "Practicing private advertising",
      "Personal coping strategy",
      "Conflict of interest management"
    ]
  },
  {
    "id": 63,
    "question": "63) The role of primary care in the larger health care system is specifically addressed under:",
    "correct": "Community practice",
    "incorrect": [
      "Biomedical sciences",
      "Research governance",
      "Clinical waste disposal"
    ]
  },
  {
    "id": 64,
    "question": "64) Educating and managing healthcare for individuals and communities to support healthy behaviors reflects:",
    "correct": "Community health promotion",
    "incorrect": [
      "Risk communication for marketing",
      "Specialty exclusivity",
      "Research publication standards"
    ]
  },
  {
    "id": 65,
    "question": "65) Addressing determinants of health that affect access to services is part of",
    "correct": "Implementing effective interventions and risk reduction strategies",
    "incorrect": [
      "Writing hospital advertisements",
      "Practicing only tertiary prevention",
      "Replacing informed consent"
    ]
  },
  {
    "id": 66,
    "question": "66) Preventing and controlling infection in hospital, clinic, and community settings demonstrates:",
    "correct": "Community and public health competence",
    "incorrect": [
      "Social media literacy",
      "Financial administration",
      "Specialty registration compliance"
    ]
  },
  {
    "id": 67,
    "question": "67) Recording and reporting diseases according to Ministry of Health surveillance systems supports:",
    "correct": "Population health monitoring",
    "incorrect": [
      "Commercial sponsorship",
      "Personal branding",
      "Insurance promotion"
    ]
  },
  {
    "id": 68,
    "question": "68) Incorporating prevention, promotion, and health surveillance into patient interactions is an example of:",
    "correct": "Opportunistic public health practice",
    "incorrect": [
      "Advertising ethics",
      "Coding-only work",
      "Research conflict management"
    ]
  },
  {
    "id": 69,
    "question": "69) Recognizing health risks and psychosocial needs of a defined population is especially important for:",
    "correct": "Vulnerable groups",
    "incorrect": [
      "Only private patients",
      "Only surgical patients",
      "Only inpatients with ICU care"
    ]
  },
  {
    "id": 70,
    "question": "70) Applying continuous quality improvement to disease prevention and health promotion activities demonstrates:",
    "correct": "Community-oriented quality practice",
    "incorrect": [
      "Research misconduct",
      "Social media strategy",
      "Specialist advertising"
    ]
  },
  {
    "id": 71,
    "question": "71) Primary, secondary, and tertiary prevention are all specifically mentioned under:",
    "correct": "Health promotion and disease prevention strategies",
    "incorrect": [
      "Biomedical sciences only",
      "Management of health facilities only",
      "Information technology only"
    ]
  },
  {
    "id": 72,
    "question": "72) Promoting equitable health care regardless of race, ethnicity, gender, or income best reflects:",
    "correct": "Justice in health care delivery",
    "incorrect": [
      "Market competition",
      "Legal advertising control",
      "Device management"
    ]
  },
  {
    "id": 73,
    "question": "73) Practicing medicine according to Cambodian medical laws and regulations belongs to:",
    "correct": "Ethics and Professionalism",
    "incorrect": [
      "Biomedical sciences",
      "Telemedicine",
      "Surveillance only"
    ]
  },
  {
    "id": 74,
    "question": "74) Respect for health authorities and professional bodies reflects:",
    "correct": "Professional accountability",
    "incorrect": [
      "Pharmacokinetics",
      "Statistical reasoning",
      "Personal lifestyle preference"
    ]
  },
  {
    "id": 75,
    "question": "75) Applying principles of informed consent when dealing with patients primarily protects:",
    "correct": "Patient autonomy",
    "incorrect": [
      "Market reputation",
      "Hospital income",
      "Research funding"
    ]
  },
  {
    "id": 76,
    "question": "76) Learning about provider rights while respecting patient rights without discrimination reflects:",
    "correct": "Balanced professional ethics",
    "incorrect": [
      "Pure administrative control",
      "Commercial freedom",
      "Data encryption only"
    ]
  },
  {
    "id": 77,
    "question": "77) Integrity, confidentiality, and truthfulness are grouped together because they are foundational to:",
    "correct": "Ethical clinical practice",
    "incorrect": [
      "Pharmacovigilance only",
      "Medical licensing exams only",
      "Financial planning only"
    ]
  },
  {
    "id": 78,
    "question": "78) Witnessing unethical, inappropriate, or illegal conduct by patients or families requires:",
    "correct": "Appropriate professional behavior",
    "incorrect": [
      "Immediate public disclosure online",
      "Automatic discharge from care",
      "Ignoring the event"
    ]
  },
  {
    "id": 79,
    "question": "79) The statutory Code of Conduct for Physicians is linked with maintaining:",
    "correct": "Safety, confidentiality, privacy, respect, and non-discrimination",
    "incorrect": [
      "Social media popularity",
      "Specialist monopoly",
      "Research grant access"
    ]
  },
  {
    "id": 80,
    "question": "80) Demonstrating personal and professional integrity most directly supports:",
    "correct": "Trustworthiness in practice",
    "incorrect": [
      "Faster laboratory turnaround",
      "Higher advertisement reach",
      "Reduced need for supervision always"
    ]
  },
  {
    "id": 81,
    "question": "81) Reflection, debriefing, peer support, and asking for help are described as strategies for:",
    "correct": "Coping with workload, uncertainty, and setbacks",
    "incorrect": [
      "Recruiting more patients",
      "Avoiding documentation",
      "Replacing consent discussions"
    ]
  },
  {
    "id": 82,
    "question": "82) Recognizing personal and professional limitations and seeking help when patient safety may be compromised is an example of:",
    "correct": "Safe professionalism",
    "incorrect": [
      "Weak leadership",
      "Inadequate competence by definition",
      "Unethical referral"
    ]
  },
  {
    "id": 83,
    "question": "83) Fulfilling one's role in a manner of excellence belongs to:",
    "correct": "Commitment to excellence and accountability",
    "incorrect": [
      "Disease surveillance",
      "Clinical waste management only",
      "Telecommunication policy"
    ]
  },
  {
    "id": 84,
    "question": "84) Maintaining motivation and commitment is included because professionalism requires:",
    "correct": "Sustained engagement in duty",
    "incorrect": [
      "Public endorsement",
      "Reduced patient contact",
      "Exclusive specialist practice"
    ]
  },
  {
    "id": 85,
    "question": "85) Contributing to enhanced quality of services is part of:",
    "correct": "Accountability of the profession",
    "incorrect": [
      "Marketing standards only",
      "ICD-11 coding only",
      "Peer rivalry"
    ]
  },
  {
    "id": 86,
    "question": "86) Responsibility toward society and the environment while balancing care for individual patients reflects:",
    "correct": "Social justice and common good",
    "incorrect": [
      "Personal branding",
      "Defensive documentation only",
      "Drug marketing ethics only"
    ]
  },
  {
    "id": 87,
    "question": "87) Applying good practice related to health and safety issues in the healthcare setting is part of:",
    "correct": "Professional accountability",
    "incorrect": [
      "Behavioral sciences",
      "Telemedicine coding",
      "Community advertising"
    ]
  },
  {
    "id": 88,
    "question": "88) Describing human factors at individual, team, organizational, and system levels supports:",
    "correct": "Quality improvement and risk mitigation",
    "incorrect": [
      "Drug promotion",
      "Cultural stereotyping",
      "Fee collection"
    ]
  },
  {
    "id": 89,
    "question": "89) Quality assurance, quality improvement, quality planning, and quality control are presented as:",
    "correct": "Complementary approaches to maintain and improve quality and safety",
    "incorrect": [
      "Synonyms that mean exactly the same thing",
      "Outdated concepts no longer used",
      "Purely financial tools"
    ]
  },
  {
    "id": 90,
    "question": "90) Which model is specifically mentioned as a method of quality improvement?",
    "correct": "PDSA",
    "incorrect": [
      "SOAP note",
      "APGAR",
      "FAST"
    ]
  },
  {
    "id": 91,
    "question": "91) Using effective communication skills to obtain information needed to assess and manage a patient reflects:",
    "correct": "Clinical communication competence",
    "incorrect": [
      "Coding accuracy only",
      "Governance authority",
      "Advertising standards"
    ]
  },
  {
    "id": 92,
    "question": "92) Communication with patients should be empathic and avoid:",
    "correct": "Unsafe and unfriendly terms",
    "incorrect": [
      "Any mention of diagnosis",
      "Shared decision-making",
      "Family involvement entirely"
    ]
  },
  {
    "id": 93,
    "question": "93) Allowing patients and caregivers to express ideas, concerns, expectations, and questions supports:",
    "correct": "Patient-centered communication",
    "incorrect": [
      "One-way instruction only",
      "Defensive medicine alone",
      "Administrative hierarchy"
    ]
  },
  {
    "id": 94,
    "question": "94) Clear communication to ensure understanding of health status is primarily aimed at:",
    "correct": "Informed participation in care",
    "incorrect": [
      "Increasing hospital advertisements",
      "Reducing documentation requirements",
      "Avoiding referrals altogether"
    ]
  },
  {
    "id": 95,
    "question": "95) Dealing effectively with complaints and difficult circumstances reflects:",
    "correct": "Communication professionalism",
    "incorrect": [
      "Biomedical memorization",
      "Only legal compliance",
      "Research methodology"
    ]
  },
  {
    "id": 96,
    "question": "96) Applying appropriate counseling to patients and caregivers belongs to:",
    "correct": "Communication with patients and families",
    "incorrect": [
      "Leadership alone",
      "Statistical reporting",
      "Commercial engagement"
    ]
  },
  {
    "id": 97,
    "question": "97) Building teams and maintaining effective teamwork and interpersonal relationships are part of:",
    "correct": "Interprofessional collaboration",
    "incorrect": [
      "Biomedical sciences",
      "Infection control only",
      "Consumer advertising"
    ]
  },
  {
    "id": 98,
    "question": "98) Relationship-centered collaborative care requires:",
    "correct": "Effective multidisciplinary teams",
    "incorrect": [
      "Independent isolated practice only",
      "Elimination of referrals",
      "Avoidance of community services"
    ]
  },
  {
    "id": 99,
    "question": "99) Respect for the roles and expertise of other professionals, authorities, police, shelters, legal services, and psychosocial responders is especially relevant in:",
    "correct": "Interprofessional teamwork across care settings",
    "incorrect": [
      "Pure pharmacology training",
      "Administrative fee regulation only",
      "Media relations only"
    ]
  },
  {
    "id": 100,
    "question": "100) Identifying strategies to promote mutual understanding and resolve conflict supports:",
    "correct": "A collaborative culture",
    "incorrect": [
      "Competition between departments",
      "Reduced patient contact",
      "Less accountability"
    ]
  },
{
    "id": 101,
    "question": "101) Collaborative therapeutic shared decision-making requires:",
    "correct": "Appropriate referrals and teamwork",
    "incorrect": [
      "Unilateral doctor control only",
      "Avoidance of family discussion",
      "Ignoring other professionals' expertise"
    ]
  },
  {
    "id": 102,
    "question": "102) Understanding levels of care in Cambodia's healthcare system is part of:",
    "correct": "Management and leadership",
    "incorrect": [
      "Biomedical sciences",
      "Commercial organization policy",
      "Statistical appraisal"
    ]
  },
  {
    "id": 103,
    "question": "103) Demonstrating understanding of goals and objectives to improve healthcare delivery reflects:",
    "correct": "Health system leadership awareness",
    "incorrect": [
      "Only bedside history taking",
      "Medical advertising compliance",
      "Research article appraisal"
    ]
  },
  {
    "id": 104,
    "question": "104) Understanding effective management of healthcare delivery most directly concerns:",
    "correct": "How services are organized and run",
    "incorrect": [
      "Only memorizing anatomy",
      "Only interpreting lab data",
      "Only online patient messaging"
    ]
  },
  {
    "id": 105,
    "question": "105) Principles of leadership should be applied to:",
    "correct": "Medical practice",
    "incorrect": [
      "Advertising campaigns only",
      "Pharmaceutical sales only",
      "Government elections only"
    ]
  },
  {
    "id": 106,
    "question": "106) Assisting in resolving conflicts and providing support and supervision when appropriate reflects:",
    "correct": "Practical leadership behavior",
    "incorrect": [
      "Purely legal compliance",
      "Patient self-management only",
      "Quality coding alone"
    ]
  },
  {
    "id": 107,
    "question": "107) Applying knowledge and skills in computing, information, and communication including storing and retrieving information falls under:",
    "correct": "Effective use of information and technology",
    "incorrect": [
      "Ethics only",
      "Research governance only",
      "Community orientation only"
    ]
  },
  {
    "id": 108,
    "question": "108) Using information sources in relation to patient care, health promotion, research, and education demonstrates:",
    "correct": "Information literacy in medical practice",
    "incorrect": [
      "Commercial advocacy only",
      "Boundary crossing behavior",
      "Personal belief expression"
    ]
  },
  {
    "id": 109,
    "question": "109) Demonstrating understanding and use of telemedicine and e-health belongs to:",
    "correct": "Information and technology competence",
    "incorrect": [
      "Infection control only",
      "Referral refusal",
      "Research misconduct policy"
    ]
  },
  {
    "id": 110,
    "question": "110) Recognizing and using ICD-11 is primarily an example of:",
    "correct": "Standardized health information use",
    "incorrect": [
      "Marketing language",
      "Personal reflection only",
      "Primary prevention alone"
    ]
  },
  {
    "id": 111,
    "question": "111) Understanding innovative new technology in facilitating patient care and safety reflects:",
    "correct": "Technology-enabled clinical improvement",
    "incorrect": [
      "Medical commercial sponsorship",
      "Patient exclusion from care",
      "Replacement of ethics by devices"
    ]
  },
  {
    "id": 112,
    "question": "112) Critically appraising scientific articles is a competency in:",
    "correct": "Research and Education",
    "incorrect": [
      "Advertising regulation",
      "Clinical waste management",
      "Public fee setting"
    ]
  },
  {
    "id": 113,
    "question": "113) Formulating relevant research questions and designing appropriate studies demonstrates:",
    "correct": "Health research competence",
    "incorrect": [
      "Billing competence",
      "Only legal compliance",
      "Emotional resilience only"
    ]
  },
  {
    "id": 114,
    "question": "114) Using findings from the literature to answer specific clinical problems best represents:",
    "correct": "Evidence-based practice",
    "incorrect": [
      "Commercial promotion",
      "Purely theoretical learning",
      "Avoidance of clinical judgment"
    ]
  },
  {
    "id": 115,
    "question": "115) Understanding ethical and governance issues in medical research is important because research must be:",
    "correct": "Scientifically and ethically sound",
    "incorrect": [
      "Financially dominant only",
      "Free from all review",
      "Limited to laboratory settings"
    ]
  },
  {
    "id": 116,
    "question": "116) Selecting, organizing, summarizing, analyzing, interpreting, evaluating, and synthesizing clinical information reflects:",
    "correct": "Advanced information handling in research",
    "incorrect": [
      "Public advertising strategy",
      "Private fee regulation",
      "Conflict-of-interest avoidance only"
    ]
  },
  {
    "id": 117,
    "question": "117) Employing appropriate statistical approaches to analyze and present data is included because clinicians should:",
    "correct": "Understand how to interpret and communicate data responsibly",
    "incorrect": [
      "Replace clinical judgment with statistics",
      "Stop using literature",
      "Avoid team discussion"
    ]
  },
  {
    "id": 118,
    "question": "118) Communicating research findings is important because knowledge should:",
    "correct": "Be shared for application and learning",
    "incorrect": [
      "Remain private whenever possible",
      "Replace patient care",
      "Be limited to senior staff only"
    ]
  },
  {
    "id": 119,
    "question": "119) Sharing knowledge and skills with colleagues, trainees, and other healthcare providers reflects:",
    "correct": "Commitment to medical education",
    "incorrect": [
      "Commercial sponsorship",
      "Fee-setting authority",
      "Patient discharge planning only"
    ]
  },
  {
    "id": 120,
    "question": "120) Peer-Assisted Learning (PAL) is described as:",
    "correct": "Learner-centered teaching across classroom, simulation, and clinical settings",
    "incorrect": [
      "Replacement of faculty teaching entirely",
      "A financial mentorship model",
      "An infection control protocol"
    ]
  },
  {
    "id": 121,
    "question": "121) Providing health education to patients and family members belongs to:",
    "correct": "Medical education and scholarship",
    "incorrect": [
      "Quality control only",
      "Leadership only",
      "Hospital licensing only"
    ]
  },
  {
    "id": 122,
    "question": "122) Identifying learning and development needs is the first step in:",
    "correct": "Continuous lifelong learning",
    "incorrect": [
      "Advertising compliance",
      "Code violation reporting",
      "Community surveillance only"
    ]
  },
  {
    "id": 123,
    "question": "123) Engaging in Continuing Professional Development (CPD) is included because clinicians should:",
    "correct": "Maintain and improve professional competence",
    "incorrect": [
      "Promote personal business ventures",
      "Avoid supervision permanently",
      "Focus only on undergraduate learning"
    ]
  },
  {
    "id": 124,
    "question": "124) Undertaking learning activities to meet identified needs through an authentic strategic plan reflects:",
    "correct": "Deliberate professional development",
    "incorrect": [
      "Opportunistic advertising",
      "Data concealment",
      "Elimination of assessment"
    ]
  },
  {
    "id": 125,
    "question": "125) Managing time in learning and demonstrating focus are included because effective CPD requires:",
    "correct": "Self-directed discipline",
    "incorrect": [
      "Only attendance at lectures",
      "Outsourcing competence",
      "No reflection"
    ]
  },
  {
    "id": 126,
    "question": "126) Demonstrating knowledge about metacognition in learning means:",
    "correct": "Learning how to learn",
    "incorrect": [
      "Memorizing more facts without reflection",
      "Avoiding feedback",
      "Only teaching others"
    ]
  },
  {
    "id": 127,
    "question": "127) A core theme repeatedly cited in the Scope and Standards book is:",
    "correct": "Good medical practice",
    "incorrect": [
      "Entertainment policy",
      "Tourism management",
      "Building architecture"
    ]
  },
  {
    "id": 128,
    "question": "128) Standards on responsibilities of doctors in management and governance suggest that doctors should:",
    "correct": "Understand their leadership and accountability roles in systems of care",
    "incorrect": [
      "Avoid all management involvement",
      "Leave all safety issues to administrators only",
      "Focus only on marketing services"
    ]
  },
  {
    "id": 129,
    "question": "129) Why is good prescribing practice emphasized in modern standards?",
    "correct": "To support safe and effective medicine use",
    "incorrect": [
      "To maximize prescription volume",
      "To avoid documentation",
      "To replace diagnosis"
    ]
  },
  {
    "id": 130,
    "question": "130) Guidance on managing patient records primarily supports:",
    "correct": "Accurate, confidential, and accountable clinical documentation",
    "incorrect": [
      "Commercial product placement",
      "Reduced need for consent",
      "More aggressive advertising"
    ]
  },
  {
    "id": 131,
    "question": "131) Statements on the use of the internet and electronic communication in medicine mainly address:",
    "correct": "Professional conduct in digital communication",
    "incorrect": [
      "Social media popularity",
      "Replacing face-to-face consent always",
      "Avoiding documentation entirely"
    ]
  },
  {
    "id": 132,
    "question": "132) Why are standards about ending a doctor-patient relationship important?",
    "correct": "They help ensure transitions are handled ethically and safely",
    "incorrect": [
      "They encourage abrupt abandonment",
      "They exist only for marketing reasons",
      "They remove the need for records"
    ]
  },
  {
    "id": 133,
    "question": "133) Disclosure of harm is most closely aligned with the principle of:",
    "correct": "Candor and openness when things go wrong",
    "incorrect": [
      "Commercial confidentiality",
      "Competitive secrecy",
      "Procedural avoidance"
    ]
  },
  {
    "id": 134,
    "question": "134) Standards on advertising in healthcare are mainly intended to ensure advertising is:",
    "correct": "Professional and not misleading",
    "incorrect": [
      "Emotionally manipulative",
      "Free from any regulation",
      "Focused only on volume growth"
    ]
  },
  {
    "id": 135,
    "question": "135) A standard on unprofessional behavior suggests that:",
    "correct": "Professionalism includes both conduct and character in practice",
    "incorrect": [
      "Technical skill alone is enough",
      "Patient rights are secondary",
      "Records are optional"
    ]
  },
  {
    "id": 136,
    "question": "136) Standards on medical certification matter because clinicians must:",
    "correct": "Provide truthful and responsible certification",
    "incorrect": [
      "Sign any requested form without review",
      "Avoid documenting facts",
      "Delegate certification to untrained staff"
    ]
  },
  {
    "id": 137,
    "question": "137) Sexual boundaries and professional boundaries in the doctor-patient relationship are addressed separately to emphasize:",
    "correct": "Protection of vulnerable patients and maintenance of trust",
    "incorrect": [
      "Greater marketing freedom",
      "Elimination of informed consent",
      "Exclusive hospital policy concerns"
    ]
  },
  {
    "id": 138,
    "question": "138) \"Providing care to yourself\" is included in standards because clinician wellbeing affects:",
    "correct": "Professional performance and patient safety",
    "incorrect": [
      "Advertising reach",
      "Building maintenance",
      "Research funding only"
    ]
  },
  {
    "id": 139,
    "question": "139) Guidance on doctors and health-related commercial organizations is mainly concerned with:",
    "correct": "Conflicts of interest",
    "incorrect": [
      "Pharmacokinetics",
      "Community surveillance",
      "Mental state examination"
    ]
  },
  {
    "id": 140,
    "question": "140) Delegation and referral standards are important because the doctor remains responsible for:",
    "correct": "Ensuring safe and appropriate transfer of care",
    "incorrect": [
      "Avoiding all teamwork",
      "Ignoring follow-up needs",
      "Promoting private business interests"
    ]
  },
  {
    "id": 141,
    "question": "141) Informed consent is best understood as:",
    "correct": "A process of shared decision-making and patient authorization",
    "incorrect": [
      "A signature only",
      "A routine administrative shortcut",
      "A substitute for explanation"
    ]
  },
  {
    "id": 142,
    "question": "142) Confidentiality is grouped with integrity and truthfulness because together they sustain:",
    "correct": "Trust in the clinician-patient relationship",
    "incorrect": [
      "Faster billing cycles",
      "More referrals only",
      "Larger advertising audiences"
    ]
  },
  {
    "id": 143,
    "question": "143) Good practice in handling patient information requires:",
    "correct": "Respect for privacy and appropriate disclosure controls",
    "incorrect": [
      "Sharing all data with anyone involved loosely",
      "Recording only abnormal findings",
      "Avoiding electronic records entirely"
    ]
  },
  {
    "id": 144,
    "question": "144) Which principle best links record management and patient safety?",
    "correct": "Accurate documentation supports continuity and safe decisions",
    "incorrect": [
      "Records are mainly for advertising",
      "Records replace communication",
      "Records are optional if memory is good"
    ]
  },
  {
    "id": 145,
    "question": "145) In digital communication with patients, a doctor should prioritize:",
    "correct": "Professionalism, confidentiality, and clarity",
    "incorrect": [
      "Humor over accuracy",
      "Public visibility",
      "Speed over safety always"
    ]
  },
  {
    "id": 146,
    "question": "146) Seeking patient consent before investigations and procedures mainly reflects:",
    "correct": "Respect for autonomy and safe practice",
    "incorrect": [
      "Defensive medicine only",
      "Administrative ritual only",
      "Research publication strategy"
    ]
  },
  {
    "id": 147,
    "question": "147) Infection prevention and control should be applied:",
    "correct": "In all patient interactions",
    "incorrect": [
      "Only during surgery",
      "Only in intensive care",
      "Only when infection is confirmed"
    ]
  },
  {
    "id": 148,
    "question": "148) Hand hygiene is emphasized because it:",
    "correct": "Helps prevent spread of infection",
    "incorrect": [
      "Replaces aseptic technique entirely",
      "Is needed only after procedures",
      "Matters only in operating rooms"
    ]
  },
  {
    "id": 149,
    "question": "149) Personal protective equipment should be used as part of:",
    "correct": "Infection prevention and control",
    "incorrect": [
      "Medical advertising standards",
      "Research ethics only",
      "Community demographic surveys"
    ]
  },
  {
    "id": 150,
    "question": "150) Safe disposal of clinical waste and needles is important primarily to:",
    "correct": "Reduce infection risk and sharps injury",
    "incorrect": [
      "Improve hospital publicity",
      "Support telemedicine growth",
      "Replace surveillance systems"
    ]
  },
  {
    "id": 151,
    "question": "151) The standards book's references to infection prevention and control suggest that safe practice requires:",
    "correct": "Consistent system-wide infection control measures",
    "incorrect": [
      "Only individual improvisation",
      "No guidelines if experience is high",
      "Restricting care to low-risk patients"
    ]
  },
  {
    "id": 152,
    "question": "152) CPD is important because professional competence:",
    "correct": "Must be maintained over time",
    "incorrect": [
      "Is fixed at graduation",
      "Depends only on age",
      "Replaces team learning"
    ]
  },
  {
    "id": 153,
    "question": "153) The PDSA cycle is best used for:",
    "correct": "Structured quality improvement",
    "incorrect": [
      "Diagnostic imaging only",
      "Billing management only",
      "Advertising campaigns only"
    ]
  },
  {
    "id": 154,
    "question": "154) Learning from one's own and others' errors is intended to create:",
    "correct": "A culture of safety",
    "incorrect": [
      "A blame culture",
      "Competitive secrecy",
      "Reduced documentation"
    ]
  },
  {
    "id": 155,
    "question": "155) Quality assurance and quality improvement differ in that quality improvement focuses more on:",
    "correct": "Ongoing change to enhance care processes",
    "incorrect": [
      "Ignoring measurement",
      "Eliminating standards",
      "Increasing advertising exposure"
    ]
  },
  {
    "id": 156,
    "question": "156) Human factors in healthcare are relevant because errors may arise from:",
    "correct": "Individual, team, organizational, and system issues",
    "incorrect": [
      "Only patient behavior",
      "Only drug cost",
      "Only public relations mistakes"
    ]
  },
  {
    "id": 157,
    "question": "157) Lifelong learning is best viewed as:",
    "correct": "A professional responsibility to keep improving competence",
    "incorrect": [
      "An optional hobby",
      "A punishment after errors",
      "Only a requirement for specialists"
    ]
  },
  {
    "id": 158,
    "question": "158) Metacognition improves professional learning mainly by helping learners:",
    "correct": "Reflect on and regulate how they learn",
    "incorrect": [
      "Memorize without understanding",
      "Avoid feedback permanently",
      "Ignore learning goals"
    ]
  },
  {
    "id": 159,
    "question": "159) Guidance on conflicts of interest in medicine exists mainly to protect:",
    "correct": "Independent professional judgment",
    "incorrect": [
      "Drug sales volume",
      "Personal brand image only",
      "Administrative convenience only"
    ]
  },
  {
    "id": 160,
    "question": "160) Relationships with industry should be handled carefully because they may:",
    "correct": "Influence prescribing and clinical judgment",
    "incorrect": [
      "Automatically improve ethics",
      "Replace evidence-based practice",
      "Eliminate the need for consent"
    ]
  },
  {
    "id": 161,
    "question": "161) Professional boundaries in the doctor-patient relationship are important primarily to:",
    "correct": "Prevent exploitation and preserve trust",
    "incorrect": [
      "Increase personal influence",
      "Allow favoritism",
      "Reduce documentation duties"
    ]
  },
  {
    "id": 162,
    "question": "162) Duty of candour requires clinicians to be:",
    "correct": "Open and honest when things go wrong",
    "incorrect": [
      "Silent until litigation begins",
      "Focused only on reputation control",
      "Dismissive of patient concerns"
    ]
  },
  {
    "id": 163,
    "question": "163) Advocacy in professional practice is most consistent with:",
    "correct": "Acting to support patient and community wellbeing within ethical limits",
    "incorrect": [
      "Promoting any commercial sponsor",
      "Ignoring vulnerable groups",
      "Avoiding collaboration"
    ]
  },
  {
    "id": 164,
    "question": "164) Which pair best shows how the two PDFs complement each other?",
    "correct": "One defines competencies; the other provides professional standards and reference-based practice guidance",
    "incorrect": [
      "Both focus only on laboratory science",
      "One replaces the need for ethics; the other replaces patient care",
      "Both are only about specialist registration"
    ]
  },
  {
    "id": 165,
    "question": "165) A clinician who seeks informed consent, documents clearly, communicates empathetically, and prescribes safely is integrating:",
    "correct": "Competency framework expectations with professional standards",
    "incorrect": [
      "Only leadership principles",
      "Only community screening skills",
      "Only research methods"
    ]
  },
  {
    "id": 166,
    "question": "166) Which concept appears in both documents as part of improving care quality?",
    "correct": "CPD and quality improvement",
    "incorrect": [
      "Tourism policy",
      "Construction management",
      "Entertainment marketing"
    ]
  },
  {
    "id": 167,
    "question": "167) Which statement best reflects current guideline-based medical professionalism?",
    "correct": "Doctors should combine ethical care, evidence use, communication, safety, and lifelong learning",
    "incorrect": [
      "Technical skill alone is sufficient",
      "Consent is optional in routine care",
      "Advertising skill is the main professional metric"
    ]
  },
  {
    "id": 168,
    "question": "168) A student who reports an incident, analyzes contributing factors, and tests a change using PDSA is demonstrating:",
    "correct": "Safety culture and quality improvement",
    "incorrect": [
      "Boundary violation",
      "Commercial advocacy",
      "Diagnostic abandonment"
    ]
  },
  {
    "id": 169,
    "question": "169) Which action best supports both patient autonomy and patient safety?",
    "correct": "Confirm identity and obtain informed consent before procedures",
    "incorrect": [
      "Skip consent in urgent non-emergency cases",
      "Use unexplained technical language",
      "Avoid documentation to save time"
    ]
  },
  {
    "id": 170,
    "question": "170) Why is communication with families and caregivers emphasized in the competency framework?",
    "correct": "Because understanding, support, and shared care often depend on them",
    "incorrect": [
      "Because patients should not be involved",
      "Because documentation becomes unnecessary",
      "Because referrals can then be avoided always"
    ]
  },
  {
    "id": 171,
    "question": "171) Which is the best example of a patient-centered approach?",
    "correct": "Tailoring care to the patient's circumstances while promoting empowerment and continuity",
    "incorrect": [
      "Applying one plan to all patients regardless of context",
      "Avoiding shared decisions",
      "Prioritizing convenience over safety"
    ]
  },
  {
    "id": 172,
    "question": "172) Which is the best example of a holistic approach?",
    "correct": "Considering cultural and additional dimensions affecting health",
    "incorrect": [
      "Treating laboratory values only",
      "Ignoring psychosocial context",
      "Excluding family concerns automatically"
    ]
  },
  {
    "id": 173,
    "question": "173) Which is the best example of a comprehensive approach?",
    "correct": "Managing multiple simultaneous acute and chronic health problems",
    "incorrect": [
      "Limiting care to one complaint per visit by rule",
      "Ignoring comorbidities",
      "Referring every case immediately without assessment"
    ]
  },
  {
    "id": 174,
    "question": "174) Which situation most clearly requires interprofessional collaboration?",
    "correct": "A vulnerable patient needing medical, psychosocial, legal, and community support",
    "incorrect": [
      "A healthy volunteer filling a simple anonymous survey only",
      "A single blood pressure measurement in isolation",
      "A physician working entirely without documentation"
    ]
  },
  {
    "id": 175,
    "question": "175) Which practice best reflects antimicrobial stewardship?",
    "correct": "Use antimicrobials according to national guidelines and avoid overuse",
    "incorrect": [
      "Prescribe broad-spectrum agents for all fever cases",
      "Continue antibiotics without review",
      "Ignore resistance concerns"
    ]
  },
  {
    "id": 176,
    "question": "176) Which statement best reflects modern professional self-regulation?",
    "correct": "Recognize limitations, seek help, and protect patient safety",
    "incorrect": [
      "Never ask for help under any circumstances",
      "Hide uncertainty from supervisors",
      "Refuse peer support"
    ]
  },
  {
    "id": 177,
    "question": "177) Why is evidence-based practice emphasized in the framework?",
    "correct": "Because clinicians should use literature and research methods to answer clinical questions",
    "incorrect": [
      "Because tradition always outweighs evidence",
      "Because research is only for academics, not clinicians",
      "Because statistics replace judgment completely"
    ]
  },
  {
    "id": 178,
    "question": "178) Which action best demonstrates accountability to the profession and society?",
    "correct": "Improving service quality while balancing individual care with social justice and the common good",
    "incorrect": [
      "Focusing only on personal gain",
      "Ignoring community health needs",
      "Avoiding quality improvement work"
    ]
  },
  {
    "id": 179,
    "question": "179) Which statement best captures the role of lifelong learning in medical practice?",
    "correct": "Competence must be maintained through CPD, planned learning, focus, and metacognition",
    "incorrect": [
      "Learning ends at graduation",
      "Reading one guideline once is sufficient for a career",
      "Reflection has no value once licensed"
    ]
  },
  {
    "id": 180,
    "question": "180) The strongest overall message from both PDFs is that a competent doctor should be:",
    "correct": "Clinically capable, ethical, communicative, safe, collaborative, accountable, and committed to lifelong learning",
    "incorrect": [
      "Technically skilled but unconcerned with ethics",
      "Focused mainly on administration and advertising",
      "Independent from all teams and guidelines"
    ]
  },
  {
    "id": 181,
    "question": "181) An elderly patient with terminal cancer clearly states they wish to cease chemotherapy to spend their remaining time at home. The medical team believes continuing treatment could extend life by two months, but they respect the patient's request. This action primarily demonstrates:",
    "correct": "Autonomy by respecting the patient's right to make decisions about their own body.",
    "incorrect": [
      "Beneficence by prioritizing the quality of life over duration.",
      "Non-maleficence by avoiding the side effects of chemotherapy.",
      "Justice by redistributing oncology resources to patients with better prognoses."
    ]
  },
  {
    "id": 182,
    "question": "182) During a routine consultation, a physician proactively discusses an \"advance care plan\" with a patient, meticulously documenting their specific healthcare wishes for future scenarios where they might lack capacity. This proactive documentation is a requirement of:",
    "correct": "Protecting patient autonomy.",
    "incorrect": [
      "Navigating the limits of justice.",
      "Ensuring evidence-based beneficence.",
      "Determining the \"Do no harm\" threshold."
    ]
  },
  {
    "id": 183,
    "question": "183) A clinical lead reviews several competing treatment protocols for a patient with a complex infection. They choose the protocol that offers the highest probability of a full recovery, despite it being more labor-intensive for the staff. This decision is driven by:",
    "correct": "The principle of Beneficence to act in the patient's best interest.",
    "incorrect": [
      "The duty of Justice to provide equal care.",
      "The principle of Non-maleficence to avoid clinical errors.",
      "The Standard of Practice regarding documentation."
    ]
  },
  {
    "id": 184,
    "question": "184) A public health doctor organizes a voluntary vaccination drive and health education seminar in an underserved province. Under which ethical pillar does this effort to improve community wellness fall?",
    "correct": "Beneficence",
    "incorrect": [
      "Autonomy",
      "Justice",
      "Non-maleficence"
    ]
  },
  {
    "id": 185,
    "question": "185) A surgeon evaluates a patient for an elective cosmetic procedure but decides to decline the case because the patient's underlying medical conditions create a high risk of surgical complications that outweigh any aesthetic gain. This is an application of:",
    "correct": "Non-maleficence",
    "incorrect": [
      "Autonomy",
      "Distributive Justice",
      "Professional Accountability"
    ]
  },
  {
    "id": 186,
    "question": "186) A hospital committee decides to immediately suspend the use of a specific medical device after two patients reported minor burns. This swift action to prevent further injury represents:",
    "correct": "The application of Non-maleficence.",
    "incorrect": [
      "Due process under the principle of Justice.",
      "Beneficence through resource allocation.",
      "Deontological duty to the institution."
    ]
  },
  {
    "id": 187,
    "question": "187) A health administrator is tasked with allocating a new shipment of high-quality diagnostic equipment. They ensure that the equipment is distributed based on clinical need rather than the patient's ability to pay or social status. This is an example of:",
    "correct": "Justice",
    "incorrect": [
      "Beneficence",
      "Autonomy",
      "Professional Identity"
    ]
  },
  {
    "id": 188,
    "question": "188) When a public hospital faces a shortage of intensive care beds, the Ethics Committee establishes a \"due process\" protocol to determine admission criteria. This effort to find a fair limit on healthcare is defined as:",
    "correct": "Navigating Justice.",
    "incorrect": [
      "Maximizing Beneficence.",
      "Ensuring Non-maleficence.",
      "Protecting Autonomy."
    ]
  },
  {
    "id": 189,
    "question": "189) Under the 2016 Law, which of the following is the absolute legal prerequisite for a health professional to commence practice in Cambodia?",
    "correct": "Valid registration with the appropriate Professional Council and a valid license.",
    "incorrect": [
      "A university degree and a recommendation from a senior doctor.",
      "Completion of a clinical internship and a workshop certificate.",
      "A clean criminal record and membership in a medical association."
    ]
  },
  {
    "id": 190,
    "question": "190) The Law on the Regulation of Health Practitioners 2016 was enacted to ensure that all practitioners meet which three specific criteria?",
    "correct": "Qualified, Competent, and Legally Authorized.",
    "incorrect": [
      "Academic, Financial, and Ethical.",
      "Experienced, Supervised, and Local.",
      "Insured, Licensed, and Nominated."
    ]
  },
  {
    "id": 191,
    "question": "191) A clinic owner permits an unlicensed medical assistant to diagnose patients and write prescriptions during peak hours, noting that the assistant has \"ten years of experience.\" What is the legal status of this arrangement?",
    "correct": "It is illegal; the supervising doctor remains legally and professionally responsible.",
    "incorrect": [
      "It is legal if the supervising doctor co-signs the prescriptions later.",
      "It is legal under the \"Emergency Exception\" of the 2016 Law.",
      "It is illegal; however, only the assistant can be prosecuted."
    ]
  },
  {
    "id": 192,
    "question": "192) If a practitioner is found to be practicing beyond their authorized scope or in a manner that endangers patient safety, which of the following represents a potential legal outcome under the 2016 Law?",
    "correct": "License suspension or revocation, fine, or imprisonment.",
    "incorrect": [
      "Mandatory transfer to a rural health center.",
      "A public apology on the Ministry of Health website.",
      "Automatic requirement to retake medical school exams."
    ]
  },
  {
    "id": 193,
    "question": "193) A physician is highly skilled in a specific advanced procedure through self-study and unofficial observation. However, the Medical Council has not granted them the specific authorization to perform it. Which regulatory principle applies here?",
    "correct": "Competence does not equal permission; practice must be authorized.",
    "incorrect": [
      "Competence equals permission to practice.",
      "\"Good intention\" overrides the need for formal licensing.",
      "Authorization is only required for practitioners in the public sector."
    ]
  },
  {
    "id": 194,
    "question": "194) Which entity is primarily empowered by the 2016 Law to hold health practitioners accountable for professional misconduct and to manage licensing?",
    "correct": "Professional Councils (e.g., Medical Council of Cambodia).",
    "incorrect": [
      "The National Assembly.",
      "The Ministry of Interior.",
      "The Hospital Management Committee."
    ]
  },
  {
    "id": 195,
    "question": "195) A doctor provides medical services in a remote village without a license, arguing that their \"good intentions\" to help the poor should exempt them from the 2016 Law. How does the law address this?",
    "correct": "Good intention is not enough; practice must be legal, competent, and authorized.",
    "incorrect": [
      "Intention is a valid defense against licensing requirements.",
      "The law only applies to practitioners who charge a fee for services.",
      "Practice is legal if the village chief provides a written waiver."
    ]
  },
  {
    "id": 196,
    "question": "196) In the 2024 regulatory framework, the \"Scope of Practice\" is defined by which three essential pillars?",
    "correct": "Educated, Competent, and Authorized.",
    "incorrect": [
      "University degree, Residency, and Internship.",
      "Knowledgeable, Efficient, and Ethical.",
      "Nominated, Qualified, and Licensed."
    ]
  },
  {
    "id": 197,
    "question": "197) Dr. Nita, a general practitioner, attends a two-day \"filler workshop\" and begins performing cosmetic injections in her clinic. She does not hold a formal certification or Council authorization for cosmetic surgery. If a complication occurs, what is the primary regulatory failure?",
    "correct": "Violation of the Scope of Practice by acting without formal authorization.",
    "incorrect": [
      "Lack of high-quality equipment in the private clinic.",
      "Failure to provide the patient with a refund for the complication.",
      "Inadequate communication regarding the price of the procedure."
    ]
  },
  {
    "id": 198,
    "question": "198) What is the legal and professional definition of the \"Standard of Practice\" according to the 2024 guidelines?",
    "correct": "The minimum acceptable level of professional performance.",
    "incorrect": [
      "The highest possible clinical outcome achievable in modern medicine.",
      "The average performance of practitioners within a specific province.",
      "Following international guidelines regardless of local Cambodian laws."
    ]
  },
  {
    "id": 199,
    "question": "199) A General Practitioner (GP) is presented with a patient showing symptoms of a rare neurodegenerative disease. According to the 2024 Standards, the GP's primary duty is to:",
    "correct": "Refer the patient to a specialist when the case exceeds their competence.",
    "incorrect": [
      "Attempt a trial of medication to see if the patient improves.",
      "Conduct independent research and treat the patient to build competence.",
      "Ask the patient to wait until the GP completes a relevant training course."
    ]
  },
  {
    "id": 200,
    "question": "200) Which of the following is a mandatory component of the 2024 Standard of Practice?",
    "correct": "Maintaining accurate and timely documentation of patient care.",
    "incorrect": [
      "Achieving the highest possible clinical outcome for every patient.",
      "Marketing clinical success stories on personal social media pages.",
      "Using the most expensive medications to ensure the best care."
    ]
  },



  {
    "id": 201,
    "question": "201) Dr. Vannak, a GP in a rural hospital with no surgeon, encounters a patient with a ruptured appendix. The referral will take 4 hours, and the patient is unstable. Dr. Vannak has only observed this surgery. Which action aligns with the 2024 professional standards?",
    "correct": "Stabilize the patient, seek real-time remote advice from a surgeon, and refer immediately.",
    "incorrect": [
      "Immediately attempt the surgery as \"emergency necessity\" always overrides the law.",
      "Delegate the surgery to a senior nurse who has more years of experience.",
      "Perform the surgery alone but only if the family signs a liability waiver."
    ]
  },
  {
    "id": 202,
    "question": "202) The 2024 Standards of Practice are designed to ensure that healthcare provided in Cambodia is:",
    "correct": "Safe, effective, ethical, and of high quality for all.",
    "incorrect": [
      "Primarily focused on the financial sustainability of the hospital.",
      "Reserved for those who can provide informed consent.",
      "Exclusive to urban centers with specialized equipment."
    ]
  },
  {
    "id": 203,
    "question": "203) Who determines the \"Scope of Practice\" for a health professional in Cambodia?",
    "correct": "Laws, Professional/Medical Councils, and formal Education/Training.",
    "incorrect": [
      "The practitioner themselves based on their years of experience.",
      "The patient's family based on their specific healthcare needs.",
      "The Director of the hospital based on daily staffing needs."
    ]
  },
  {
    "id": 204,
    "question": "204) Dara, a Year 6 medical student, is left alone in a ward. A patient's family demands he prescribe a sedative. Dara is unsure of the dosage and his authority. His professional responsibility is to:",
    "correct": "Know his limitations, refuse to act beyond his scope, and seek immediate supervision.",
    "incorrect": [
      "Prescribe the medication to prevent family anger.",
      "Ask a medical assistant to sign the prescription for him.",
      "Guess the dosage based on previous observations of the doctor."
    ]
  },
  {
    "id": 205,
    "question": "205) In the event of a medical error involving a student acting under the \"verbal instruction\" of a busy supervisor, who holds the ultimate legal and professional accountability?",
    "correct": "The supervising doctor, as delegation does not transfer responsibility.",
    "incorrect": [
      "The student, as they performed the physical act.",
      "The patient, for agreeing to be treated by a student.",
      "The university where the student is enrolled."
    ]
  },
  {
    "id": 206,
    "question": "206) A physician posts a photo of a rare skin condition on a public Facebook group to discuss it with colleagues, leaving the patient's face visible. This is:",
    "correct": "A violation of digital professionalism and patient confidentiality.",
    "incorrect": [
      "Acceptable, as it contributes to medical education.",
      "Commendable, as it builds the doctor's professional image.",
      "Acceptable only if the doctor does not name the hospital."
    ]
  },
  {
    "id": 207,
    "question": "207) A resident uses a WhatsApp group to mock a senior professor's surgical technique. What are the potential professional consequences of this digital behavior?",
    "correct": "Loss of trust, harm to professional identity, and potential disciplinary action.",
    "incorrect": [
      "Promotion for demonstrating critical thinking.",
      "No consequences, as social media is considered \"private\" behavior.",
      "A requirement to lead the next surgical seminar."
    ]
  },
  {
    "id": 208,
    "question": "208) A practitioner is asked to perform a lumbar puncture but has not performed one in three years and feels \"rusty.\" Following the \"Clinical Reflection\" logic, the correct sequence of actions is:",
    "correct": "Ask for supervision, consult a senior, or refer appropriately.",
    "incorrect": [
      "Attempt the procedure to regain the skill, then document any errors.",
      "Delegate the procedure to a junior intern to observe their technique.",
      "Tell the patient the procedure is unnecessary to avoid the risk."
    ]
  },
  {
    "id": 209,
    "question": "209) Dr. Sarin is a general practitioner at a rural health center. A patient has a severe limb injury requiring orthopedic surgery. The nearest surgeon is five hours away. Although Dr. Sarin observed a similar operation during internship, he has never performed it independently. The patient's family asks him to \"just try\" the surgery to avoid the transfer. According to the 2024 Scope and Standard of Practice and the 2016 Law on the Regulation of Health Practitioners in Cambodia, what is the most professional and legally appropriate action?",
    "correct": "Stabilize the patient and urgently refer them to the provincial hospital because the procedure is beyond his competence and authorized scope.",
    "incorrect": [
      "Perform the surgery to reduce further pain and act in the patient's best interest (Beneficence).",
      "Attempt the surgery because the patient's family has given consent (Autonomy).",
      "Perform the surgery and document the lack of an available specialist to avoid legal responsibility."
    ]
  },
  {
    "id": 210,
    "question": "210) Which of the following is an identified consequence of \"Poor Practice\" beyond legal imprisonment?",
    "correct": "Loss of Trust and Harm to Patients.",
    "incorrect": [
      "Increased clinic revenue due to faster patient turnover.",
      "Automatic promotion to an administrative role.",
      "Exemption from future professional development requirements."
    ]
  },
  {
    "id": 211,
    "question": "211) Utilitarianism focuses on:",
    "correct": "The consequences of actions and maximizing overall good",
    "incorrect": [
      "Following rules and obligations",
      "Developing good character traits",
      "Respecting patient choices"
    ]
  },
  {
    "id": 212,
    "question": "212) Deontology is best described as:",
    "correct": "Ethics based on duties and moral rules",
    "incorrect": [
      "Ethics based on the greatest happiness principle",
      "Ethics based on personal virtues",
      "Ethics based on evidence-based medicine"
    ]
  },
  {
    "id": 213,
    "question": "213) Virtue ethics focuses on:",
    "correct": "The moral character of the individual",
    "incorrect": [
      "The consequences of actions",
      "The duties of the healthcare provider",
      "Following institutional policies, clinical protocols and rules"
    ]
  },
  {
    "id": 214,
    "question": "214) An ethical dilemma is:",
    "correct": "A situation where two or more ethical principles conflict",
    "incorrect": [
      "A situation where clinical guidelines offer a solution",
      "A disagreement between a patient and a doctor about treatment preferences",
      "A case that can be solved by following hospital policies"
    ]
  },
  {
    "id": 215,
    "question": "215) Which of the following scenarios is an example of an ethical dilemma?",
    "correct": "A patient refuses chemotherapy, but their family insists the doctor proceed with treatment.",
    "incorrect": [
      "A patient requests their medical records and the clinic provides them as required by law.",
      "A physician completes a referral to a specialist as requested by the patient.",
      "A nurse notices a patient is in severe pain but has no standing orders for pain relief."
    ]
  },
  {
    "id": 216,
    "question": "216) A doctor delegates a procedure to a junior colleague who is not fully competent to perform it independently. The patient is harmed. What is the MOST appropriate judgment regarding responsibility?",
    "correct": "Responsibility lies mainly with the delegating doctor for inappropriate delegation and supervision",
    "incorrect": [
      "Responsibility lies mainly with the junior colleague who performed the procedure",
      "Responsibility is shared equally between the doctor and the junior colleague",
      "Responsibility lies with the system rather than individuals"
    ]
  },
  {
    "id": 217,
    "question": "217) Two patients need dialysis, but only one machine is available. One patient has a significantly higher chance of survival with treatment. What is the MOST ethically justifiable approach?",
    "correct": "Allocate the machine to the patient with the better prognosis",
    "incorrect": [
      "Treat the patient who arrived first to ensure fairness in access",
      "Divide treatment time equally between both patients",
      "Select randomly to avoid bias",
      "Prioritize the patient who is younger who has higher chance of survival contributing to more social benefits in the long run"
    ]
  },
  {
    "id": 218,
    "question": "218) A conscious adult patient is assessed to have decision-making capacity and refuses a recommended life-saving surgery after receiving adequate information. The patient's family strongly disagrees and insists that the surgery should proceed. What is the MOST appropriate action?",
    "correct": "Respect the patient's decision after confirming capacity and ensuring informed refusal",
    "incorrect": [
      "Proceed with surgery in the patient's best interest despite refusal",
      "Delay the decision and negotiate with the family until agreement is reached",
      "Seek legal intervention to override the patient's refusal",
      "Allow the family to decide, as they will provide ongoing care"
    ]
  },
  {
    "id": 219,
    "question": "219) In a busy hospital setting, many doctors routinely provide only brief explanations before procedures due to time constraints. A junior doctor adopts this practice without ensuring that patients fully understand the risks and alternatives. Which statement is the MOST accurate ethical judgment?",
    "correct": "Unethical despite being common, as it compromises valid informed consent",
    "incorrect": [
      "Acceptable because it reflects common practice in the institution",
      "Acceptable if patients do not raise concerns or complaints",
      "Justifiable in high workload settings where efficiency is necessary",
      "Acceptable if the procedure is low risk"
    ]
  },
  {
    "id": 220,
    "question": "220) A doctor prescribes a chemotherapy drug that causes significant side effects but offers a high chance of survival. Which principle BEST justifies this action?",
    "correct": "Beneficence",
    "incorrect": [
      "Autonomy",
      "Non-maleficence",
      "Justice"
    ]
  },
  {
    "id": 221,
    "question": "221) A patient previously expressed refusal of a recommended surgery during a consultation. The patient is now unconscious and presents in an emergency where the same intervention is immediately required to save life. No family members are present, and no formal documentation of the prior refusal is available. What is the MOST appropriate action?",
    "correct": "Proceed with life-saving treatment under the presumption of implied consent in emergencies",
    "incorrect": [
      "Respect the prior refusal and withhold treatment",
      "Delay intervention until the patient regains capacity",
      "Wait for family members to provide consent",
      "Transfer the patient to another facility for further decision-making"
    ]
  },
  {
    "id": 222,
    "question": "222) A licensed doctor appears in a commercial skincare advertisement wearing a white coat and presenting general information about skin health. The product is shown but not explicitly claimed to be superior or prescribed by the doctor. What is the MOST accurate ethical concern?",
    "correct": "Potential misuse of professional identity for commercial influence and implicit endorsement",
    "incorrect": [
      "Acceptable if the information provided is accurate and not misleading",
      "Acceptable if no direct endorsement or prescription is made",
      "Acceptable if the activity occurs outside the clinical setting",
      "Only problematic if the product is proven to be unsafe"
    ]
  },
  {
    "id": 223,
    "question": "223) An elderly patient with confusion refuses treatment. It is unclear if they understand the situation. What is the BEST next step?",
    "correct": "Assess decision-making capacity",
    "incorrect": [
      "Respect refusal immediately",
      "Ignore refusal",
      "Ask family to decide"
    ]
  },
  {
    "id": 224,
    "question": "224) You see a colleague posting unprofessional content online about patients. What is the MOST appropriate action?",
    "correct": "Privately address the colleague first",
    "incorrect": [
      "Ignore it",
      "Publicly criticize them",
      "Inform the head of department"
    ]
  },
  {
    "id": 225,
    "question": "225) A doctor performs a procedure outside their formal training due to lack of specialists in a rural area. What is the BEST ethical judgment?",
    "correct": "Justifiable only if within competence and necessity",
    "incorrect": [
      "Always acceptable in low-resource settings",
      "Always unethical",
      "Acceptable if patient consents"
    ]
  },
  {
    "id": 226,
    "question": "226) A patient asks about their terminal diagnosis. The family asks the doctor not to tell them. What is the BEST approach?",
    "correct": "Assess patient preference for information",
    "incorrect": [
      "Follow family request",
      "Tell patient everything immediately",
      "Avoid discussion"
    ]
  },
  {
    "id": 227,
    "question": "227) Which of the following BEST explains the primary purpose of the Law on Regulation of Health Practitioners 2016 in Cambodia?",
    "correct": "To protect the public by ensuring practitioners are qualified, competent, and fit to practice",
    "incorrect": [
      "To establish standardized procedures for registration, licensing, and disciplinary oversight of health practitioners",
      "To strengthen the authority and independence of Medical Council of Cambodia in regulating doctors",
      "To provide a legal framework for managing professional misconduct and complaints against healthcare providers"
    ]
  },
  {
    "id": 228,
    "question": "228) A doctor possesses a valid medical doctor diploma recognized by the Ministry of Health and has registered with the Medical Council of Cambodia and currently is still applying for license. Which statement is MOST accurate?",
    "correct": "The doctor cannot legally practice medicine independently",
    "incorrect": [
      "The doctor may legally practice under supervision",
      "The doctor may practice only in public hospitals",
      "The doctor may practice if patients are informed"
    ]
  },
  {
    "id": 229,
    "question": "229) Which of the following BEST distinguishes \"registration\" from a \"health practitioner license\"?",
    "correct": "Registration confirms professional identity, while the license authorizes practice",
    "incorrect": [
      "Registration is optional, while licensing is mandatory",
      "Registration is issued by the Ministry of Health, while licenses are issued by Medical Council of Cambodia",
      "Registration applies only to specialists"
    ]
  },
  {
    "id": 230,
    "question": "230) A physician develops severe alcohol dependence that begins affecting clinical judgment and patient safety. Under the concept of fitness to practice in the Law on Regulation of Health Professionals 2016, what is the MOST appropriate concern?",
    "correct": "Impairment affecting judgment and safe practice may render the physician unfit to practice professionally",
    "incorrect": [
      "The physician may continue practicing if clinical knowledge and technical skills remain adequate",
      "Regulatory intervention is justified only if the physician has committed a criminal offense related to alcohol use",
      "Personal health conditions should generally remain outside professional regulatory oversight unless patients formally complain"
    ]
  },
  {
    "id": 231,
    "question": "231) Which of the following situations BEST represents professional misconduct?",
    "correct": "A doctor knowingly issues a false medical certificate",
    "incorrect": [
      "A doctor continues working while experiencing fatigue and emotional exhaustion after repeated overnight duties",
      "A doctor makes a prescribing error despite exercising reasonable clinical care and following accepted standards",
      "A doctor adopts a different but evidence-supported treatment approach from that preferred by a senior colleague"
    ]
  },
  {
    "id": 232,
    "question": "232) A patient complains that a physician repeatedly prescribed medications without proper examination. Which institution is MOST likely to address the concern first?",
    "correct": "Medical Council of Cambodia",
    "incorrect": [
      "Ministry of Health",
      "Hospital",
      "Court"
    ]
  },
  {
    "id": 233,
    "question": "233) Which institution is primarily responsible for issuing a Doctor of Medicine (MD) diploma in Cambodia?",
    "correct": "Medical school",
    "incorrect": [
      "Ministry of Health",
      "Medical Council of Cambodia",
      "Cambodian Medical Association"
    ]
  },
  {
    "id": 234,
    "question": "234) A health practitioner continues practicing despite repeated concerns that cognitive impairment is affecting clinical judgment and placing patients at risk. What ethical principle MOST strongly justifies regulatory intervention?",
    "correct": "The duty to protect patient safety and maintain public trust in the healthcare profession",
    "incorrect": [
      "Respect for the doctor's autonomy, professional independence and right to continue working",
      "The obligation to maintain collegial support and avoid stigmatizing impaired practitioners",
      "The importance of preserving the practitioner's professional reputation"
    ]
  },
  {
    "id": 235,
    "question": "235) Which of the following BEST reflects the relationship between medical qualification and licensure?",
    "correct": "Licensure and regulation remain necessary even after graduation",
    "incorrect": [
      "A medical degree alone automatically grants lifelong authority to practice",
      "Registration replaces the need for professional competence",
      "Clinical experience alone is sufficient for legal practice"
    ]
  },
  {
    "id": 236,
    "question": "236) A doctor unknowingly allows another person to use their expired license certificate to obtain employment in a clinic. Which concern is MOST relevant?",
    "correct": "Risk of unlawful practice and erosion of public trust in professional regulation and licensure",
    "incorrect": [
      "Failure to maintain adequate oversight of professional credentials, potentially compromising patient safety",
      "Primarily an employment issue that should be resolved internally by the clinic administration",
      "A minor administrative lapse unless direct patient harm can be demonstrated"
    ]
  },
  {
    "id": 237,
    "question": "237) Which of the following BEST reflects the relationship between medical qualification and licensure?",
    "correct": "Graduation with a MD diploma establishes academic qualification, while registration and licensure are still required for lawful professional practice",
    "incorrect": [
      "A medical degree is generally sufficient for independent practice unless concerns about misconduct later arise",
      "Continued clinical experience may substitute for formal registration and renewal requirements once competence is established",
      "Licensure primarily confirms completion of medical education rather than ongoing professional accountability and fitness to practice"
    ]
  },
  {
    "id": 238,
    "question": "238) Which of the following BEST describes the ethical significance of licensing and professional regulation?",
    "correct": "They help ensure minimum standards of competence, accountability, and patient safety in professional practice",
    "incorrect": [
      "They provide a structured system for recognizing qualified practitioners and maintaining public confidence in the profession",
      "They primarily serve to protect the professional autonomy and social status of healthcare practitioners",
      "They function mainly as administrative mechanisms for monitoring workforce participation and legal compliance"
    ]
  },
  {
    "id": 239,
    "question": "239) A doctor posts online that professional regulation is unnecessary because \"patients can judge competence themselves.\" What is the STRONGEST counterargument?",
    "correct": "Patients and the public may not have sufficient expertise to independently assess professional competence, safety, and ethical practice",
    "incorrect": [
      "Professional regulation is necessary because healthcare decisions should be determined primarily by regulatory authorities rather than patient judgment",
      "Public trust in healthcare depends mainly on maintaining the reputation and authority of the medical profession",
      "Licensing and regulation are important mainly because they help standardize administrative and legal oversight of healthcare practice"
    ]
  },
  {
    "id": 240,
    "question": "240) A physician submits faked continuing professional development (CPD) certificates to renew a professional license. Which professional attribute is MOST directly violated?",
    "correct": "Integrity",
    "incorrect": [
      "Accountability",
      "Commitment to excellence",
      "Professional responsibility"
    ]
  },
  {
    "id": 241,
    "question": "241) A physician is asked to treat a patient outside the physician's approved scope of practice. What is the most appropriate action?",
    "correct": "Refer the patient to a qualified practitioner",
    "incorrect": [
      "Perform the procedure to avoid delay",
      "Allow a nurse to perform the procedure independently",
      "Perform the procedure after obtaining verbal consent"
    ]
  },
  {
    "id": 242,
    "question": "242) The primary purpose of professional regulation is to:",
    "correct": "Protect public health and patient safety",
    "incorrect": [
      "Increase physician income",
      "Promote hospital reputation",
      "Reduce healthcare costs"
    ]
  },
  {
    "id": 243,
    "question": "243) Which document establishes the ethical obligations of physicians?",
    "correct": "Physicians' Code of Ethics",
    "incorrect": [
      "Hospital policy manual",
      "Employment contract",
      "Medical record"
    ]
  },
  {
    "id": 244,
    "question": "244) A physician discloses confidential patient information without consent. This is justified only when:",
    "correct": "Required by law or to prevent serious harm",
    "incorrect": [
      "The patient's relatives request it",
      "The physician is curious",
      "The patient has unpaid bills"
    ]
  },
  {
    "id": 245,
    "question": "245) A physician accepts expensive gifts from a pharmaceutical company before prescribing its products. This is an example of:",
    "correct": "Conflict of interest",
    "incorrect": [
      "Beneficence",
      "Professional collaboration",
      "Quality improvement"
    ]
  },
  {
    "id": 246,
    "question": "246) Before an elective surgical procedure, informed consent requires:",
    "correct": "Explanation of risks, benefits, and alternatives",
    "incorrect": [
      "Patient signature only",
      "Family approval only",
      "Nurse approval"
    ]
  },
  {
    "id": 247,
    "question": "247) Which principle requires physicians to avoid causing unnecessary harm?",
    "correct": "Non-maleficence",
    "incorrect": [
      "Justice",
      "Fidelity",
      "Accountability"
    ]
  },
  {
    "id": 248,
    "question": "248) A physician intentionally falsifies a patient's medical record. This behavior is:",
    "correct": "Professional misconduct",
    "incorrect": [
      "Acceptable if corrected later",
      "Quality assurance",
      "Ethical practice"
    ]
  },
  {
    "id": 249,
    "question": "249) A licensed physician who changes workplace should:",
    "correct": "Inform the appropriate regulatory authority if required",
    "incorrect": [
      "Continue working without notification",
      "Notify only colleagues",
      "Wait until license renewal"
    ]
  },
  {
    "id": 250,
    "question": "250) Which action best demonstrates respect for patient autonomy?",
    "correct": "Respecting an informed patient's decision",
    "incorrect": [
      "Choosing treatment without discussion",
      "Following only family wishes",
      "Refusing patient questions"
    ]
  },
  {
    "id": 251,
    "question": "251) Practicing medicine without valid registration primarily violates:",
    "correct": "Health professional regulations",
    "incorrect": [
      "Financial regulations",
      "Hospital policy only",
      "Insurance policy"
    ]
  },
  {
    "id": 252,
    "question": "252) A physician notices a colleague repeatedly practicing while intoxicated. The most appropriate action is to:",
    "correct": "Report through appropriate professional channels",
    "incorrect": [
      "Ignore the behavior",
      "Discuss it with patients",
      "Post it on social media"
    ]
  },
  {
    "id": 253,
    "question": "253) Professional accountability means physicians are responsible for:",
    "correct": "Their clinical decisions and professional conduct",
    "incorrect": [
      "Hospital profits only",
      "Patient financial status",
      "Government policy"
    ]
  },
  {
    "id": 254,
    "question": "254) The best example of maintaining patient confidentiality is:",
    "correct": "Accessing records only when involved in care",
    "incorrect": [
      "Discussing cases in elevators",
      "Sharing records with friends",
      "Posting anonymized photos without permission"
    ]
  },
  {
    "id": 255,
    "question": "255) Which action best reflects professionalism?",
    "correct": "Respecting patients regardless of social status",
    "incorrect": [
      "Accepting bribes for faster service",
      "Refusing emergency patients",
      "Ignoring clinical guidelines"
    ]
  },
  {
    "id": 256,
    "question": "256) A physician makes a medication error. The most ethical response is to:",
    "correct": "Inform the patient and manage the consequences appropriately",
    "incorrect": [
      "Hide the mistake",
      "Blame the pharmacist",
      "Alter the medical record"
    ]
  },
  {
    "id": 257,
    "question": "257) Continuing professional development is primarily intended to:",
    "correct": "Maintain and improve professional competence",
    "incorrect": [
      "Increase vacation time",
      "Reduce working hours",
      "Increase private income"
    ]
  },
  {
    "id": 258,
    "question": "258) When treating a minor, informed consent is generally obtained from:",
    "correct": "Parent or legal guardian (unless exceptions apply)",
    "incorrect": [
      "The media",
      "Hospital director",
      "Other patients"
    ]
  },
  {
    "id": 259,
    "question": "259) Which principle promotes fair and equitable treatment of patients?",
    "correct": "Justice",
    "incorrect": [
      "Confidentiality",
      "Fidelity",
      "Compassion"
    ]
  },
  {
    "id": 260,
    "question": "260) A physician advertises guaranteed cure rates without scientific evidence. This is:",
    "correct": "Professional misconduct",
    "incorrect": [
      "Ethical marketing",
      "Evidence-based practice",
      "Patient advocacy"
    ]
  },
  {
    "id": 261,
    "question": "261) A physician is requested by a patient's employer to disclose the patient's diagnosis without permission. What is the most appropriate response?",
    "correct": "Refuse unless patient consents or law requires",
    "incorrect": [
      "Disclose immediately",
      "Tell coworkers",
      "Provide verbal summary"
    ]
  },
  {
    "id": 262,
    "question": "262) Which best demonstrates integrity in medical practice?",
    "correct": "Providing truthful and accurate information",
    "incorrect": [
      "Hiding errors",
      "Altering records",
      "Accepting referral payments"
    ]
  },
  {
    "id": 263,
    "question": "263) Refusing to treat because of religion violates:",
    "correct": "Justice",
    "incorrect": [
      "Beneficence",
      "Confidentiality",
      "Accountability"
    ]
  },
  {
    "id": 264,
    "question": "264) The main purpose of maintaining accurate medical records is to:",
    "correct": "Support continuity of care and legal documentation",
    "incorrect": [
      "Increase revenue",
      "Reduce workload",
      "Advertise services"
    ]
  },
  {
    "id": 265,
    "question": "265) A physician delegates a procedure to an unqualified assistant. Why is the physician responsible?",
    "correct": "Physicians remain accountable for delegation",
    "incorrect": [
      "Delegation removes responsibility",
      "Assistant solely responsible",
      "Patient accepted risk"
    ]
  },
  {
    "id": 266,
    "question": "266) Which is professional misconduct?",
    "correct": "Practicing under the influence",
    "incorrect": [
      "Maintaining confidentiality",
      "Continuing education",
      "Consulting colleagues"
    ]
  },
  {
    "id": 267,
    "question": "267) Receiving another patient's confidential report by mistake, the physician should:",
    "correct": "Return/delete per policy",
    "incorrect": [
      "Read it",
      "Share it",
      "Post it"
    ]
  },
  {
    "id": 268,
    "question": "268) Beneficence requires physicians to:",
    "correct": "Act in patient's best interests",
    "incorrect": [
      "Follow family wishes",
      "Maximize profits",
      "Avoid difficult patients"
    ]
  },
  {
    "id": 269,
    "question": "269) A competent patient refuses treatment. The physician should:",
    "correct": "Respect the informed refusal",
    "incorrect": [
      "Force treatment",
      "Call security",
      "Ignore"
    ]
  },
  {
    "id": 270,
    "question": "270) Public trust is promoted by:",
    "correct": "Honest ethical competent practice",
    "incorrect": [
      "Guaranteed success ads",
      "Financial incentives",
      "Unnecessary investigations"
    ]
  },
  {
    "id": 271,
    "question": "271) A colleague forged a license. You should:",
    "correct": "Report appropriately",
    "incorrect": [
      "Ignore",
      "Warn patients",
      "Post online"
    ]
  },
  {
    "id": 272,
    "question": "272) Conflict of interest example:",
    "correct": "Financially motivated prescribing",
    "incorrect": [
      "Conference",
      "Consultation",
      "Ethics-approved research"
    ]
  },
  {
    "id": 273,
    "question": "273) Professional licensing ensures physicians:",
    "correct": "Are competent to practice safely",
    "incorrect": [
      "Earn equal salaries",
      "Work privately",
      "Receive funding"
    ]
  },
  {
    "id": 274,
    "question": "274) Before publishing a patient photograph:",
    "correct": "Written informed consent",
    "incorrect": [
      "Nurse permission",
      "Security approval",
      "Another physician approval"
    ]
  },
  {
    "id": 275,
    "question": "275) Respect for colleagues is shown by:",
    "correct": "Respectful collaboration",
    "incorrect": [
      "Humiliating juniors",
      "Ignoring consults",
      "Withholding information"
    ]
  },
  {
    "id": 276,
    "question": "276) Knowingly issuing a false medical certificate is:",
    "correct": "Professional misconduct",
    "incorrect": [
      "Acceptable",
      "Advocacy",
      "Flexible administration"
    ]
  },
  {
    "id": 277,
    "question": "277) Responsibility for maintaining competence belongs to:",
    "correct": "The physician",
    "incorrect": [
      "Family",
      "Accountant",
      "Insurer"
    ]
  },
  {
    "id": 278,
    "question": "278) Patient privacy is best protected by:",
    "correct": "Sharing only with authorized care team",
    "incorrect": [
      "Public discussions",
      "Friends",
      "Social media"
    ]
  },
  {
    "id": 279,
    "question": "279) If beliefs conflict with lawful treatment:",
    "correct": "Ensure continuity via appropriate referral",
    "incorrect": [
      "Abandon patient",
      "Insult patient",
      "Refuse future care"
    ]
  },
  {
    "id": 280,
    "question": "280) The ultimate goal of medical professionalism is:",
    "correct": "Protect patients with safe ethical care",
    "incorrect": [
      "Increase authority",
      "Reduce oversight",
      "Increase income"
    ]
  }

  
];
const dataMET03 = [];
const dataMET04 = [];









