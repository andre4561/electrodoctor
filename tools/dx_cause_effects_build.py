# SPDX-License-Identifier: AGPL-3.0-or-later
"""Дополнения «причина → следствия» для Настройки → Причина.

Пишет docs/data/dx-cause-effects.json: для каждого PR — типичные следствия
(названия). Кабинет склеивает их с инверсией roleCauses из diagnoses.json:
если диагноз есть в каталоге — ссылка, иначе текст без ссылки.

Запуск: python tools/dx_cause_effects_build.py
"""
from __future__ import annotations

import json
import os
import re
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DX = os.path.join(ROOT, "docs", "data", "diagnoses.json")
OUT = os.path.join(ROOT, "docs", "data", "dx-cause-effects.json")

# stem PR → типичные следствия (рус. названия; часть есть в каталоге, часть — нет)
EXTRA: dict[str, list[str]] = {
    "covid-19-coronavirus-disease-of-2019": [
        "Постковидное состояние (длительный COVID)", "pneumonia", "myocarditis",
        "Тромбоэмболия лёгочной артерии", "Острый респираторный дистресс-синдром",
        "Мультисистемный воспалительный синдром", "Сахарный диабет",
    ],
    "mpox-monkeypox": ["Рубцы кожи", "Вторичная бактериальная инфекция кожи", "Кератит", "encephalitis"],
    "mrsa-infection": [
        "sepsis", "pneumonia", "Остеомиелит", "Инфекционный (септический) артрит",
        "infectious-endocarditis", "abscess",
    ],
    "abscess": ["sepsis", "Свищ", "Хроническое нагноение"],
    "bartholin-gland-abscess": ["sepsis", "Хронический бартолинит", "Свищ"],
    "breast-abscess": ["sepsis", "Свищ молочной железы", "mastitis"],
    "anorectal-abscess": ["anal-fistula", "sepsis", "Недержание кала"],
    "aspergillosis": ["pneumonia", "Хроническая лёгочная аспергиллёма", "Инвазивный аспергиллёз", "Аллергический бронхолёгочный аспергиллёз"],
    "hashimoto-s-autoimmune-thyroiditis": [
        "hypothyroidism", "Зоб", "thyroid-cancer", "Другие аутоиммунные болезни",
    ],
    "bacterial-vaginosis": [
        "inflammatory-diseases-of-the-pelvic-organs", "premature-birth",
        "Послеродовый эндометрит", "Повышенный риск ИППП",
    ],
    "bacterial-folliculitis": ["the-boil", "Карбункул", "Целлюлит (инфекция кожи и подкожной клетчатки)"],
    "rabies": ["encephalitis", "Смертельный исход без вакцинации", "Паралич"],
    "cat-scratch-disease": ["Лимфаденит", "encephalitis", "infectious-endocarditis", "Окулогандулярный синдром"],
    "creutzfeldtjakob-disease": ["Быстро прогрессирующая деменция", "Миоклонус", "Акинетический мутизм"],
    "lyme-disease": [
        "Хронический артрит", "Нейроборрелиоз", "myocarditis", "АВ-блокада",
        "Хроническая усталость",
    ],
    "legionnaires-disease": ["pneumonia", "respiratory-failure", "Острое повреждение почек", "sepsis"],
    "chagas-disease": ["Дилатационная кардиомиопатия", "Мегаэзофагус", "Мегаколон", "Нарушения проводимости сердца"],
    "warts": ["Распространение на соседнюю кожу", "Психологический дискомфорт"],
    "botulism": ["Дыхательный паралич", "Двусторонний птоз", "Задержка мочи", "Вегетативная дисфункция"],
    "vaginitis": ["Диспареуния", "Вторичная инфекция", "inflammatory-diseases-of-the-pelvic-organs"],
    "chicken-pox": [
        "Опоясывающий лишай (герпес зостер)", "pneumonia", "encephalitis",
        "Вторичная бактериальная инфекция кожи", "Синдром Рейе (при салицилатах у детей)",
    ],
    "human-papillomavirus-hpv": [
        "anogenital-warts", "cervical-intraepithelial-neoplasia",
        "cervical-cancer", "Рак заднего прохода", "Рак ротоглотки",
    ],
    "viral-hemorrhagic-fevers": ["shock", "Полиорганная недостаточность", "ДВС-синдром", "Острое повреждение почек"],
    "hiv-infection": [
        "Оппортунистические инфекции при ВИЧ", "Пневмоцистная пневмония", "Туберкулёз",
        "cytomegalovirus-infection", "toxoplasmosis", "kaposi-sarcoma",
        "Неходжкинская лимфома", "ВИЧ-ассоциированная нейрокогнитивная дисфункция",
        "Истощение (wasting)", "Себорейный дерматит",
    ],
    "inflammatory-diseases-of-the-pelvic-organs": [
        "infertility", "ectopic-pregnancy", "Хроническая тазовая боль",
        "Тубоовариальный абсцесс", "peritonitis",
    ],
    "gangrene": ["sepsis", "Ампутация", "Газовая гангрена", "Полиорганная недостаточность"],
    "haemophilus-influenzae-infection": ["meningitis", "Эпиглоттит", "pneumonia", "sepsis", "Целлюлит (инфекция кожи и подкожной клетчатки)"],
    "genital-herpes": ["Рецидивирующие язвы", "Асептический менингит", "Неонатальный герпес", "Диспареуния"],
    "hepatitis": ["cirrhosis-of-the-liver", "Гепатоцеллюлярная карцинома", "Печёночная недостаточность", "Хронический гепатит"],
    "hepatitis-a": ["Острая печёночная недостаточность", "Холестатический гепатит", "Рецидив желтухи"],
    "hepatitis-b": [
        "Хронический гепатит B", "cirrhosis-of-the-liver", "Гепатоцеллюлярная карцинома",
        "Полиартериит", "Мембранозная нефропатия",
    ],
    "hepatitis-c": [
        "Хронический гепатит C", "cirrhosis-of-the-liver", "Гепатоцеллюлярная карцинома",
        "Криоглобулинемический васкулит", "lymphoma",
    ],
    "histoplasmosis": ["Хроническая лёгочная инфекция", "Диссеминированный гистоплазмоз", "Медиастинальный фиброз"],
    "head-lice": ["Вторичная пиодермия", "Лимфаденит затылочный", "Бессонница из‑за зуда"],
    "gonorrhea": [
        "inflammatory-diseases-of-the-pelvic-organs", "urethritis", "epididymitis",
        "Диссеминированная гонококковая инфекция", "Инфекционный (септический) артрит",
        "infertility", "Неонатальный конъюнктивит",
    ],
    "flu": [
        "pneumonia", "myocarditis", "encephalitis", "Отит", "Обострение ХОБЛ и астмы",
        "Синдром Гийена–Барре", "myositis",
    ],
    "h1n1-flu-swine-flu": ["pneumonia", "ОРДС", "myocarditis", "sepsis"],
    "dacryocystitis": ["Флегмона орбиты", "Свищ слёзного мешка", "conjunctivitis", "preseptal-cellulite"],
    "dermatophytosis-ringworm": ["onychomycosis", "Целлюлит (инфекция кожи и подкожной клетчатки)", "Хронический дерматофитный дерматит"],
    "diarrhea": ["dehydration", "Острое повреждение почек", "Электролитные нарушения", "Гемолитико-уремический синдром"],
    "diphtheria": ["myocarditis", "Нейропатия", "Обструкция дыхательных путей", "kidney-failure"],
    "impetigo": ["Целлюлит (инфекция кожи и подкожной клетчатки)", "Постстрептококковый гломерулонефрит", "Рубцы"],
    "urinary-tract-infections": [
        "acute-pyelonephritis", "sepsis", "Абсцесс почки", "chronic-kidney-disease",
        "Рецидивирующие ИМП",
    ],
    "e-coli-infections": [
        "Гемолитико-уремический синдром", "sepsis", "Пиелонефрит", "peritonitis",
        "Менингит у новорождённых",
    ],
    "infectious-septic-arthritis": ["Разрушение сустава", "Остеомиелит", "sepsis", "Хронический артрит"],
    "infectious-keratitis": ["Перфорация роговицы", "Эндофтальмит", "Слепота", "Рубцы роговицы"],
    "infectious-mononucleosis": [
        "rupture-of-the-spleen", "hepatitis", "Обструкция дыхательных путей",
        "Гемолитическая анемия", "Тромбоцитопения",
    ],
    "infection-with-clostridioides-difficile": ["Токсический мегаколон", "Перфорация кишки", "sepsis", "Рецидивирующий колит C. difficile"],
    "infection-with-helicobacter-pylori": [
        "peptic-ulcer", "Хронический гастрит", "stomach-cancer", "MALT-лимфома желудка",
        "iron-deficiency-anemia",
    ],
    "mycoplasma-genitalium-infection": ["urethritis", "cervicitis", "inflammatory-diseases-of-the-pelvic-organs", "infertility"],
    "campylobacteriosis": ["Синдром Гийена–Барре", "reactive-arthritis", "sepsis", "diarrhea"],
    "candidiasis": [
        "Инвазивный кандидоз", "Кандидемия", "Эзофагит кандидозный", "Хронический кандидоз кожи и слизистых",
    ],
    "whooping-cough": ["pneumonia", "Апноэ у младенцев", "Энцефалопатия", "Перелом рёбер от кашля", "Средний отит"],
    "molluscum-contagiosum": ["Вторичная инфекция", "Конъюнктивит при локализации у глаза", "Распространение высыпаний"],
    "conjunctivitis": ["Кератит", "Рубцы конъюнктивы", "Снижение зрения при тяжёлом течении"],
    "measles": ["pneumonia", "encephalitis", "Подострый склерозирующий панэнцефалит", "Средний отит", "diarrhea", "Слепота"],
    "rubella": ["Врождённый синдром краснухи", "arthritis", "encephalitis", "Тромбоцитопения"],
    "cryptosporidiosis": ["Хроническая диарея при иммунодефиците", "dehydration", "Холангит у ВИЧ"],
    "croup": ["respiratory-failure", "Интубация", "Вторичная бактериальная пневмония"],
    "leishmaniasis": ["Висцеральный лейшманиоз", "Деструкция хрящей лица", "Вторичные инфекции", "anemia"],
    "listeriosis-infections": ["meningitis", "Сепсис новорождённых", "miscarriage", "encephalitis", "infectious-endocarditis"],
    "dengue-fever": ["Денге геморрагическая лихорадка", "shock", "Полиорганная недостаточность", "Кровотечения"],
    "valley-fever": ["Хроническая лёгочная инфекция", "Диссеминированный кокцидиоидомикоз", "meningitis"],
    "west-nile-fever": ["encephalitis", "Острый вялый паралич", "meningitis", "Длительная слабость"],
    "zika-fever": ["Микроцефалия плода", "Синдром Гийена–Барре", "conjunctivitis", "Артралгии"],
    "pubic-lice": ["Вторичная пиодермия", "Реактивный зуд"],
    "giardiasis": ["Мальабсорбция", "Хроническая диарея", "Лактазная недостаточность", "Задержка роста у детей"],
    "malaria": ["Церебральная малярия", "Острое повреждение почек", "Тяжёлая анемия", "ОРДС", "hypoglycemia", "rupture-of-the-spleen"],
    "mastitis": ["breast-abscess", "sepsis", "Прекращение грудного вскармливания"],
    "meningitis": [
        "Смерть", "Тугоухость и глухота", "epilepsy", "hydrocephalus",
        "Когнитивные нарушения", "stroke", "sepsis",
    ],
    "meningococcal-infection": ["meningitis", "sepsis", "ДВС-синдром", "Некроз кожи и конечностей", "Надпочечниковая недостаточность (Уотерхаус–Фридериксен)"],
    "tinea-pedis-athlete-s-foot": ["onychomycosis", "Целлюлит (инфекция кожи и подкожной клетчатки)", "Эризипелоид стопы"],
    "myocarditis": ["Дилатационная кардиомиопатия", "heart-failure", "arrhythmia", "Внезапная смерть", "Кардиогенный шок"],
    "smallpox": ["Рубцы", "Слепота", "encephalitis", "Смерть"],
    "non-tuberculosis-mycobacterial-infections": ["Хроническая пневмония", "Диссеминированная инфекция при ВИЧ", "Лимфаденит"],
    "norovirus-infection": ["dehydration", "Острое повреждение почек", "Вспышки в коллективах"],
    "onychomycosis": ["Деформация ногтей", "Целлюлит (инфекция кожи и подкожной клетчатки)", "Хронический микоз стоп"],
    "shingles-herpes-zoster": [
        "Постгерпетическая невралгия", "Офтальмогерпес", "Менингоэнцефалит",
        "Синдром Рамсея–Ханта", "Диссеминированный зостер при иммунодефиците",
    ],
    "opportunistic-infections-with-hiv": ["sepsis", "respiratory-failure", "Прогрессирование ВИЧ", "Кахексия"],
    "osteomyelitis": ["sepsis", "Хронический остеомиелит", "Патологический перелом", "Ампутация", "Инфекционный (септический) артрит"],
    "anogenital-warts": ["Рецидивы", "Рак заднего прохода", "cervical-intraepithelial-neoplasia", "Кровотечение"],
    "acute-bacterial-prostatitis": ["sepsis", "Абсцесс простаты", "chronic-bacterial-prostatitis", "Задержка мочи"],
    "acute-bacterial-sialoadenitis": ["Абсцесс слюнной железы", "sepsis", "Свищ", "Ксеростомия"],
    "acute-bacterial-cystitis": ["acute-pyelonephritis", "sepsis", "Рецидивирующие ИМП", "Эмфизематозный цистит"],
    "acute-bronchiolitis-in-children": ["respiratory-failure", "Апноэ", "Вторичная пневмония", "Повышенный риск астмы"],
    "acute-bronchitis": ["pneumonia", "Обострение ХОБЛ", "Длительный кашель"],
    "acute-flaccid-myelitis": ["Стойкий паралич", "respiratory-failure", "scoliosis", "Нейрогенный мочевой пузырь"],
    "acute-gastroenteritis": ["dehydration", "Острое повреждение почек", "sepsis", "Гемолитико-уремический синдром"],
    "acute-laryngitis": ["Обструкция дыхательных путей", "Афония", "Вторичная инфекция"],
    "acute-lymphadenitis": ["Абсцесс лимфоузла", "sepsis", "Целлюлит (инфекция кожи и подкожной клетчатки)"],
    "acute-lymphangitis": ["sepsis", "Целлюлит (инфекция кожи и подкожной клетчатки)", "Тромбофлебит"],
    "acute-pyelonephritis": ["sepsis", "Абсцесс почки", "Острое повреждение почек", "Рубцевание почки", "chronic-kidney-disease"],
    "acute-pharyngitis": ["Паратонзиллярный абсцесс", "Острый средний отит", "Постстрептококковый гломерулонефрит", "Острая ревматическая лихорадка"],
    "acute-cholangitis": ["sepsis", "Абсцесс печени", "Печёночная недостаточность", "ДВС-синдром"],
    "pityriasis": ["Рецидивы", "Гипопигментация", "Косметический дефект"],
    "body-lice-pediculosis-corporis": ["Вторичная пиодермия", "Перенос сыпного тифа и возвратного тифа", "Анемия при массивной инфестации"],
    "peptic-ulcer": ["Кровотечение", "Перфорация", "Пенетрация", "Стеноз привратника", "peritonitis"],
    "perianal-streptococcal-dermatitis": ["Анальные трещины", "Рецидивы", "Целлюлит (инфекция кожи и подкожной клетчатки)"],
    "periapical-tooth-abscess": ["Остеомиелит челюсти", "sepsis", "Флегмона лица", "sinusitis-rhinosinusitis", "Медиастинит"],
    "pericoronitis": ["abscess", "Целлюлит (инфекция кожи и подкожной клетчатки)", "Тризм", "sepsis"],
    "peritonitis": ["sepsis", "Полиорганная недостаточность", "Абсцесс брюшной полости", "Спаечная болезнь", "intestinal-obstruction"],
    "pilonidal-disease": ["abscess", "Хронический свищ", "Целлюлит (инфекция кожи и подкожной клетчатки)", "Рецидив после операции"],
    "food-poisoning-with-clostridium-perfringens": ["dehydration", "Некротический энтерит (редко)", "Электролитные нарушения"],
    "bacillus-cereus-food-poisoning": ["dehydration", "Острая почечная недостаточность (редко)", "Рвота и диарея"],
    "pneumococcal-infections": ["pneumonia", "meningitis", "sepsis", "Средний отит", "Синусит (риносинусит)", "Эмпиема плевры"],
    "pneumonia": [
        "sepsis", "respiratory-failure", "Эмпиема плевры", "Абсцесс лёгкого",
        "ОРДС", "Острое повреждение почек",
    ],
    "pneumocystis-pneumonia": ["respiratory-failure", "Пневмоторакс", "Смерть без лечения при ВИЧ"],
    "poliomyelitis-and-post-polio-syndrome": ["Стойкий паралич", "respiratory-failure", "Постполиомиелитный синдром", "scoliosis"],
    "postcovoid-condition-prolonged-covid": [
        "Хроническая усталость", "Когнитивные нарушения", "Одышка", "myocarditis",
        "Тревожные и депрессивные расстройства", "Нарушения обоняния",
    ],
    "preseptal-cellulite": ["Орбитальный целлюлит", "abscess", "meningitis", "Тромбоз кавернозного синуса"],
    "proctitis": ["Стриктура прямой кишки", "Свищ", "Кровотечение", "ВЗОМТ при гонорее/хламидиозе"],
    "herpes-simplex": [
        "Рецидивирующие язвы", "encephalitis", "Кератит", "Неонатальный герпес",
        "Экзема герпетикум", "genital-herpes", "Эритема многоформная",
    ],

    "common-cold": ["Синусит (риносинусит)", "Средний отит", "Обострение астмы", "Вторичная бактериальная инфекция"],
    "avian-influenza": ["Тяжёлая пневмония", "ОРДС", "Полиорганная недостаточность", "Смерть"],
    "fifth-disease-erythema-infectiosum": ["Апластический криз при гемолитических анемиях", "arthritis", "Водянка плода", "Сыпь"],
    "reactive-arthritis": ["Хронический артрит", "Увеит", "Энтезит", "Кератодермия"],
    "respiratory-syncytial-virus-infections": [
        "acute-bronchiolitis-in-children", "pneumonia", "Апноэ у младенцев", "Обострение астмы",
    ],
    "erysipelas": ["sepsis", "Некроз кожи", "lymphedema", "Рецидивирующая рожа", "glomerulonephritis"],
    "rotavirus-infections": ["Тяжёлое обезвоживание", "Судороги на фоне лихорадки", "Инвагинация кишки (редко)"],
    "salmonellosis": [
        "sepsis", "Остеомиелит", "reactive-arthritis", "Аневризма инфицированная", "Носительство",
    ],
    "sepsis": [
        "Септический шок", "ДВС-синдром", "Острое повреждение почек", "ОРДС",
        "Полиорганная недостаточность", "Гангрена конечностей", "Смерть",
    ],
    "sinusitis-rhinosinusitis": ["Орбитальный целлюлит", "meningitis", "Абсцесс мозга", "Тромбоз кавернозного синуса", "Хронический риносинусит"],
    "syphilis": [
        "Нейросифилис", "Кардиоваскулярный сифилис", "Врождённый сифилис",
        "Гуммы", "Потеря зрения", "Тугоухость и глухота",
    ],
    "staphylococcal-food-poisoning": ["dehydration", "Острое повреждение почек (редко)"],
    "staphylococcal-infections": [
        "sepsis", "abscess", "Остеомиелит", "infectious-endocarditis", "pneumonia",
        "Синдром токсического шока", "the-boil",
    ],
    "tetanus": ["Спазм дыхательных мышц", "Переломы от судорог", "Автономная дисфункция", "Смерть"],
    "streptococcal-infections": [
        "Острая ревматическая лихорадка", "Постстрептококковый гломерулонефрит",
        "Скарлатина", "Некротизирующий фасциит", "sepsis", "erysipelas",
    ],
    "toxoplasmosis": ["Хориоретинит", "Врождённый токсоплазмоз", "Энцефалит при ВИЧ", "Лимфаденит"],
    "tonsillitis": [
        "Паратонзиллярный абсцесс", "Острая ревматическая лихорадка",
        "Постстрептококковый гломерулонефрит", "sepsis", "Средний отит",
    ],
    "trichomoniasis": ["inflammatory-diseases-of-the-pelvic-organs", "premature-birth", "Повышенный риск ВИЧ", "urethritis"],
    "tuberculosis": [
        "Милиарный туберкулёз", "Туберкулёзный менингит", "Плеврит",
        "Разрушение лёгкого", "Бесплодие при генитальном ТБ", "Поттс-болезнь (спондилит)",
    ],
    "urethritis": ["epididymitis", "reactive-arthritis", "urethral-stricture", "inflammatory-diseases-of-the-pelvic-organs"],
    "ear-infections-otitis-media": ["Мастоидит", "meningitis", "Тугоухость и глухота", "perforation-of-the-eardrum", "Холестеатома"],
    "the-boil": ["Карбункул", "Целлюлит (инфекция кожи и подкожной клетчатки)", "sepsis", "abscess"],
    "hantavirus-infections": ["Хантавирусный лёгочный синдром", "Геморрагическая лихорадка с почечным синдромом", "ОРДС", "Острое повреждение почек"],
    "chlamydia-infections": [
        "inflammatory-diseases-of-the-pelvic-organs", "infertility", "ectopic-pregnancy",
        "reactive-arthritis", "Перигепатит (Фиц-Хью–Куртис)", "Конъюнктивит новорождённых", "Пневмония у младенцев",
    ],
    "cholera": ["Тяжёлое обезвоживание", "Острое повреждение почек", "Гипокалиемия", "shock", "Смерть"],
    "chronic-bacterial-prostatitis": ["Хроническая тазовая боль", "infertility", "Рецидивирующие ИМП", "erectile-dysfunction"],
    "cellulite-infection-of-the-skin-and-subcutaneous-tissue": ["sepsis", "Некротизирующий фасциит", "abscess", "lymphedema", "Тромбофлебит"],
    "cervical-intraepithelial-neoplasia": ["cervical-cancer", "Рецидив CIN после лечения", "Стеноз шейки матки после конизации"],
    "cervicitis": ["inflammatory-diseases-of-the-pelvic-organs", "infertility", "ectopic-pregnancy"],
    "cytomegalovirus-infection": [
        "Врождённая ЦМВ-инфекция", "Ретинит при ВИЧ", "Колит", "pneumonia",
        "hepatitis", "Мононуклеозоподобный синдром",
    ],
    "scabies": ["Вторичная пиодермия", "Постскабиозный зуд", "Нодулярная чесотка", "Сепсис при норвежской чесотке"],
    "chikungunya": ["Хронический артрит", "Миалгии", "Утомляемость", "Неврологические осложнения (редко)"],
    "the-plague": ["sepsis", "ДВС-синдром", "meningitis", "gangrene", "Смерть"],
    "shigellosis": ["Гемолитико-уремический синдром", "reactive-arthritis", "Токсический мегаколон", "Судороги у детей", "sepsis"],
    "ebola": ["Полиорганная недостаточность", "Кровотечения", "shock", "Увеит у выживших", "Смерть"],
    "enterobiasis-pinworms": ["Вульвовагинит у девочек", "Нарушения сна", "Вторичная пиодермия от расчёсов", "Аппендицит (редко)"],
    "encephalitis": ["epilepsy", "Когнитивные нарушения", "Паралич", "Смерть", "coma", "Нейрогенные нарушения"],
    "mumps-epidemic": ["Орхит", "infertility", "pancreatitis", "meningitis", "Тугоухость и глухота", "mastitis"],
    "epididymitis": ["Абсцесс придатка", "infertility", "chronic-pain", "Орхит", "sepsis"],
    "barley": ["chalazion", "preseptal-cellulite", "Абсцесс века", "conjunctivitis"],
}


