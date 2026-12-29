import { ChapterLongQuestions } from '../types/exam';

/**
 * 5-mark long questions with model answers strictly for the 10 Prose & Poetry chapters.
 * Non-Detailed, Grammar, and Model Set sections are intentionally excluded.
 */
export const PROSE_POETRY_LONG_QUESTIONS: ChapterLongQuestions[] = [
  {
    chapterId: 'pp-1-all-things-bright',
    genre: 'poetry',
    questions: [
      {
        id: 'lq-pp1-1',
        marks: 5,
        question:
          'How does C.F. Alexander describe the beauty and wonder of God’s creation in the poem "All Things Bright and Beautiful"?',
        answer: [
          'In "All Things Bright and Beautiful", C.F. Alexander celebrates God as the wise and loving Creator of every object in the universe. From the smallest creature to the grandest landscape, everything has been shaped with care and purpose. The poet draws attention to little flowers that bloom with glowing colours and tiny birds that sing cheerfully with their delicate wings.',
          'She widens the picture to include the purple-headed mountain, the flowing river, the bright sunset, and the morning that lights up the sky. She also praises the cold wind in winter, the pleasant summer sun, and the ripe fruits growing in the garden. Through these vivid scenes of nature, the poet shows that God’s beauty surrounds us in every season and place.',
        ],
        keyPoints: [
          'God is presented as the wise Maker of both great and small things.',
          'Flowers have glowing colours and little birds have tiny wings.',
          'Natural wonders include the purple-headed mountain, river, sunset, and morning sky.',
          'Seasons bring cold winter wind, pleasant summer sun, and ripe fruits.',
        ],
      },
      {
        id: 'lq-pp1-2',
        marks: 5,
        question:
          'What natural sights and seasons does the poet mention, and why does she say God gave us eyes and lips?',
        answer: [
          'The poet describes several lovely natural sights throughout the poem: blooming flowers, singing birds, the purple-headed mountain, the running river, and the changing glow of sunset and morning. She also mentions the tall trees in the greenwood, the meadows where children play, and the rushes growing beside the water that people gather every day.',
          'She highlights the contrast between the cold wind of winter and the pleasant sun of summer, along with the ripe fruits waiting in the garden. According to the poet, God gave human beings eyes to see and admire all these wonderful creations, and lips so that we may speak of His greatness and thank Him for His wisdom and kindness.',
        ],
        keyPoints: [
          'Mentions tall trees, greenwood, meadows, and rushes beside the water.',
          'Contrasts the cold winter wind with the pleasant summer sun.',
          'Eyes are given to observe the beauty of God’s creation.',
          'Lips are given to praise and proclaim how great God Almighty is.',
        ],
      },
      {
        id: 'lq-pp1-3',
        marks: 5,
        question:
          'Explain the central theme and moral message of "All Things Bright and Beautiful".',
        answer: [
          'The central theme of "All Things Bright and Beautiful" is gratitude and reverence for God’s creation. C.F. Alexander reminds readers that nothing in nature is ordinary or meaningless. Every creature—whether small or great, simple or magnificent—has been created wisely and reflects the goodness of the Almighty.',
          'The moral message of the poem is that we should notice, respect, and cherish the natural world around us. Instead of taking flowers, birds, rivers, sunshine, and fruits for granted, we should look at them with thankful eyes and praise God for making the world so rich, balanced, and joyful for human life.',
        ],
        keyPoints: [
          'Core theme is appreciation and gratitude for God’s wise creation.',
          'Every living thing and natural element has beauty and purpose.',
          'Encourages humans to value and care for the natural world.',
          'Calls upon us to remain humble and thankful to God Almighty.',
        ],
      },
    ],
  },
  {
    chapterId: 'pp-2-letter-to-god',
    genre: 'prose',
    questions: [
      {
        id: 'lq-pp2-1',
        marks: 5,
        question:
          'Why did Lencho write a letter to God, and what happened to his crops on the night of the storm?',
        answer: [
          'Lencho was a hardworking and deeply religious farmer who lived in the only house on the crest of a low hill. His field of ripe corn needed only a downpour or at least a shower to promise an excellent harvest. When rain began to fall, he happily compared the big drops to ten-cent pieces and the little ones to five-cent pieces.',
          'Suddenly, however, a strong wind blew and huge hailstones began to fall along with the rain. For an hour, the hail battered the house, the garden, the hillside, and the whole valley. The field turned white as if covered with salt, and not a single leaf or flower remained on the trees or corn plants. Facing starvation with no one nearby to help, Lencho turned to his only hope and wrote a letter to God asking for a hundred pesos to sow his field again and live until the next crop grew.',
        ],
        keyPoints: [
          'Lencho’s ripe cornfield needed rain for a good harvest.',
          'The welcomed rain suddenly turned into a destructive hailstorm.',
          'For an hour, hailstones destroyed every leaf, flower, and corn plant.',
          'He asked God for 100 pesos to resow the field and feed his family.',
        ],
      },
      {
        id: 'lq-pp2-2',
        marks: 5,
        question:
          'How did the postmaster and the post office employees help Lencho? What does this show about their character?',
        answer: [
          'When the postman found a letter addressed simply to "God", he laughed heartily and showed it to the postmaster. Although the postmaster also broke out laughing at first, he quickly became serious and admired Lencho’s unshakable faith in God. Wanting to protect that faith from being broken, he decided to answer the letter.',
          'Since answering it needed more than goodwill and paper, the postmaster donated part of his own salary and requested help from his employees and several friends as an act of charity. Together, they managed to collect slightly more than half of the requested amount—seventy pesos. They sealed the money inside an envelope signed simply "God". This generous act reveals that the postmaster and his colleagues were kind, empathetic, and respectful of sincere human faith.',
        ],
        keyPoints: [
          'The postman brought the strangely addressed letter to the postmaster.',
          'The postmaster decided to reply so Lencho’s faith would stay unbroken.',
          'He gave part of his salary and gathered donations from staff and friends.',
          'They collected seventy pesos and signed the letter "God".',
        ],
      },
      {
        id: 'lq-pp2-3',
        marks: 5,
        question:
          'Why was Lencho angry when he counted the money, and what irony lies in his second letter to God?',
        answer: [
          'Lencho was not at all surprised to receive money from God because his faith was absolute. However, when he carefully counted the currency notes, he found only seventy pesos instead of the hundred pesos he had asked for. Since he firmly believed that God could neither make a mistake nor deny his request, he concluded that someone must have stolen the missing thirty pesos.',
          'In his second letter, he asked God to send the remaining thirty pesos immediately—but not through the mail, because he called the post office employees "a bunch of crooks". This creates the sharp irony of the story: the very people who sacrificed their own money out of kindness to help Lencho were unfairly blamed by him as thieves.',
        ],
        keyPoints: [
          'Lencho received 70 pesos instead of the 100 pesos he had requested.',
          'He believed God could never make a mistake or refuse him.',
          'He asked God to send the remaining 30 pesos directly, not by mail.',
          'Irony: he called his generous helpers "a bunch of crooks".',
        ],
      },
    ],
  },
  {
    chapterId: 'pp-3-at-the-high-school',
    genre: 'prose',
    questions: [
      {
        id: 'lq-pp3-1',
        marks: 5,
        question:
          'What was Gandhi’s experience with gymnastics and cricket at high school, and why did he dislike them?',
        answer: [
          'During his years at high school, Gandhi had a strong dislike for gymnastics and cricket. When the headmaster, Dorabji Edulji Gimi, made gymnastics and cricket compulsory for boys in the upper standards, Gandhi was reluctant to attend. His main reason was his shyness, and he also mistakenly believed that physical exercise had nothing to do with education.',
          'Another strong reason was his devotion to his father. He wanted to return home immediately after school hours to nurse and serve his ailing father, so compulsory games felt like a direct hindrance to that duty. One Saturday afternoon, misjudging the time because of cloudy weather and having no watch, he reached school late after the gymnastics class was over. He was fined for his absence, and when Mr. Gimi refused to believe his truthful explanation, Gandhi felt deeply pained by the accusation of lying.',
        ],
        keyPoints: [
          'Headmaster Dorabji Edulji Gimi made gymnastics and cricket compulsory.',
          'Gandhi was shy and falsely thought games had no link to education.',
          'He wanted to go straight home after school to serve his father.',
          'He felt deeply hurt when his truthful excuse for being late was disbelieved.',
        ],
      },
      {
        id: 'lq-pp3-2',
        marks: 5,
        question:
          'What views did Gandhi later hold about good handwriting? Why did he regret neglecting it in his youth?',
        answer: [
          'In his school days, Gandhi held the mistaken belief that good handwriting was not an essential part of education. He kept that careless notion until he travelled to England. Later, when he visited South Africa and saw the beautiful handwriting of young lawyers and educated men born and brought up there, he felt deeply ashamed of his own poor writing.',
          'He realised his mistake and tried hard to improve his handwriting later in life, but by then it was too late to undo the habit of his youth. From his personal regret, Gandhi strongly advises young students never to neglect handwriting, calling bad handwriting a sign of an imperfect education. He urges children to practise drawing shapes and letters carefully so that neat, legible writing develops naturally.',
        ],
        keyPoints: [
          'Gandhi originally thought good handwriting was unnecessary for education.',
          'Seeing the fine handwriting of young men in South Africa made him ashamed.',
          'He considered bad handwriting a sign of an imperfect education.',
          'He encouraged teaching drawing first so children form letters neatly.',
        ],
      },
      {
        id: 'lq-pp3-3',
        marks: 5,
        question:
          'Compare Gandhi’s experience in the Sanskrit class with his experience in the Persian class. What lesson did he learn?',
        answer: [
          'At high school, Gandhi found Sanskrit difficult because everything had to be learnt by heart, whereas his friends told him that Persian was very easy and its teacher was lenient. Tempted by ease, Gandhi left the Sanskrit class one day and sat in the Persian class. This greatly disappointed his Sanskrit teacher, Krishnashankar Pandya.',
          'The teacher lovingly called Gandhi aside and reminded him that as the son of a Vaishnava father, he should study the sacred language of his religion, offering to teach him personally to the best of his ability. Moved by his teacher’s warmth and care, Gandhi felt ashamed and returned to Sanskrit. Years later, he felt deeply grateful to Krishnashankar Pandya, noting that whatever little knowledge of Sanskrit he gained enabled him to appreciate India’s sacred texts.',
        ],
        keyPoints: [
          'Sanskrit felt hard to memorise; Persian seemed easier with a lenient teacher.',
          'Krishnashankar Pandya kindly persuaded Gandhi to return to Sanskrit.',
          'His teacher’s affection shamed Gandhi into correcting his choice.',
          'Gandhi later remained forever grateful for that wise guidance.',
        ],
      },
    ],
  },
  {
    chapterId: 'pp-4-solitary-reaper',
    genre: 'poetry',
    questions: [
      {
        id: 'lq-pp4-1',
        marks: 5,
        question:
          'Describe the scene Wordsworth saw in the Scottish Highlands in "The Solitary Reaper" and how the reaper’s song moved him.',
        answer: [
          'While walking through the mountainous regions of Scotland, William Wordsworth noticed a young Highland girl working all alone in a field. She was cutting and binding the grain while singing a sad, haunting melody to herself. Deeply moved by her singing, the poet told passers-by either to stop quietly or to pass gently so as not to disturb her.',
          'Her melancholy song was so powerful and sweet that the entire deep valley seemed to overflow with its sound. The poet stood motionless and listened in silence, spellbound by the beauty of her voice. Even after he began climbing up the hill and could no longer hear her, the melody stayed alive inside his heart for a long time afterwards.',
        ],
        keyPoints: [
          'A solitary Highland girl reaped and bound grain in a Scottish field.',
          'She sang a "melancholy strain" that filled the entire deep valley.',
          'The poet urged travellers to stop or gently pass without disturbing her.',
          'He carried the music in his heart long after leaving the valley.',
        ],
      },
      {
        id: 'lq-pp4-2',
        marks: 5,
        question:
          'How does Wordsworth compare the solitary reaper’s song to the songs of the nightingale and the cuckoo?',
        answer: [
          'To convey the extraordinary sweetness of the Highland girl’s voice, Wordsworth compares it to two famously melodious birds. First, he says no nightingale ever sang more welcome notes to tired groups of travellers resting in some shady oasis in the Arabian sands.',
          'Next, he compares her song to the thrilling voice of the cuckoo bird heard in springtime, breaking the silence of the seas among the farthest Hebrides islands. By stating that the girl’s song surpasses even these rare and enchanting bird songs, Wordsworth emphasizes how deeply touching, pure, and unforgettable her simple folk melody truly was.',
        ],
        keyPoints: [
          'Nightingale brings welcome comfort to weary travellers in Arabian sands.',
          'Cuckoo breaks the silence of the seas among the farthest Hebrides in spring.',
          'The reaper’s voice is judged sweeter and more thrilling than both birds.',
          'The comparisons highlight the universal power of human emotion in song.',
        ],
      },
      {
        id: 'lq-pp4-3',
        marks: 5,
        question:
          'What guesses does the poet make about the theme of the Highland girl’s song? Why could he not understand it?',
        answer: [
          'Wordsworth could not understand the exact words of the song because the Highland lass was singing in her local Scottish Gaelic dialect, which was unfamiliar to him. Yet the sorrowful tone of her voice clearly revealed that she was singing a sad melody, so the poet began guessing what her theme might be.',
          'He wondered whether she was singing about unhappy events from the distant past—such as old battles fought long ago—or about some familiar, everyday sorrow, loss, or pain that might happen again. Whatever the true subject was, the poet felt the song had no ending, and its pure emotional beauty stayed safely treasured in his memory.',
        ],
        keyPoints: [
          'The poet could not understand the words of her unfamiliar Highland dialect.',
          'He guessed it might be about "old, unhappy, far-off things" and past battles.',
          'Alternatively, it might express a common loss, grief, or everyday sorrow.',
          'The emotional power of music transcends literal language barriers.',
        ],
      },
    ],
  },
  {
    chapterId: 'pp-5-festivals-ne-india',
    genre: 'prose',
    questions: [
      {
        id: 'lq-pp5-1',
        marks: 5,
        question:
          'Describe the three kinds of Bihu celebrated in Assam and how people observe them with joy.',
        answer: [
          'Assam, blessed with lush greenery and the mighty river Brahmaputra, celebrates Bihu as its most important cultural festival. There are three kinds of Bihu observed at different stages of the agricultural calendar: Rongali Bihu (Bohag Bihu) in mid-April marks the onset of spring and the Assamese New Year; Kongali Bihu (Kaati Bihu) in mid-October is observed quietly by lighting lamps and praying to God for a good harvest; and Bhogali Bihu (Magh Bihu) in mid-January marks the end of the harvest season with feasting and joy.',
          'Bihu celebrations are lively and full of community spirit. Young men and women perform the energetic Bihu dance with brisk steps and graceful hand movements, accompanied by traditional instruments such as the dhol, pepa, cymbals, and bamboo clappers. Together, these festivals reflect Assam’s deep bond with farming, nature, and joyful togetherness.',
        ],
        keyPoints: [
          'Rongali Bihu (mid-April) welcomes spring and the New Year.',
          'Kongali Bihu (mid-October) involves lighting lamps and praying for crops.',
          'Bhogali/Magh Bihu (mid-January) celebrates the harvest’s end with feasts.',
          'Bihu dance features brisk steps, hand movements, dhol, pepa, cymbals, and bamboo clappers.',
        ],
      },
      {
        id: 'lq-pp5-2',
        marks: 5,
        question:
          'Write a short account of the festivals celebrated in Arunachal Pradesh, Manipur, and Mizoram.',
        answer: [
          'The festivals of North-East India celebrate farming, heritage, and family ties. In Arunachal Pradesh, Losar is celebrated as the New Year festival, while Mopin is the joyful harvest festival of the Galo tribe during which the traditional Popir dance is performed. Every September, the state also hosts the famous Ziro Festival, an iconic outdoor music festival celebrating local and independent artists.',
          'In Manipur, Ningol Chakouba revives and strengthens the loving bond between married daughters and their parents through grand feasts and blessings. During Cheiraoba, Manipuris climb nearby hilltops believing it helps them rise to a higher plane in life. In Mizoram, Chapchar Kut is eagerly awaited as the popular spring festival filled with traditional dances, music, and vibrant costumes.',
        ],
        keyPoints: [
          'Arunachal Pradesh: Losar (New Year), Mopin & Popir dance (Galo tribe), Ziro music festival.',
          'Manipur: Ningol Chakouba (family bond) and Cheiraoba (climbing hilltops).',
          'Mizoram: Chapchar Kut celebrated as the lively spring festival.',
          'All festivals honour agriculture, nature, and strong community spirit.',
        ],
      },
      {
        id: 'lq-pp5-3',
        marks: 5,
        question:
          'What are the major festivals of Meghalaya, Tripura, Nagaland, and Sikkim described in the lesson?',
        answer: [
          'Each state of North-East India contributes distinctive customs to the region’s cultural richness. Meghalaya celebrates Wangala, popularly known as the Hundred Drum Festival, honouring the harvest season with rhythmic drum beats and dances. In Tripura, Kharchi (Karachi) Puja is observed every July, during which fourteen traditional deities are worshipped with great devotion.',
          'Nagaland celebrates Moatsu in villages after the sowing season, and its world-famous Hornbill Festival is named after the state’s most admired bird. Sikkim, regarded as the "little brother" of the Seven Sisters and separated by the Siliguri Corridor, observes Saga Dawa (commemorating Lord Buddha’s birth, enlightenment, and death), Losoong (featuring the traditional Chaam mask dance), and Tihaar, its bright festival of lights.',
        ],
        keyPoints: [
          'Meghalaya: Wangala (Hundred Drum Festival).',
          'Tripura: Kharchi Puja every July worshipping 14 deities.',
          'Nagaland: Moatsu (after sowing) and Hornbill Festival (admired bird).',
          'Sikkim ("little brother"): Saga Dawa, Losoong (Chaam mask dance), and Tihaar.',
        ],
      },
    ],
  },
  {
    chapterId: 'pp-6-air-pollution',
    genre: 'prose',
    questions: [
      {
        id: 'lq-pp6-1',
        marks: 5,
        question:
          'What are the major causes of air pollution described in "Air Pollution: A Hidden Menace"?',
        answer: [
          'Pure dry air is made up of about 78% nitrogen, 21% oxygen, and small amounts of other gases, and an average adult exchanges around 15 kg of air every day. However, human activities constantly release harmful pollutants into the atmosphere. One of the biggest causes is heavy industry and power generation, where factories burn coal, coke, and furnace oil to produce steam, releasing smoke, soot, and obnoxious gases. The tragedy at Bhopal showed how deadly industrial gas leaks can be.',
          'Another major contributor is automobile exhaust. Vehicles release large quantities of toxic carbon monoxide and other harmful substances—in Greater Kolkata alone, automobiles spew around 1,500 tonnes of pollutants into the air daily. In addition, chemical compounds like chlorofluorocarbons used as refrigerants damage the atmosphere, turning clean air into a silent menace.',
        ],
        keyPoints: [
          'Industries burn coal, coke, and furnace oil, emitting smoke and toxic gases.',
          'Automobiles emit harmful carbon monoxide; Greater Kolkata faces ~1,500 tonnes daily.',
          'Industrial disasters such as Bhopal reveal severe chemical risks.',
          'Chlorofluorocarbons (refrigerants) further harm the protective atmosphere.',
        ],
      },
      {
        id: 'lq-pp6-2',
        marks: 5,
        question:
          'How does air pollution harm human health, plants, animals, and historic monuments?',
        answer: [
          'Air pollution seriously damages all living beings and even stone structures. For humans, inhaling polluted air irritates the eyes, makes throats scratchy, causes respiratory disorders, and turns the lungs into a garbage dump of pollutants. In fact, a person living in Kolkata inhales toxic substances roughly equal to smoking two packets of cigarettes every day.',
          'Nature suffers just as badly. Pollution from power plants kills trees, fumes from smelters poison cattle, and acid rain—containing oxides of sulphur and nitrogen—damages soil nutrients. Acid rain has affected 4,000 lakes in Sweden and threatened the Dipper bird along the rivers of Central Wales. Even non-living things decay: rubber tyres crack and turn porous, while acidic smog and acid rain slowly erode historic buildings in Krakow and famous monuments in Athens.',
        ],
        keyPoints: [
          'Causes respiratory illness, scratchy throats, and lung damage in humans.',
          'Kills trees (power plants), poisons cattle (smelters), and harms soil nutrients.',
          'Acid rain damaged 4,000 Swedish lakes and threatened Dipper birds in Central Wales.',
          'Destroys rubber tyres and historic buildings in Krakow and Athens.',
        ],
      },
      {
        id: 'lq-pp6-3',
        marks: 5,
        question:
          'Explain the three basic approaches suggested in the lesson to control air pollution.',
        answer: [
          'The lesson emphasizes that controlling air pollution is vital and describes three basic approaches to achieve cleaner air. First is preventive measures, which focus on stopping pollutants from forming in the first place—for instance, replacing high-pollution fuels with low-sulphur coal and oil in factories, a step that has already reduced pollution in many cities.',
          'Second is dispersal measures, which involve spreading pollutants safely into the atmosphere (such as using tall chimneys) so that toxic concentrations do not settle heavily near the ground. Third is collection measures, which capture pollutants at the source using special emission-control devices and filters before they escape into the air. Although these control devices are generally expensive, combining all three approaches is essential for safeguarding human health and our environment.',
        ],
        keyPoints: [
          'Preventive measures: use cleaner fuels like low-sulphur coal and oil.',
          'Dispersal measures: release gases so they dilute safely instead of concentrating.',
          'Collection measures: trap pollutants at the source using emission-control devices.',
          'Devices are costly, yet vital to protect public health and ecosystems.',
        ],
      },
    ],
  },
  {
    chapterId: 'pp-7-village-song',
    genre: 'poetry',
    questions: [
      {
        id: 'lq-pp7-1',
        marks: 5,
        question:
          'How does the mother try to persuade her daughter to stay home and marry in Sarojini Naidu’s "Village Song"?',
        answer: [
          'In Sarojini Naidu’s lyrical poem "Village Song", the mother lovingly calls her daughter "Honey child" and begs her not to leave home for the wild forest. She reminds the girl of the joyous wedding preparations already taking place: her bridegroom is riding towards the house, bridal songs and cradle songs are ready to celebrate her new life, and sandal-scented leisure awaits her.',
          'The mother also tries to tempt her with worldly treasures—beautiful bridal robes of silver and saffron glowing like the loom, delicious bridal cakes roasting on the hearth, and sparkling jewels. To discourage her further, she asks how the girl can turn away from the mother who fed her with golden grain and abandon her loving home for an uncertain life in the woods.',
        ],
        keyPoints: [
          'Addresses the daughter affectionately as "Honey child".',
          'Reminds her of the approaching bridegroom, jewels, and silver-saffron bridal robes.',
          'Mentions bridal cakes on the hearth and the mother’s tender nourishment.',
          'Urges her to choose worldly happiness, marriage, and family comfort.',
        ],
      },
      {
        id: 'lq-pp7-2',
        marks: 5,
        question:
          'Why does the daughter refuse worldly pleasures and choose the wild forest in "Village Song"?',
        answer: [
          'Despite her mother’s loving persuasion, the daughter remains firm in her decision to go to the wild forest. She feels deeply drawn by the mystical call of nature—the voices of the fairy-folk calling her beside the champa boughs and lotus-laden river-isles, where koels sing softly in the cool shade.',
          'To the daughter, human joys are fragile and short-lived. She observes that bridal songs and cradle songs inevitably carry the shadow of sorrow, and that the laughter of today is followed by the wind of death tomorrow. In contrast, the songs of the forest streams and natural world promise eternal peace, freedom, and spiritual harmony, which she values far above temporary wealth and marriage.',
        ],
        keyPoints: [
          'Heard the enchanting voices of the fairy-folk in the wild forest.',
          'Describes champa buds, koel-haunted river-isles, and gleaming lotus lilies.',
          'Believes bridal and cradle songs carry a cadence of sorrow.',
          'Feels worldly laughter fades before death, while forest-notes are sweeter.',
        ],
      },
      {
        id: 'lq-pp7-3',
        marks: 5,
        question:
          'Discuss the contrast between worldly life and nature portrayed through the dialogue in "Village Song".',
        answer: [
          'Sarojini Naidu structures "Village Song" as a tender dialogue between a mother and her daughter, highlighting two contrasting visions of life. The mother represents traditional worldly happiness—family security, marriage, fragrant clothes, festive sweets, ornaments, and social joy. Her world is warm, familiar, and rooted in human attachment.',
          'The daughter, on the other hand, represents spiritual longing and the timeless beauty of nature. She rejects jewels and wedding festivities because she recognises that mortal happiness fades quickly with grief and death. Through the rich imagery of champa flowers, lotus ponds, koels, and fairy songs, the poet suggests that lasting peace and deeper joy are found in simple harmony with nature.',
        ],
        keyPoints: [
          'Dialogue contrasts two perspectives: mother’s realism vs daughter’s idealism.',
          'Worldly life offers marriage, jewellery, robes, and family warmth.',
          'Nature offers freedom, peace, eternal beauty, and spiritual solace.',
          'Reminds readers that material pleasure is temporary and mixed with sorrow.',
        ],
      },
    ],
  },
  {
    chapterId: 'pp-8-flower-school',
    genre: 'poetry',
    questions: [
      {
        id: 'lq-pp8-1',
        marks: 5,
        question:
          'How does Rabindranath Tagore imaginatively describe the arrival of the monsoon and the flowers in "The Flower School"?',
        answer: [
          'In "The Flower School", Rabindranath Tagore turns the coming of the monsoon into a magical, playful scene. As dark storm clouds rumble in the sky and June showers begin to fall, the moist east wind comes marching over the heath to blow its bagpipes among the bamboos. It feels as though nature itself is playing a lively welcome march.',
          'At this joyful signal, crowds of flowers suddenly burst out from underground and dance wildly upon the grass in glee. Dressed in bright pink, yellow, and white, they rush outdoors happily as soon as the rain falls. Through this vivid personification, Tagore captures the freshness, energy, and sudden miracle of blooming flowers during the rainy season.',
        ],
        keyPoints: [
          'Storm clouds rumble and June showers pour down upon the earth.',
          'The moist east wind marches over the heath playing bagpipes in the bamboos.',
          'Flowers rush out in bright pink, yellow, and white to dance on the grass.',
          'Uses rich personification to depict nature’s seasonal awakening.',
        ],
      },
      {
        id: 'lq-pp8-2',
        marks: 5,
        question:
          'Why does the child imagine that the flowers attend an underground school? What happens when the rains come?',
        answer: [
          'Looking at how flowers stay hidden underground during the dry season and suddenly appear in crowds when June showers arrive, the child-speaker imaginatively thinks they are schoolchildren. He tells his mother that throughout the year, the flowers study inside a quiet school beneath the earth, doing their lessons with doors tightly shut.',
          'If any flower dares to come out early to play before the proper time, the strict master forces it to stand in a corner as punishment. However, the moment the monsoon rains begin, their long-awaited holidays arrive. The tree branches clash together in the forest, leaves rustle in the wild wind, thunder-clouds clap their giant hands, and the excited flower children rush out to enjoy their freedom.',
        ],
        keyPoints: [
          'Child imagines flowers live and study in a strict school underground.',
          'Doors stay shut during lessons; naughty flowers stand in a corner.',
          'The arrival of monsoon rains marks the start of their holidays.',
          'Branches clash, leaves rustle, and clouds clap as flowers rush outside.',
        ],
      },
      {
        id: 'lq-pp8-3',
        marks: 5,
        question:
          'Where does the child say the flowers’ real home is, and why are they in such a hurry to reach there?',
        answer: [
          'In the concluding lines of the poem, the child tells his mother that the true home of the flowers is high up in the sky, where the stars shine. That is why, once their underground school lets out for the holidays, the flowers are so eager and impatient to rise upwards and hurry homeward.',
          'Just as the little child himself eagerly stretches his arms towards his own loving mother after school, the flowers lift their arms towards the sky hoping to meet their mother there. This tender comparison unites childhood love, imagination, and nature, showing that every living creature longs for the warmth and comfort of home and maternal affection.',
        ],
        keyPoints: [
          'The flowers’ true home is imagined to be in the sky among the stars.',
          'They stretch their arms upwards just like a child reaching for its mother.',
          'Their haste reflects every child’s eagerness to return home after school.',
          'Highlights the universal bond between a mother and her child.',
        ],
      },
    ],
  },
  {
    chapterId: 'pp-9-formalin-jar',
    genre: 'poetry',
    questions: [
      {
        id: 'lq-pp9-1',
        marks: 5,
        question:
          'Who is the speaker in "From the Formalin Jar"? Why is it unhappy about its present condition?',
        answer: [
          'In Dr. Reeta S. Mani’s poignant poem "From the Formalin Jar", Vicky’s brain is personified as the speaker. Two years earlier, it had been an active, living part of a bright young college student named Vicky. Now, however, it has been preserved inside a glass jar filled with formalin—a simple chemical compound of hydrogen, oxygen, and carbon—in order to promote medical knowledge.',
          'The brain feels deep annoyance and disappointment (chagrin) because people stare at it again and again and casually call it just a "specimen". It wishes to remind everyone that it was never merely an object in a laboratory, but once held dreams, brilliance, memories of loved ones, and all the joys of a vibrant young life.',
        ],
        keyPoints: [
          'Vicky’s brain is personified as the speaker of the poem.',
          'Preserved in formalin (hydrogen, oxygen, carbon) for medical knowledge.',
          'Felt deep chagrin at being kept in a jar and labelled a "specimen".',
          'Reminds readers that it once belonged to a living, loving human being.',
        ],
      },
      {
        id: 'lq-pp9-2',
        marks: 5,
        question:
          'What kind of young man was Vicky? Describe his studies, motto, and love for his family.',
        answer: [
          'Vicky was a smart, energetic, and affectionate young college student. His favourite subjects—his true domain—were Computers and Mathematics, which showed his sharp analytical mind. He believed wholeheartedly in hard work and lived by the inspiring motto "No pain, no gain".',
          'Beyond his studies, Vicky had a warm and loving heart. He loved his parents more than anyone else in the world and deeply adored his grandmother, an old woman with gentle wrinkles on her face. Like any ordinary youth in college, he also had quiet dreams and tender feelings, stealing a shy glance at Lorraine. All of this makes his sudden, tragic loss even more heartbreaking.',
        ],
        keyPoints: [
          'Intelligent student whose domain was Computers and Mathematics.',
          'Lived by the determined motto: "No pain, no gain".',
          'Loved his parents dearly and adored his wrinkled grandmother.',
          'Secretly admired Lorraine at college, full of ordinary youthful dreams.',
        ],
      },
      {
        id: 'lq-pp9-3',
        marks: 5,
        question:
          'How did Vicky meet with his tragic death, and what vital message does the poem convey to young people?',
        answer: [
          'On a wet monsoon day, Vicky set out on his motorbike for an ordinary, mundane task—to visit his friend’s house. Tragically, he neglected to wear his helmet. On the slippery road, he met with a gory and inhumane fatal accident that ended his promising life instantly and left his entire family crushed with unbearable grief.',
          'Through Vicky’s sorrowful story, Dr. Reeta S. Mani sends an urgent warning to all young riders: risky driving is a terrible bane that steals precious lives in a single moment. The poem urges readers always to drive carefully, respect traffic rules, and wear a helmet—because one careless mistake can shatter an entire family forever.',
        ],
        keyPoints: [
          'Rode his bike to a friend’s house on a wet monsoon day without a helmet.',
          'Met with a gory, fatal accident that crushed his family with pain.',
          'Risky driving is warned against as a deadly "bane".',
          'Core message: drive safely and always wear a helmet to protect life.',
        ],
      },
    ],
  },
  {
    chapterId: 'pp-10-schools-goodbye',
    genre: 'prose',
    questions: [
      {
        id: 'lq-pp10-1',
        marks: 5,
        question:
          'What advice does Lord Eustace Percy give school leavers about maintaining good health and avoiding harmful habits?',
        answer: [
          'In "School’s Goodbye", Lord Eustace Percy—a former Minister of Education in Britain—reminds leaving students that success in life depends largely on good health. A sound mind in a sound body is the true foundation for achievement, so students must avoid anything that can gradually sap their physical strength and energy.',
          'He specifically warns young people against deadly habits that ruin both health and efficiency. He calls drinking alcohol the deadly enemy of health and efficiency, and notes that smoking in youth stunts the growing body and clouds the brain. By staying temperate in all things and practising self-control, students can safeguard their vitality and perform their duties with clear judgement.',
        ],
        keyPoints: [
          'Success in life depends largely on good health and a sound mind in a sound body.',
          'Avoid anything that gradually weakens (saps) health and energy.',
          'Drinking is the deadly enemy of health and efficiency.',
          'Smoking in youth stunts the body and clouds the brain; be temperate in all things.',
        ],
      },
      {
        id: 'lq-pp10-2',
        marks: 5,
        question:
          'How should students spend their leisure hours, choose companions, and plan their future careers according to Lord Eustace Percy?',
        answer: [
          'Lord Eustace Percy cautions school leavers against wasting their leisure hours in mere idling. Instead, they should use free time productively by reading good books, pursuing healthy and interesting hobbies, and keeping good companions and associations. He reminds them that to a large extent, a person is known by the company one keeps.',
          'Regarding their future livelihood, he advises students to choose a trade or profession that lasts for a long time, matches their genuine liking, and promises an interesting and happy future. He also encourages them to continue learning even after leaving school, work hard consistently, avoid gambling, and save sensibly to make provision for hard times.',
        ],
        keyPoints: [
          'Spend leisure wisely: read good books, follow hobbies, avoid mere idling.',
          'A person is known largely by the company one keeps.',
          'Choose a lasting profession suited to one’s liking with a happy future.',
          'Keep learning, work hard, avoid gambling, and save for hard times.',
        ],
      },
      {
        id: 'lq-pp10-3',
        marks: 5,
        question:
          'Why does Lord Eustace Percy call character a "priceless possession"? What moral values should students uphold?',
        answer: [
          'Lord Eustace Percy tells school leavers that above all else, an untarnished character—a character free from any stain or disgrace—is a priceless possession far more valuable than wealth or popularity. Fame and money can disappear overnight, but a clean reputation built on honesty and goodness earns lasting respect throughout life.',
          'To build such a noble character, he urges students to be truthful in all things, maintain courteous manners, and show kindness and helpfulness toward the weak and suffering. They must also have the courage to stand up for what is good, pure, and noble, remain loyal to their duties and the high ideals of their country, and strive to be a credit to their family and a good citizen of their nation.',
        ],
        keyPoints: [
          'An untarnished character without stain is a priceless possession.',
          'Be truthful in all things, polite in manners, and kind to the weak and suffering.',
          'Have courage to stand up for whatever is good, pure, and noble.',
          'Stay loyal to duties and national ideals to be a credit to family and country.',
        ],
      },
    ],
  },
];