# Группы инфекции: PR внутри «Вирусная» / «Бактериальная»; остальное — на корне.
# Вирусная: возбудители (имена вирусов / конкретных инфекций) vs синдромы
# (органные картины, проявления, последствия — часто вирусные, но не «имя вируса»).
VIRAL_AGENTS = {
    "covid-19-coronavirus-disease-of-2019",
    "rabies",
    "hiv-infection",
    "human-papillomavirus-hpv",
    "chicken-pox",
    "west-nile-fever",
    "zika-fever",
    "viral-hemorrhagic-fevers",
    "genital-herpes",
    "hepatitis",
    "hepatitis-a",
    "hepatitis-b",
    "hepatitis-c",
    "herpes-simplex",
    "flu",
    "h1n1-flu-swine-flu",
    "infectious-mononucleosis",
    "molluscum-contagiosum",
    "measles",
    "rubella",
    "dengue-fever",
    "smallpox",
    "norovirus-infection",
    "shingles-herpes-zoster",
    "mpox-monkeypox",
    "poliomyelitis-and-post-polio-syndrome",
    "avian-influenza",
    "fifth-disease-erythema-infectiosum",
    "respiratory-syncytial-virus-infections",
    "rotavirus-infections",
    "hantavirus-infections",
    "cytomegalovirus-infection",
    "chikungunya",
    "ebola",
    "mumps-epidemic",
}
VIRAL_SYNDROMES = {
    "warts",  # проявление ВПЧ
    "opportunistic-infections-with-hiv",
    "acute-gastroenteritis",  # рота-/норовирусы и др.; также бактерии/паразиты
    "diarrhea",
    "infectious-keratitis",
    "conjunctivitis",
    "croup",
    "meningitis",
    "myocarditis",  # чаще вирусный
    "common-cold",
    "anogenital-warts",  # проявление ВПЧ
    "acute-bronchiolitis-in-children",
    "acute-bronchitis",  # чаще вирус; также в бактериальных
    "acute-flaccid-myelitis",
    "acute-laryngitis",
    "pneumonia",
    "sinusitis-rhinosinusitis",
    "postcovoid-condition-prolonged-covid",
    "cervical-intraepithelial-neoplasia",  # следствие ВПЧ
    "encephalitis",
}
VIRAL = VIRAL_AGENTS | VIRAL_SYNDROMES


BACTERIAL_AGENTS = {
    "mrsa-infection",
    "bacterial-vaginosis",
    "cat-scratch-disease",
    "lyme-disease",
    "legionnaires-disease",
    "botulism",
    "haemophilus-influenzae-infection",
    "gonorrhea",
    "diphtheria",
    "infection-with-clostridioides-difficile",
    "infection-with-helicobacter-pylori",
    "e-coli-infections",
    "salmonellosis",
    "mycoplasma-genitalium-infection",
    "campylobacteriosis",
    "whooping-cough",
    "listeriosis-infections",
    "meningococcal-infection",
    "non-tuberculosis-mycobacterial-infections",
    "perianal-streptococcal-dermatitis",
    "food-poisoning-with-clostridium-perfringens",
    "bacillus-cereus-food-poisoning",
    "pneumococcal-infections",
    "syphilis",
    "staphylococcal-food-poisoning",
    "staphylococcal-infections",
    "tetanus",
    "streptococcal-infections",
    "tuberculosis",
    "chlamydia-infections",
    "cholera",
    "the-plague",
    "shigellosis",
}
BACTERIAL_SYNDROMES = {
    "abscess",
    "bartholin-gland-abscess",
    "breast-abscess",
    "anorectal-abscess",
    "bacterial-folliculitis",
    "vaginitis",  # часто бактериальный вагиноз; также в грибковых
    "inflammatory-diseases-of-the-pelvic-organs",
    "gangrene",
    "acute-gastroenteritis",
    "dacryocystitis",
    "diarrhea",
    "impetigo",
    "osteomyelitis",
    "urinary-tract-infections",
    "infectious-septic-arthritis",
    "infectious-keratitis",
    "conjunctivitis",
    "mastitis",
    "meningitis",
    "myocarditis",
    "acute-bacterial-prostatitis",
    "acute-bacterial-sialoadenitis",
    "acute-bacterial-cystitis",
    "acute-bronchitis",  # реже бактериальный; также в вирусных
    "acute-lymphadenitis",
    "acute-lymphangitis",
    "acute-pyelonephritis",
    "acute-pharyngitis",
    "acute-cholangitis",
    "peptic-ulcer",
    "periapical-tooth-abscess",
    "pericoronitis",
    "peritonitis",
    "pilonidal-disease",
    "pneumonia",
    "preseptal-cellulite",
    "proctitis",
    "erysipelas",
    "sepsis",
    "sinusitis-rhinosinusitis",
    "tonsillitis",
    "urethritis",
    "ear-infections-otitis-media",
    "the-boil",
    "chronic-bacterial-prostatitis",
    "cellulite-infection-of-the-skin-and-subcutaneous-tissue",
    "cervicitis",
    "encephalitis",
    "epididymitis",
    "barley",
}
BACTERIAL = BACTERIAL_AGENTS | BACTERIAL_SYNDROMES

FUNGAL_AGENTS = {
    "aspergillosis",
    "histoplasmosis",
    "candidiasis",
    "dermatophytosis-ringworm",  # дерматофитии
    "valley-fever",
    "tinea-pedis-athlete-s-foot",
    "onychomycosis",
    "pityriasis",
    "pneumocystis-pneumonia",
}
FUNGAL_SYNDROMES = {
    "vaginitis",  # часто кандидоз; также в бактериальных
    "infectious-keratitis",  # в т.ч. грибковый
    "meningitis",  # криптококк и др.
    "pneumonia",  # грибковые пневмонии
}
FUNGAL = FUNGAL_AGENTS | FUNGAL_SYNDROMES

PARASITE = {
    "chagas-disease",
    "body-lice-pediculosis-corporis",
    "acute-gastroenteritis",  # лямблии, криптоспоридии и др.
    "head-lice",
    "diarrhea",
    "pubic-lice",
    "giardiasis",
    "cryptosporidiosis",
    "leishmaniasis",
    "malaria",
    "meningitis",  # редко (эозинофильный и др.)
    "enterobiasis-pinworms",
    "toxoplasmosis",
    "trichomoniasis",
    "scabies",
    "encephalitis",  # токсоплазма, трипаносомы и др.
    "blepharitis",  # часто Demodex
}

# Группа-причина без диагноза в каталоге: травмы → диагнозы-следствия травм
TRAUMA = {
    "barotrauma",
    "patellar-dislocation",
    "mandibular-dislocation",
    "shoulder-dislocation",
    "dislocations",
    "inhalation-injuries",
    "compression-fracture-of-the-vertebra",
    "burns",
    "fracture-of-the-head-of-the-radius",
    "fracture-of-the-femoral-diaphysis",
    "fracture-of-the-tibial-diaphysis",
    "fracture-of-the-diaphysis-of-the-forearm-bones",
    "fracture-of-the-humerus-diaphysis",
    "fracture-of-the-distal-radius",
    "tooth-fracture",
    "broken-collarbone",
    "fractured-nose-bones",
    "fracture-of-the-navicular-bone-of-the-wrist",
    "broken-ankles",
    "fracture-of-the-lower-jaw",
    "fracture-of-the-proximal-femur",
    "fracture-of-the-proximal-humerus",
    "rib-fracture",
    "fracture-of-the-zygomatic-bone",
    "fracture-of-the-phalanx-of-the-finger-of-the-hand",
    "fracture-of-the-phalanx-of-the-toe",
    "fractures",
    "the-hammer-shaped-finger-of-the-brush",
    "damage-to-the-acromioclavicular-joint",
    "injury-to-the-medial-collateral-ligament-of-the-knee",
    "anterior-cruciate-ligament-injury",
    "rotator-cuff-injuries",
    "brachial-plexus-injuries",
    "radial-head-subluxation-in-children",
    "complete-dislocation-of-the-tooth",
    "post-traumatic-stress-disorder-ptsd",
    "achilles-tendon-rupture",
    "rupture-of-the-meniscus-of-the-knee-joint",
    "rupture-of-the-spleen",
    "stretching-a-muscle",
    "ligament-sprains",
    "concussion-mild-tbi",
    "traumatic-erosion-of-the-cornea",
    "eye-injuries",
    "head-injuries",
    "spinal-cord-injuries",
    "coccyx-injury",
    "bruises-and-bruises",
    "whiplash-injury-to-the-neck",
    "traumatic-brain-injury",
    "electrical-injuries",
}

# Синтетические причины (не диагнозы каталога): SL без связи с PR/травмой/инфекцией
# (id, title, regex по roleCauses+имени). Пересечения разрешены.
# «Возраст» и «Прочие» — только если ничего специфичнее не подошло.
#
# genetics — НЕ по «генетическая предрасположенность» в таблице (шум): только явный
# список моногенных/хромосомных/врождённых болезней (GENETICS_KEEP).
SYNTHETIC_SPECIFIC: list[tuple[str, str, str]] = [
    ("alcohol", "Алкоголь и наркотики", r"алкогол|этанол|запой|наркот|опиоид|кокаин|каннабис|амфетамин|героин|психоактив"),
    ("smoking", "Курение", r"курен|табак|никотин|пассивн\w* дым"),
    ("metabolic", "Ожирение и метаболизм", r"ожирен|имт|метаболическ|диабет|гипергликем|инсулин|лпнп|холестерин"),
    ("hypertension", "Артериальная гипертензия", r"гипертенз|артериально\w+ давлен|повышенн\w+ давлен"),
    ("drugs", "Лекарства и токсины", r"лекарств|препарат|глюкокортик|кортикостероид|нпвс|химиотерап|токси|отравлен|бензол|пестицид"),
    ("pregnancy", "Беременность и роды", r"беремен|роды|послеродов|кесарев|акушер|перинатал|неонат"),
    ("nutrition", "Питание и дефициты", r"дефицит|витамин|железо|фолиев|питани|голодан|мальнутриц|тиамин|глютен|сахаров"),
    ("allergy", "Аллергены и атопия", r"аллерг|атопи|сенсибилиз|анафилакс|пыльц|латекс"),
    ("environment", "Внешние воздействия", r"солнц|ультрафиолет|\bуф\b|холод|обморож|жар\w*|перегрев|излучен|радиац|шум|вибрац|влажност"),
    ("occupational", "Профессиональные факторы", r"професси|работа |вредност|производств|спорт|нагрузк|повторяющ"),
    ("iatrogenic", "Операции и ятрогения", r"операц|хирург|выскабливан|имплант|протез|катетер|лучевая терапия|ятроген|холецистэктом"),
    # vascular — только по ИМЕНИ диагноза (в roleCauses «инсульт/ишемия» как фактор шумят)
    ("vascular", "Сосудистые и сердечные",
     r"атеросклероз|ишеми|инфаркт|инсульт|тромбоз|эмболи|сердечн|аневризм|мальформац|"
     r"варикоз|варикоцел|тромбофлебит|рейно|аритми|фибрилляц|кардиомиопат|клапан|"
     r"сонн\w*.*артери|периферическ\w*.*артери|легочн\w*\s*гипертен|"
     r"остановка сердца|низк\w*\s*кровян"),
    ("autoimmune", "Аутоиммунные процессы", r"аутоиммун|ревматоид|волчанк|склеродерм|васкулит|саркоидоз|болезнь крона|язвенн\w+ колит|псориатическ|болезнь бехчет|гранулематоз|пузырчатк|ювенильн\w+ артрит|анкилозирующ"),
    ("dental", "Стоматологические причины", r"кариес|зуб|пародонт|пульпит|десен"),
    ("neuro", "Неврологические причины", r"инсульт|рассеянн\w+ склероз|паркинсон|эпилепс|демиелин|миопия|стекловидн|супрануклеар|тельцами леви|мигрен"),
    # genetics / aging — см. GENETICS_KEEP и AGING_KEEP
]

# Истинно наследственные / хромосомные / классические генетические болезни.
# Не путать с «генетическая предрасположенность» у сахарного диабета, грыж и т.п.
GENETICS_KEEP = {
    "arteriovenous-malformations",
    "friedreich-s-ataxia",
    "ataxia-telangiectasia",
    "wilson-s-disease",
    "gaucher-s-disease",
    "taysachs-disease",
    "huntington-s-disease",
    "charcotmarietooth-disease",
    "von-hippellindau-disease",
    "congenital-heart-defects",
    "hemophilia",
    "hereditary-hemochromatosis",
    "color-blindness",
    "neural-tube-defects",
    "alpha-1-antitrypsin-deficiency",
    "cleft-lip-and-palate",
    "leukodystrophy",
    "mitochondrial-diseases",
    "cystic-fibrosis",
    "muscular-dystrophies",
    "neurofibromatosis",
    "osteogenesis-imperfecta",
    "autism-spectrum-disorders",
    "sickle-cell-disease-anemia",
    "asher-s-syndrome-usher-s-syndrome",
    "down-syndrome",
    "klinefelter-syndrome",
    "marfan-syndrome",
    "praderwilli-syndrome",
    "rett-syndrome",
    "turner-syndrome",
    "tourette-s-syndrome",
    "ehlersdanlo-syndromes",
    "fragile-x-chromosome-syndrome",
    "spinal-muscular-atrophy",
    "thalassemia",
    "tuberous-sclerosis",
    "phenylketonuria",
    "craniofacial-anomalies",
    "schizophrenia",
    "chiari-malformation",
    "willebrand-s-disease",
    "nystagmus",
}

# Возраст / конституция: болезни, где возраст — ведущая рамка (не «дети» и не «женский пол»).
AGING_KEEP = {
    "alzheimer-s-disease",
    "glaucoma",
    "degenerative-cervical-myelopathy",
    "dementia-with-lewy-bodies",
    "breast-cyst",
    "paget-s-bone-disease",
    "primary-hyperparathyroidism",
    "progressive-supranuclear-palsy",
    "polymyalgia-rheumatica",
    "seborrheic-keratosis",
    "dry-eye-syndrome",
    "fibrocystic-changes-in-the-mammary-glands",
    "essential-tremor",
}

# PR с корня «Другие причины» → уже существующая синтетическая группа.
ROOT_PR_TO_GROUP: dict[str, str] = {
    "hashimoto-s-autoimmune-thyroiditis": "autoimmune",
    "reactive-arthritis": "autoimmune",
}

# Питание: явные дефицит / избыток (остальной шум regex из группы вычищается).
NUTRITION_DEFICIT = {
    "alcoholic-polyneuropathy",  # B1
    "angular-cheilitis",
    "anemia",
    "restless-legs-syndrome",  # железо
    "b12-deficiency-anemia",
    "neural-tube-defects",  # фолат
    "vitamin-d-deficiency",
    "iron-deficiency-anemia",
    "malnutrition-malnutrition",
    "osteomalacia",
    "rickets",
    "spina-bifida",  # фолат
    "folate-deficiency-anemia",
    "gluten-sensitivity-without-celiac-disease",
}
NUTRITION_EXCESS = {
    "high-cholesterol-in-children-and-adolescents",
    "dental-caries",  # сахара
}
NUTRITION_KEEP = NUTRITION_DEFICIT | NUTRITION_EXCESS

# Лекарства и токсины: только природа отравления/зависимости/лекарственно-индуцированного
# (regex по roleCauses ловит любое «лекарства: …» в рисках).
DRUGS_KEEP = {
    "anaphylaxis",
    "hypoglycemia",
    "dependence-on-sedatives-and-sleeping-pills",
    "constipation",
    "microscopic-colitis",
    "low-blood-pressure-hypotension",
    "orthostatic-hypotension",
    "acute-tubulointerstitial-nephritis",
    "lead-poisoning",
    "carbon-monoxide-poisoning",
    "indigestion-dyspepsia",
    "reactive-gastropathy",
    "cushing-s-syndrome",
}

# Курение: только где табак — сильный/классический фактор (не любое упоминание в рисках).
SMOKING_KEEP = {
    "nicotine-addiction",
    # лёгкие / дыхание
    "bronchial-asthma",
    "bronchial-asthma-in-children",
    "chronic-obstructive-pulmonary-disease-copd",
    "emphysema-of-the-lungs",
    "interstitial-lung-diseases",
    "pulmonary-fibrosis",
    "voice-disorders-dysphonia",
    "black-hairy-tongue",
    # сосуды / сердце / мозг
    "aortic-aneurysm",
    "brain-aneurysm",
    "aneurysms",
    "atherosclerosis",
    "hemorrhagic-stroke",
    "peripheral-artery-disease",
    "carotid-artery-disease",
    "stroke",
    "coronary-heart-disease",
    "ischemic-stroke",
    "heart-attack-myocardial-infarction",
    "angina-pectoris",
    "transient-ischemic-attack-tia",
    # онкология с сильной связью с курением
    "head-and-neck-cancer",
    "throat-cancer",
    "lung-cancer",
    "bladder-cancer",
    "cancer-of-the-esophagus",
    "pancreatic-cancer",
    "kidney-cancer",
    "barrett-s-esophagus",
    # прочее с сильной связью
    "gastroesophageal-reflux-disease-gerd",
    "purulent-hydradenitis",
    "age-related-macular-degeneration",
    "alpha-1-antitrypsin-deficiency",  # курение ускоряет поражение лёгких
    "gum-diseases-gingivitis-and-periodontitis",
    "crohn-s-disease",
    "microscopic-colitis",
    "pancreatitis",
    "erectile-dysfunction",
    # беременность / дети — курение матери / пассивное
    "ectopic-pregnancy",
    "cleft-lip-and-palate",
    "stillbirth",
    "placenta-previa",
    "sudden-infant-death-syndrome",
}

ALCOHOL_KEEP = {
    # алкоголь
    "alcoholic-polyneuropathy",
    "alcoholic-hepatitis",
    "gastritis",
    "hemorrhagic-stroke",
    "gastrointestinal-bleeding",
    "cardiomyopathy",
    "dupuytren-s-contracture",
    "malnutrition-malnutrition",
    "pancreatitis",
    "porfiry",
    "head-and-neck-cancer",
    "throat-cancer",
    "liver-cancer",
    "cancer-of-the-esophagus",
    "fetal-alcohol-spectrum-disorders",
    "alcohol-related-disorder",
    "steatous-liver-disease-masld",
    "folate-deficiency-anemia",
    "cirrhosis-of-the-liver",
    "black-hairy-tongue",
    # наркотики / ПАВ
    "dependence-on-amphetamine-stimulants",
    "cannabis-addiction",
    "cocaine-addiction",
    "opioid-use-disorder",
    "poisoning",
    "opioid-overdose",
}

METABOLIC_KEEP = {
    "sleep-apnea",
    "atherosclerosis",
    "high-cholesterol-in-children-and-adolescents",
    "arterial-hypertension",
    "gastroesophageal-reflux-disease-gerd",
    "hyperglycemia",
    "hypoglycemia",
    "purulent-hydradenitis",
    "hernia-of-the-esophageal-orifice-of-the-diaphragm",
    "vitamin-d-deficiency",
    "diabetes-mellitus",
    "diabetes-mellitus-and-pregnancy",
    "diabetic-heart-disease",
    "diabetic-retinopathy",
    "diabetic-foot-syndrome",
    "peripheral-artery-disease",
    "carotid-artery-disease",
    "stroke",
    "coronary-heart-disease",
    "ischemic-stroke",
    "cholelithiasis",
    "urolithiasis",
    "ureteral-stone",
    "xanthelasm-of-the-eyelid",
    "metabolic-syndrome",
    "diabetic-neuropathy",
    "diabetes-insipidus",
    "fatness",
    "obesity-in-children",
    "complications-of-diabetes-mellitus",
    "acute-cholecystitis",
    "barrett-s-esophagus",
    "gout",
    "gallbladder-polyps",
    "kidney-failure",
    "prediabetes",
    "diabetic-kidney-disease-nephropathy",
    "type-1-diabetes-mellitus",
    "type-2-diabetes-mellitus",
    "diabetes-mellitus-in-children-and-adolescents",
    "heart-attack-myocardial-infarction",
    "polycystic-ovary-syndrome",
    "steatous-liver-disease-masld",
    "angina-pectoris",
    "transient-ischemic-attack-tia",
    "choledocholithiasis",
    "chronic-kidney-disease",
    "chronic-cholecystitis",
    "cirrhosis-of-the-liver",
    "erectile-dysfunction",
}

HYPERTENSION_KEEP = {
    "aortic-aneurysm",
    "brain-aneurysm",
    "aneurysms",
    "atherosclerosis",
    "hemorrhagic-stroke",
    "peripheral-artery-disease",
    "pulmonary-hypertension",
    "non-arteritic-anterior-ischemic-optic-neuropathy",
    "retinal-vein-occlusion",
    "primary-hyperaldosteronism",
    "kidney-failure",
    "premature-detachment-of-a-normally-located-placenta",
    "kidney-cancer",
    "arterial-hypertension",
    "arterial-hypertension-and-preeclampsia-of-pregnant-women",
}

PREGNANCY_KEEP = {
    "ectopic-pregnancy",
    "intrahepatic-cholestasis-of-pregnancy",
    "miscarriage",
    "diabetes-mellitus-and-pregnancy",
    "shoulder-dystocia",
    "prenatal-discharge-of-amniotic-fluid",
    "prolonged-labor-and-labor-stoppage",
    "isthmic-cervical-insufficiency",
    "cardiomyopathy",  # перипартальная
    "stillbirth",
    "prematurity",
    "arterial-hypertension-and-preeclampsia-of-pregnant-women",
    "postpartum-depression",
    "postpartum-bleeding",
    "postpartum-thyroiditis",
    "placenta-previa",
    "premature-detachment-of-a-normally-located-placenta",
    "premature-birth",
    "pelvic-organ-prolapse",
    "perineal-rupture-during-childbirth",
    "pelvic-floor-disorders",
    "fetal-alcohol-spectrum-disorders",
    "rh-incompatibility",
    "sudden-infant-death-syndrome",
    "pelvic-presentation-of-the-fetus",
    "excessive-vomiting-of-pregnant-women",
    "neural-tube-defects",
    "iron-deficiency-anemia",
    "folate-deficiency-anemia",
    "hemorrhoids",
    "varicose-veins",
    "gastroesophageal-reflux-disease-gerd",
    "hernia-of-the-esophageal-orifice-of-the-diaphragm",
    "superficial-thrombophlebitis",
    "urinary-incontinence",
    "melasma",
}

ALLERGY_KEEP = {
    "allergy",
    "latex-allergy",
    "anaphylaxis",
    "bronchial-asthma",
    "bronchial-asthma-in-children",
    "exercise-induced-bronchoconstriction",
    "dyshidrotic-eczema",
    "contact-dermatitis",
    "contact-dermatitis-of-the-vulva",
    "hives",
    "non-allergic-rhinitis",
    "food-allergies",
    "hay-fever",
    "eosinophilic-disorders",
    "eosinophilic-esophagitis",
}

ENVIRONMENT_KEEP = {
    "actinic-keratosis",
    "refractive-errors",
    "hypothermia",
    "vitamin-d-deficiency",
    "frostbite",
    "carbon-monoxide-poisoning",
    "osteomalacia",
    "post-inflammatory-hyperpigmentation",
    "pterygium",
    "eye-cancer",
    "skin-cancer",
    "rickets",
    "moles",
    "seasonal-affective-disorder",
    "sunny-lentigo",
    "heat-sickness-and-heat-stroke",
    "the-raynaud-phenomenon",
}

OCCUPATIONAL_KEEP = {
    "actinic-keratosis",
    "latex-allergy",
    "bronchial-asthma",
    "bursitis",
    "herniated-disc",
    "interstitial-lung-diseases",
    "contact-dermatitis",
    "pulmonary-fibrosis",
    "medial-tibial-stress-syndrome",
    "mesothelioma",
    "corns-and-calluses",
    "lead-poisoning",
    "plantar-fasciitis",
    "head-and-neck-cancer",
    "tendonitis-tendinopathy",
    "heat-sickness-and-heat-stroke",
    "chronic-obstructive-pulmonary-disease-copd",
    "patellar-chondromalacia",
    "chronic-bronchitis",
    "emphysema-of-the-lungs",
    "carpal-tunnel-syndrome",
    "cubital-canal-syndrome",
    "the-snapping-finger",
}

IATROGENIC_KEEP = {
    "benign-stricture-of-the-bile-duct",
    "benign-esophageal-stricture",
    "biliary-acid-diarrhea",
    "intestinal-obstruction",
    "lymphedema",
    "mesothelioma",
    "myelodysplastic-syndromes",
    "primary-ovarian-insufficiency",
    "superficial-thrombophlebitis",
    "pressure-sores",
    "reactive-gastropathy",
    "sibr",
    "fistulas",
    "adhesions-adhesive-disease",
    "stricture-of-the-ureter",
    "urethral-stricture",
    "deep-vein-thrombosis",
    "pulmonary-embolism",
    "genitourinary-syndrome-of-menopause",
    "benign-paroxysmal-positional-vertigo",
    "ischemic-colitis",
    "osteomalacia",  # после операций/препаратов — слабее, но часто ятроген
    "secondary-hyperparathyroidism",
}

AUTOIMMUNE_KEEP = {
    "ankylosing-spondylitis",
    "hashimoto-s-autoimmune-thyroiditis",
    "graves-disease",
    "crohn-s-disease",
    "vitiligo",
    "systemic-lupus-erythematosus",
    "hyperthyroidism",
    "hypothyroidism",
    "glomerulonephritis",
    "granulomatosis-with-polyangiitis",
    "myasthenia-gravis",
    "optic-neuritis",
    "postpartum-thyroiditis",
    "psoriatic-arthritis",
    "pemphigus",
    "reactive-arthritis",
    "polymyalgia-rheumatica",
    "rheumatoid-arthritis",
    "sarcoidosis",
    "type-1-diabetes-mellitus",
    "behcet-s-disease",
    "syndrome-disease-sjogren-s",
    "sclerotrophic-lichen",
    "scleroderma",
    "celiac-disease",
    "juvenile-idiopathic-arthritis",
    "ulcerative-colitis",
    "b12-deficiency-anemia",  # пернициозная / аутоиммунный гастрит
}

NEURO_KEEP = {
    "aphasia",
    "restless-legs-syndrome",
    "meniere-s-disease",
    "parkinson-s-disease",
    "vestibular-migraine",
    "hemorrhagic-stroke",
    "dementia",
    "dementia-with-lewy-bodies",
    "cerebral-palsy-in-children",
    "dysarthria",
    "dystonia",
    "stuttering",
    "stroke",
    "ischemic-stroke",
    "coma",
    "migraine",
    "motion-sickness",
    "trigeminal-neuralgia",
    "optic-neuritis",
    "neurogenic-bladder-dysfunction",
    "tardive-dyskinesia",
    "progressive-supranuclear-palsy",
    "multiple-sclerosis",
    "disorders-of-taste-and-smell",
    "swallowing-disorders-dysphagia",
    "epilepsy",
}

DENTAL_KEEP = {
    "angular-cheilitis",
    "malocclusion",
    "apical-periodontitis",
    "gum-diseases-gingivitis-and-periodontitis",
    "dental-caries",
    "leukoplakia-of-the-oral-cavity",
    "oral-mucocele",
    "pulpitis",
    "temporomandibular-disorders-tmj-dysfunction",
    "tooth-retention",
}

# id группы → keep-множество (после regex/force обрезаем до keep; покрытие — sweep в other)
GROUP_KEEPS: dict[str, set[str]] = {
    "alcohol": ALCOHOL_KEEP,
    "smoking": SMOKING_KEEP,
    "metabolic": METABOLIC_KEEP,
    "hypertension": HYPERTENSION_KEEP,
    "drugs": DRUGS_KEEP,
    "pregnancy": PREGNANCY_KEEP,
    "nutrition": NUTRITION_KEEP,
    "allergy": ALLERGY_KEEP,
    "environment": ENVIRONMENT_KEEP,
    "occupational": OCCUPATIONAL_KEEP,
    "iatrogenic": IATROGENIC_KEEP,
    "autoimmune": AUTOIMMUNE_KEEP,
    "neuro": NEURO_KEEP,
    "dental": DENTAL_KEEP,
}

# Принудительная группа, если по regex иначе не попадёт.
SYNTHETIC_FORCE: dict[str, list[str]] = {
    "acne": ["other"],
    "amblyopia": ["other"],
    "amyloidosis": ["other"],
    "refractive-errors": ["environment"],
    "appendicitis": ["other"],
    "hypoglycemia": ["drugs", "metabolic"],
    "dependence-on-sedatives-and-sleeping-pills": ["drugs"],
    "constipation": ["drugs"],
    "microscopic-colitis": ["drugs"],
    "acute-tubulointerstitial-nephritis": ["drugs"],
    "lead-poisoning": ["drugs", "occupational"],
    "carbon-monoxide-poisoning": ["drugs", "environment"],
    "opioid-overdose": ["alcohol"],
    "dependence-on-amphetamine-stimulants": ["alcohol"],
    "cannabis-addiction": ["alcohol"],
    "cocaine-addiction": ["alcohol"],
    "opioid-use-disorder": ["alcohol"],
    "poisoning": ["alcohol"],
    "indigestion-dyspepsia": ["drugs"],
    "reactive-gastropathy": ["drugs"],
    "cushing-s-syndrome": ["drugs"],
    "kawasaki-disease": ["other"],
    "meniere-s-disease": ["neuro"],
    "bursitis": ["occupational"],
    "hallux-valgus": ["other"],
    "vestibular-migraine": ["neuro"],
    "intraductal-papilloma-of-the-breast": ["other"],
    "secondary-hyperparathyroidism": ["metabolic"],
    "miscarriage": ["pregnancy"],
    "hair-loss-alopecia": ["other"],
    "purulent-hydradenitis": ["smoking"],
    "dementia-with-lewy-bodies": ["neuro"],
    "vitamin-d-deficiency": ["nutrition", "environment"],
    "gluten-sensitivity-without-celiac-disease": ["nutrition"],
    "dental-caries": ["nutrition", "dental"],
    "peripheral-artery-disease": ["vascular"],
    "foreign-bodies": ["other"],
    "cardiomyopathy": ["vascular"],
    "baker-s-cyst": ["other"],
    "hives": ["allergy"],
    "pulmonary-hypertension": ["vascular"],
    "hammer-like-deformity-of-the-toes": ["other"],
    "motion-sickness": ["neuro"],
    "corns-and-calluses": ["other"],
    "malnutrition-malnutrition": ["nutrition"],
    "low-blood-pressure-hypotension": ["drugs"],
    "orthostatic-hypotension": ["drugs", "vascular"],
    "osteomalacia": ["nutrition"],
    "testicular-torsion": ["other"],
    "adolescent-depression": ["other"],
    "kidney-failure": ["metabolic", "hypertension"],
    "progressive-supranuclear-palsy": ["neuro"],
    "personality-disorders": ["other"],
    "polymyalgia-rheumatica": ["autoimmune"],
    "speech-and-language-problems-in-children": ["other"],
    "sibr": ["iatrogenic"],
    "seasonal-affective-disorder": ["environment"],
    "the-sulfur-plug": ["other"],
    "behcet-s-disease": ["autoimmune"],
    "postural-orthostatic-tachycardia-syndrome": ["other"],
    "dry-eye-syndrome": ["aging"],
    "fissured-tongue": ["other"],
    "scoliosis": ["other"],
    "tendonitis-tendinopathy": ["occupational"],
    "heat-sickness-and-heat-stroke": ["environment"],
    "anxiety-and-anxiety-disorders": ["other"],
    "suffocation-foreign-body-in-the-respiratory-tract": ["other"],
    "animal-bites": ["other"],
    "the-raynaud-phenomenon": ["vascular"],
    "folate-deficiency-anemia": ["nutrition"],
    "phobias": ["other"],
    "excessive-vomiting-of-pregnant-women": ["pregnancy"],
    "scars-and-scars": ["other"],
    "the-snapping-finger": ["other"],
    "fetal-alcohol-spectrum-disorders": ["alcohol"],
    "nicotine-addiction": ["smoking"],
    "sunny-lentigo": ["environment"],
}

# Запрет группы даже если regex/force её предложил (чужой «род»).
SYNTHETIC_EXCLUDE: dict[str, set[str]] = {
    # рак ≠ аутоиммунный процесс (риск ВЗК — в tumor / alcohol / smoking)
    "carcinoid-tumors": {"autoimmune"},
    "colorectal-cancer": {"autoimmune"},
    "bowel-cancer": {"autoimmune"},
    "cancer-of-the-thymus": {"autoimmune"},
    # стоматология — не склад для всего с «зуб» в тексте
    "malnutrition-malnutrition": {"dental", "autoimmune"},
    "rheumatoid-arthritis": {"dental"},
    # неврология — не склад для сосудистого / акушерского / инородных тел
    "peripheral-artery-disease": {"neuro"},
    "foreign-bodies": {"neuro", "vascular"},  # «инсульт» в рисках — не сосудистая природа
    "alpha-1-antitrypsin-deficiency": {"nutrition"},  # генетический дефицит белка, не питание
    "cerebral-palsy-in-children": {"vascular"},  # перинатальная ишемия в причинах ≠ сосудистая болезнь
    # лекарства — не склад для всего с «препарат/НПВС» в рисках
    "acne": {"drugs"},
    "restless-legs-syndrome": {"drugs"},
    "insomnia": {"drugs"},
    "hair-loss-alopecia": {"drugs"},
    "high-cholesterol-in-children-and-adolescents": {"drugs"},
    "gastroesophageal-reflux-disease-gerd": {"drugs"},
    "granulomatosis-with-polyangiitis": {"drugs"},
    "color-blindness": {"drugs"},
    "acute-leukemia-in-children": {"drugs"},
    "diverticulosis-and-diverticulitis": {"drugs"},
    "cleft-lip-and-palate": {"drugs"},
    "cardiomyopathy": {"drugs"},
    "contact-dermatitis-of-the-vulva": {"drugs"},
    "hives": {"drugs"},
    "mild-cognitive-impairment": {"drugs"},
    "pulmonary-hypertension": {"drugs"},
    "pulmonary-fibrosis": {"drugs"},
    "leukemia-leukemia": {"drugs"},
    "myelodysplastic-syndromes": {"drugs"},
    "mitochondrial-diseases": {"drugs"},
    "male-infertility": {"drugs"},
    "hearing-loss-and-deafness": {"drugs"},
    "non-allergic-rhinitis": {"drugs"},
    "fatness": {"drugs"},
    "acute-lymphoblastic-leukemia": {"drugs"},
    "acute-myeloid-leukemia": {"drugs"},
    "pancreatitis": {"drugs"},
    "primary-ovarian-insufficiency": {"drugs"},
    "primary-hyperaldosteronism": {"drugs"},  # «≥3 препарата» — лечение, не причина
    "post-inflammatory-hyperpigmentation": {"drugs"},
    "kidney-failure": {"drugs"},
    "pemphigus": {"drugs"},
    "bladder-cancer": {"drugs"},
    "spina-bifida": {"drugs"},
    "sudden-infant-death-syndrome": {"drugs"},
    "platelet-disorders": {"drugs"},
    "folate-deficiency-anemia": {"drugs"},
    "craniofacial-anomalies": {"drugs"},
    "black-hairy-tongue": {"drugs"},
    "erectile-dysfunction": {"drugs"},
    "ulcerative-colitis": {"drugs"},
    "trigeminal-neuralgia": {"vascular"},
    "frostbite": {"vascular"},  # Рейно в рисках
    "kidney-failure": {"vascular"},
    "swallowing-disorders-dysphagia": {"vascular"},
    "erectile-dysfunction": {"vascular"},
    "arterial-hypertension": {"vascular"},  # это сама гипертензия, не «сосудистая болезнь»-следствие
    "arterial-hypertension-and-preeclampsia-of-pregnant-women": {"vascular"},
    "postural-orthostatic-tachycardia-syndrome": {"vascular"},
    "low-blood-pressure-hypotension": {"neuro"},
    "orthostatic-hypotension": {"neuro"},
    "the-raynaud-phenomenon": {"neuro", "autoimmune"},
    "excessive-vomiting-of-pregnant-women": {"neuro"},
    "meniere-s-disease": {"autoimmune"},
    "bursitis": {"autoimmune"},
    "secondary-hyperparathyroidism": {"autoimmune"},
    "hair-loss-alopecia": {"autoimmune"},
    "purulent-hydradenitis": {"autoimmune"},
    "vitamin-d-deficiency": {"autoimmune"},
    "cardiomyopathy": {"autoimmune"},
    "baker-s-cyst": {"autoimmune"},
    "hives": {"autoimmune"},
    "pulmonary-hypertension": {"autoimmune"},
    "hammer-like-deformity-of-the-toes": {"autoimmune"},
    "osteomalacia": {"autoimmune"},
    "kidney-failure": {"autoimmune"},
    "sibr": {"autoimmune"},
    "postural-orthostatic-tachycardia-syndrome": {"autoimmune"},
    "dry-eye-syndrome": {"autoimmune"},
    "folate-deficiency-anemia": {"autoimmune"},
    "the-snapping-finger": {"autoimmune"},
    "amyloidosis": {"autoimmune"},
    "motion-sickness": {"other"},  # достаточно neuro (мигрень)
}

# «Опухоли» — только диагнозы-новообразования по имени
# (не «брак», не «противоопухолевые», не «миеломенингоцеле»)
TUMOR_NAME_RE = re.compile(
    r"(?<![а-яa-z])("
    r"опухол(?:ь|и|ей|ью|ям|ями|ях)?|"
    r"рак(?:а|у|ом|е|и)?|"
    r"карцином\w*|карциноид\w*|неоплаз\w*|метастаз\w*|"
    r"миелом(?:а|ы|е|ой|у)|лимфома\w*|лейкоз\w*|саркома\w*|меланом\w*|"
    r"феохромоцитом\w*|нейробластом\w*|тимом\w*|семином\w*"
    r")(?![а-яa-z])",
    re.I,
)
SYNTHETIC_FALLBACK: list[tuple[str, str, str]] = [
    # aging — только AGING_KEEP (раньше regex ловил «дети», «женский пол», любой «возраст»)
    ("other", "Прочие причины", r"."),  # всё оставшееся
]


def _norm_cause(s: str) -> str:
    s = (s or "").lower().replace("ё", "е")
    out = []
    for ch in s:
        if ("0" <= ch <= "9") or ("a" <= ch <= "z") or ("а" <= ch <= "я"):
            out.append(ch)
    return "".join(out)


def _dx_index(items: dict) -> dict[str, str]:
    idx: dict[str, str] = {}
    for name, it in items.items():
        idx[_norm_cause(it.get("title") or name)] = name
        idx[_norm_cause(name)] = name
    return idx


def _find_dx(title: str, idx: dict[str, str], pr: set[str]) -> str | None:
    n = _norm_cause(title)
    if not n:
        return None
    if n in idx:
        return idx[n]
    best, best_len = None, 0
    for k, name in idx.items():
        if len(k) < 3:
            continue
        if len(k) < 5 and name not in pr:
            continue
        if k in n or n in k:
            if len(k) > best_len:
                best, best_len = name, len(k)
    return best


def _sl_has_catalog_cause(
    name: str,
    items: dict,
    idx: dict[str, str],
    pr: set[str],
    in_group: set[str],
    extra_hits: set[str],
) -> bool:
    """SL уже в группе инфекции/травмы — не дублируем в синтетику.

    Покрытость только если причина — точное имя/title PR (без fuzzy)
    или диагноз уже в in_group. Слова «травма/падение» в рисках и
    фразы вроде «вирусные гепатиты…» сюда не входят — иначе дыры в слайдерах.
    """
    if name in in_group or name in extra_hits:
        return True
    for c in items.get(name, {}).get("roleCauses") or []:
        n = _norm_cause(str(c).strip())
        if n and n in idx and idx[n] in pr:
            return True
    return False


def _assign_synthetic(uncovered: list[str], items: dict) -> list[dict]:
    buckets: dict[str, list[str]] = defaultdict(list)
    for name in uncovered:
        blob = (" ".join(items.get(name, {}).get("roleCauses") or []) + " " + name).lower().replace("ё", "е")
        hit = False
        # опухоли — только по имени диагноза
        if TUMOR_NAME_RE.search(name):
            buckets["tumor"].append(name)
            hit = True
        if name in GENETICS_KEEP:
            buckets["genetics"].append(name)
            hit = True
        if name in AGING_KEEP:
            buckets["aging"].append(name)
            hit = True
        ban = SYNTHETIC_EXCLUDE.get(name, set())
        for gid in SYNTHETIC_FORCE.get(name) or []:
            if gid in ban:
                continue
            buckets[gid].append(name)
            hit = True
        name_l = name.lower().replace("ё", "е")
        for gid, _title, pat in SYNTHETIC_SPECIFIC:
            if gid == "tumor" or gid in ban:
                continue
            # сосудистые/сердечные — строго по названию, не по факторам в roleCauses
            text = name_l if gid == "vascular" else blob
            if re.search(pat, text, re.I):
                buckets[gid].append(name)
                hit = True
        if hit:
            # опухоли не держим в «аутоиммунных» / «стоматологии» как род болезни
            if TUMOR_NAME_RE.search(name):
                buckets["autoimmune"] = [x for x in buckets.get("autoimmune", []) if x != name]
                buckets["dental"] = [x for x in buckets.get("dental", []) if x != name]
            continue
        for gid, _title, pat in SYNTHETIC_FALLBACK:
            if gid in ban:
                continue
            if re.search(pat, blob, re.I):
                buckets[gid].append(name)
                break
    # общий scrub: опухоли вон из родовых групп; явные exclude
    for gid in ("autoimmune", "dental"):
        buckets[gid] = [n for n in buckets.get(gid, []) if not TUMOR_NAME_RE.search(n)]
    for name, ban in SYNTHETIC_EXCLUDE.items():
        for gid in ban:
            if name in buckets.get(gid, []):
                buckets[gid] = [n for n in buckets[gid] if n != name]
    # порядок групп: specific + tumor + genetics + aging + fallback
    order = [(gid, title) for gid, title, _ in SYNTHETIC_SPECIFIC]
    insert_at = next((i for i, (g, _) in enumerate(order) if g == "dental"), len(order))
    order.insert(insert_at, ("tumor", "Опухоли"))
    neuro_at = next((i for i, (g, _) in enumerate(order) if g == "neuro"), len(order) - 1)
    order.insert(neuro_at + 1, ("genetics", "Наследственность и генетика"))
    order.insert(neuro_at + 2, ("aging", "Возраст и конституция"))
    order += [(gid, title) for gid, title, _ in SYNTHETIC_FALLBACK]
    groups = []
    for gid, title in order:
        names = sorted(set(buckets.get(gid) or []))
        if not names:
            continue
        groups.append({"id": gid, "title": title, "items": names})
    return groups


def main() -> None:
    dx = json.load(open(DX, encoding="utf-8"))
    items = dx.get("items") or {}
    pr_stems = [k for k, v in items.items() if v.get("role") == "PR"]
    sl_stems = [k for k, v in items.items() if v.get("role") == "SL"]
    pr_set = set(pr_stems)
    out_items = {}
    missing_extra = []
    for stem in sorted(pr_stems):
        extra = EXTRA.get(stem)
        if extra is None:
            missing_extra.append(stem)
            extra = []
        seen, uniq = set(), []
        for t in extra:
            t = (t or "").strip()
            if not t or t in seen:
                continue
            seen.add(t)
            uniq.append(t)
        out_items[stem] = uniq

    # пересечения между группами разрешены (смешанные синдромы дублируются)
    viral_agents = sorted(s for s in VIRAL_AGENTS if s in items)
    viral_syndromes = sorted(s for s in VIRAL_SYNDROMES if s in items)
    viral = sorted(set(viral_agents) | set(viral_syndromes))
    bacterial_agents = sorted(s for s in BACTERIAL_AGENTS if s in items)
    bacterial_syndromes = sorted(s for s in BACTERIAL_SYNDROMES if s in items)
    bacterial = sorted(set(bacterial_agents) | set(bacterial_syndromes))
    fungal_agents = sorted(s for s in FUNGAL_AGENTS if s in items)
    fungal_syndromes = sorted(s for s in FUNGAL_SYNDROMES if s in items)
    fungal = sorted(set(fungal_agents) | set(fungal_syndromes))
    parasite = sorted(s for s in PARASITE if s in items)
    trauma = sorted(s for s in TRAUMA if s in items)
    # дубли между группами допустимы (напр. вагинит → бактерии и грибы)
    infect_assigned = set(viral) | set(bacterial) | set(fungal) | set(parasite)
    root = sorted(s for s in pr_stems if s not in infect_assigned)

    idx = _dx_index(items)
    in_group = set(viral) | set(bacterial) | set(fungal) | set(parasite) | set(trauma)
    extra_hits: set[str] = set()
    for _prn, effs in out_items.items():
        for t in effs:
            linked = _find_dx(t, idx, pr_set)
            if linked and linked in items and items[linked].get("role") == "SL":
                extra_hits.add(linked)

    # EXTRA даёт следствия у PR в UI, но самому SL нужна явная группа-причина,
    # если нет roleCauses→PR и нет членства в инфекции/травме.
    uncovered = [
        n for n in sorted(sl_stems)
        if not _sl_has_catalog_cause(n, items, idx, pr_set, in_group, set())
    ]
    synthetic = _assign_synthetic(uncovered, items)

    # PR с «корня» → аутоиммунные и т.п.; остаток сливается в «Другие причины» (id=other).
    root_left: list[str] = []
    by_syn = {g["id"]: g for g in synthetic}
    for name in root:
        gid = ROOT_PR_TO_GROUP.get(name)
        if gid and gid in by_syn:
            by_syn[gid]["items"] = sorted(set(by_syn[gid]["items"]) | {name})
        elif gid:
            # группы ещё нет — создадим при необходимости ниже через other
            root_left.append(name)
        else:
            root_left.append(name)
    other_g = by_syn.get("other")
    if other_g is not None:
        other_g["title"] = "Другие причины"
        other_g["items"] = sorted(set(other_g["items"]) | set(root_left))
    elif root_left:
        synthetic.append({"id": "other", "title": "Другие причины", "items": sorted(root_left)})

    # Keep-фильтры: убрать шум regex (алкоголь/метаболизм/…); питание — ещё parts
    titles = {gid: title for gid, title, _ in SYNTHETIC_SPECIFIC}
    titles["other"] = "Другие причины"
    for gid, keep in GROUP_KEEPS.items():
        g = by_syn.get(gid)
        kept = sorted(n for n in keep if n in items)
        if g is not None:
            g["items"] = kept
        elif kept:
            synthetic.append({"id": gid, "title": titles.get(gid, gid), "items": kept})
            by_syn[gid] = synthetic[-1]
    nut = by_syn.get("nutrition")
    if nut is not None:
        deficit = sorted(n for n in NUTRITION_DEFICIT if n in items)
        excess = sorted(n for n in NUTRITION_EXCESS if n in items)
        nut["items"] = sorted(set(deficit) | set(excess))
        nut["parts"] = [
            {"id": "deficit", "title": "Дефицит", "items": deficit},
            {"id": "excess", "title": "Избыток", "items": excess},
        ]

    # Полное покрытие каталога: всё, чего нет ни в одной группе → «Другие причины»
    grouped: set[str] = set(viral) | set(bacterial) | set(fungal) | set(parasite) | set(trauma)
    for g in synthetic:
        grouped.update(g.get("items") or [])
    leftover = sorted(n for n in items if n not in grouped)
    if leftover:
        other_g = by_syn.get("other")
        if other_g is None:
            other_g = {"id": "other", "title": "Другие причины", "items": []}
            synthetic.append(other_g)
            by_syn["other"] = other_g
        other_g["title"] = "Другие причины"
        other_g["items"] = sorted(set(other_g.get("items") or []) | set(leftover))
        print(f"докинуто в other (полное покрытие): {len(leftover)}")

    def infect_parts(agents: list[str], syndromes: list[str]) -> list[dict]:
        return [
            {"id": "agents", "title": "Возбудители", "items": agents},
            {"id": "syndromes", "title": "Синдромы", "items": syndromes},
        ]

    data = {
        "format": "electrodoctor-cause-effects",
        "version": 11,
        "about": "Доп. следствия для PR + группы причин (инфекции, травмы, синтетические факторы). other = «Другие причины» + хвост покрытия каталога. У viral/bacterial/fungal — parts: возбудители / синдромы; у nutrition — дефицит / избыток.",
        "groups": [
            {
                "id": "viral",
                "title": "Вирусная инфекция",
                "items": viral,
                "parts": infect_parts(viral_agents, viral_syndromes),
            },
            {
                "id": "bacterial",
                "title": "Бактериальная инфекция",
                "items": bacterial,
                "parts": infect_parts(bacterial_agents, bacterial_syndromes),
            },
            {
                "id": "fungal",
                "title": "Грибковая инфекция",
                "items": fungal,
                "parts": infect_parts(fungal_agents, fungal_syndromes),
            },
            {"id": "parasite", "title": "Паразиты", "items": parasite},
            {"id": "trauma", "title": "Травмы", "items": trauma},
            *synthetic,
        ],
        "items": out_items,
    }
    with open(OUT, "w", encoding="utf-8", newline="\n") as fh:
        json.dump(data, fh, ensure_ascii=False, indent=1)
        fh.write("\n")
    other_n = len(next((g["items"] for g in synthetic if g["id"] == "other"), []))
    print(
        f"PR {len(pr_stems)}: viral {len(viral)}, bacterial {len(bacterial)}, "
        f"fungal {len(fungal)}, parasite {len(parasite)}, trauma {len(trauma)}, "
        f"other(merged) {other_n}"
    )
    print(f"SL без связи с PR/травмой: {len(uncovered)} → синтетические группы:")
    for g in synthetic:
        print(f"  {g['id']}: {len(g['items'])} — {g['title']}")
    missing_trauma = sorted(TRAUMA - set(items))
    if missing_trauma:
        print("нет в каталоге (trauma):", ", ".join(missing_trauma))
    if missing_extra:
        print("нет EXTRA для:", ", ".join(missing_extra[:20]), ("…" if len(missing_extra) > 20 else ""))


if __name__ == "__main__":
    main()
