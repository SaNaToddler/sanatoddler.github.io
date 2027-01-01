(() => {
  'use strict';

  // Hit regions and brightness masks correspond to the generated wide artwork.
  const townObjects = [
    {id:'sun', name:'the sun', region:[122,7,151,146], tip:'Look up in the sky.', outline:'192,8 220,12 231,25 255,40 269,59 270,83 258,98 259,117 245,137 223,127 201,151 187,151 179,132 155,144 144,124 153,108 125,94 123,73 141,67 131,44 149,36 162,50 167,18'},
    {id:'parrot', name:'the parrot', region:[412,4,149,129], tip:'Look for the red bird with colourful wings.', outline:'413,7 441,17 469,43 476,19 499,40 527,33 550,39 560,53 552,78 531,88 508,108 472,124 419,132 444,110 459,87 430,58 418,34'},
    {id:'bird', name:'the blue bird', region:[625,13,136,88], tip:'Look for the blue flying bird.', outline:'628,13 647,25 670,44 688,27 708,23 725,33 747,17 755,26 750,55 732,79 709,97 688,89 664,76 639,54'},
    {id:'dove', name:'the white dove', region:[976,5,116,119], tip:'Look for the white bird flying in the sky.', outline:'979,13 994,6 1009,28 1018,55 1035,56 1053,43 1076,42 1090,31 1080,57 1066,77 1035,99 1014,120 994,117 984,99 991,84 980,64'},
    {id:'eagle', name:'the eagle', region:[1386,5,214,135], tip:'Look for the large brown bird with a white head.', outline:'1388,12 1403,5 1425,18 1450,52 1484,62 1505,54 1532,60 1559,49 1593,17 1598,35 1578,71 1545,100 1510,135 1476,139 1457,119 1438,135 1421,121 1434,98 1405,72'},
    {id:'blue-house', name:'the blue house', region:[234,150,186,146], tip:'Look for the house with blue walls.', outline:'240,215 271,167 275,150 296,151 296,166 342,161 417,227 412,291 252,294 239,260'},
    {id:'pink-house', name:'the pink house', region:[442,153,123,132], tip:'Look for a pink house.', outline:'442,207 470,170 509,170 511,153 525,154 526,173 562,209 553,281 462,281'},
    {id:'yellow-house', name:'the yellow house', region:[47,211,284,244], tip:'Look for the house with yellow walls.', outline:'47,321 103,247 106,214 146,211 149,228 214,228 331,327 320,414 285,428 257,453 113,433 72,400'},
    {id:'shih-tzu', name:'the Shih Tzu dog', region:[234,392,90,80], tip:'Look by the garden steps of the yellow house.', outline:'234,423 244,400 259,392 275,398 286,414 300,405 313,402 323,410 321,442 308,458 298,471 278,470 265,460 247,470 239,452'},
    {id:'school', name:'the school', region:[747,137,308,253], tip:'Look for the big clock.', outline:'747,249 782,213 838,213 850,197 903,164 906,137 934,144 932,157 920,159 961,197 968,213 1025,214 1054,250 1044,369 1015,382 775,386 754,350'},
    {id:'metro', name:'the metro train', region:[1006,125,406,98], tip:'Look for the red train on the raised railway.', outline:'1006,187 1020,156 1044,142 1091,135 1150,134 1175,129 1239,129 1264,128 1322,126 1389,129 1408,146 1412,174 1404,187 1364,197 1283,205 1180,214 1081,222 1025,218 1007,206'},
    {id:'hospital', name:'the hospital', region:[1238,199,331,162], tip:'Look for the building with the red cross.', outline:'1240,228 1309,221 1311,203 1481,201 1481,230 1567,235 1565,337 1514,355 1328,359 1240,329'},
    {id:'lighthouse', name:'the lighthouse', region:[1586,92,113,265], tip:'Look for the red and white tower by the sea.', outline:'1625,93 1640,97 1643,111 1665,127 1672,135 1664,156 1674,161 1670,182 1663,191 1680,326 1698,340 1693,352 1668,357 1603,357 1586,343 1596,329 1609,192 1597,182 1593,160 1605,156 1606,136 1600,131 1624,113'},
    {id:'bus', name:'the yellow school bus', region:[1020,308,173,106], tip:'Look for the yellow bus on the road.', outline:'1020,369 1038,330 1059,316 1123,309 1172,309 1186,318 1193,360 1181,393 1159,410 1065,414 1020,395'},
    {id:'bicycle', name:"the children's bicycle", region:[710,334,92,69], tip:'Look beside the school for the small pedal bicycle.', outline:'711,359 721,345 737,341 750,335 767,344 781,338 792,347 802,372 800,391 785,403 767,399 754,388 734,396 718,391 710,375'},
    {id:'fire-engine', name:'the fire engine', region:[582,216,132,100], tip:'Look behind the school for the red truck with the ladder.', outline:'583,286 585,255 606,245 609,234 660,217 699,218 712,229 713,273 703,292 680,305 652,314 607,315 583,303'},
    {id:'ambulance', name:'the ambulance', region:[1245,327,155,95], tip:'Look for the white vehicle with a red cross.', outline:'1246,335 1279,329 1351,328 1376,337 1396,356 1400,383 1387,405 1360,418 1270,422 1246,407'},
    {id:'green-car', name:'the green car', region:[496,325,104,94], tip:'Look for the green car on the road.', outline:'496,381 506,357 520,334 556,325 580,328 593,350 600,385 591,406 568,419 517,414 496,401'},
    {id:'taxi', name:'the yellow taxi', region:[366,487,174,116], tip:'Look for the yellow car with the taxi sign.', outline:'366,547 382,521 411,508 431,489 471,487 485,503 520,516 538,539 540,566 522,588 497,603 406,598 370,582'},
    {id:'blue-car', name:'the blue car', region:[101,545,209,148], tip:'Look for the blue car on the road.', outline:'102,632 117,591 147,561 183,548 226,545 262,558 290,582 308,614 309,649 288,682 261,692 127,688 102,668'},
    {id:'black-car', name:'the black seven-seater car', region:[586,405,179,111], tip:'Look for the large black family car on the road.', outline:'587,454 603,424 631,410 674,405 718,414 750,438 764,466 756,490 732,511 689,516 619,510 589,491'},
    {id:'bridge', name:'the wooden bridge', region:[352,563,416,170], tip:'Look for the wooden bridge above the water.', outline:'353,632 391,609 465,581 548,572 587,563 657,574 722,592 767,626 766,670 727,686 665,673 602,679 529,698 466,723 409,733 352,686'},
    {id:'swings', plural:true, name:'the swings', region:[918,419,144,102], tip:'Look in the playground.', outline:'918,505 937,428 1038,421 1051,431 1062,506 1046,520 1033,440 947,444 933,521'},
    {id:'slide', name:'the playground slide', region:[1020,399,155,139], tip:'Look for the yellow slide in the playground.', outline:'1021,521 1050,488 1078,440 1076,418 1103,399 1138,402 1151,414 1174,489 1172,519 1156,527 1139,453 1120,503 1084,533 1043,538'},
    {id:'bench', name:'the bench', region:[833,523,120,75], tip:'Look for a wooden seat along the garden path.', outline:'835,543 930,525 950,538 950,575 938,596 850,596 835,580'},
    {id:'gazebo', name:'the garden gazebo', region:[1144,478,180,157], tip:'Look for the purple roof in the garden.', outline:'1145,523 1234,479 1250,478 1320,522 1323,536 1305,546 1309,610 1294,632 1178,635 1155,619 1159,548'},
    {id:'picnic-basket', name:'the picnic basket', region:[1018,577,65,61], tip:'Look on the picnic blanket.', outline:'1020,603 1037,581 1054,577 1066,590 1071,601 1083,604 1077,630 1052,638 1022,628'},
    {id:'umbrella', name:'the blue beach umbrella', region:[1284,597,187,84], tip:'Look near the beach.', outline:'1283,651 1310,615 1350,602 1390,597 1434,611 1462,636 1471,651 1460,670 1430,670 1402,676 1345,678 1310,681 1286,666'},
    {id:'palm', name:'the palm tree', region:[1451,523,163,207], tip:'Look for the tall palm near the beach.', outline:'1452,563 1475,547 1499,524 1518,527 1535,552 1565,531 1591,540 1611,555 1610,578 1593,584 1614,613 1598,630 1580,613 1559,630 1558,653 1512,729 1465,730 1490,680 1517,622 1495,617 1460,633 1450,602'},
    {id:'bucket', name:'the red bucket', region:[1431,722,90,79], tip:'Look on the sand.', outline:'1432,739 1457,728 1481,723 1509,730 1521,740 1516,759 1505,795 1452,800 1435,767'},
    {id:'starfish', name:'the starfish', region:[1551,776,92,58], tip:'Look for the orange star on the sand.', outline:'1552,800 1587,793 1596,777 1609,793 1642,797 1618,810 1628,833 1600,822 1578,833 1585,812'},
    {id:'sailboat', name:'the big sailboat', region:[1619,399,178,177], tip:'Look on the blue sea for the large sailboat.', outline:'1620,548 1644,527 1673,465 1706,400 1712,401 1727,416 1741,414 1732,476 1776,527 1797,550 1783,568 1733,576 1669,571 1631,560'},
    {id:'swan', name:'the white swan', region:[725,710,124,88], tip:'Look in the pond.', outline:'726,744 737,724 750,711 765,716 776,731 774,752 817,742 848,748 841,777 819,792 772,798 740,787 727,770'},
    {id:'ducklings', plural:true, name:'the yellow ducklings', region:[551,723,112,61], tip:'Look for the two little yellow ducks in the pond.', outline:'552,747 564,734 577,725 591,725 602,738 598,757 586,766 561,764 552,754 612,765 624,749 635,737 648,739 662,752 658,771 645,784 620,779 612,765'},
    {id:'dolphin', name:'the multicolored dolphin', region:[1649,578,169,132], tip:'Look for the colourful dolphin jumping in the sea.', asset:'./game-book-art/v558/dolphin.webp', motion:'leap'},
    {id:'whales', plural:true, name:'the whales', region:[1718,230,140,94], tip:'Look for the large whale and its baby in the sea.', asset:'./game-book-art/v558/whales.webp', motion:'swim'},
    {id:'penguins', plural:true, name:'the penguins', region:[1718,718,95,95], tip:'Look for the black and white birds on the shore.', asset:'./game-book-art/v558/penguins.webp'},
    {id:'turtles', plural:true, name:'the turtles', region:[1520,677,200,98], tip:'Look beside the palm tree where the sand meets the sea.', asset:'./game-book-art/v558/turtles.webp'},
    {id:'water-lilies', plural:true, name:'the pink water lilies', region:[957,718,155,91], tip:'Look for pink flowers floating in the pond.', outline:'958,745 969,722 987,727 1001,718 1015,734 1034,727 1045,750 1047,772 1066,755 1080,745 1096,759 1113,776 1101,802 1078,809 1049,799 1025,783 986,779'}
  ];
  const townQuestionRows = [
    ['sun','parrot','bird','dove','eagle'],
    ['whales','lighthouse','hospital','metro','school','pink-house','blue-house','shih-tzu','yellow-house'],
    ['blue-car','taxi','bus','bicycle','green-car','black-car','fire-engine','ambulance','sailboat'],
    ['dolphin','palm','gazebo','picnic-basket','slide','swings','bench','bridge'],
    ['ducklings','swan','water-lilies','umbrella','bucket','starfish','turtles','penguins']
  ];
  const svgNS = 'http://www.w3.org/2000/svg';
  const wideScene = {width:1859, height:846, artwork:'./game-book-art/v580/find-asked-town-wide.webp'};
  const portraitScene = {
    width:1086, height:1448, artwork:'./game-book-art/v580/find-asked-town-portrait.webp',
    outlines:{
      'blue-car':'425,620 435,598 454,578 485,571 513,574 542,590 559,610 560,636 547,651 523,655 448,650 424,640',
      bus:'121,569 135,518 150,494 192,479 260,474 288,484 290,548 277,588 256,614 229,624 145,618 121,602',
      ambulance:'794,579 798,547 815,533 863,523 884,521 903,537 915,561 918,587 909,610 891,623 834,628 801,619 794,602'
    },
    regions:{
      sun:[18,17,184,167],parrot:[220,18,186,160],bird:[435,47,158,106],dove:[625,16,141,137],eagle:[813,14,253,154],
      'blue-house':[151,249,169,126],'pink-house':[298,247,126,130],'yellow-house':[15,269,192,171],'shih-tzu':[151,396,66,75],
      school:[409,260,302,264],metro:[587,200,337,96],hospital:[729,309,241,159],lighthouse:[969,188,109,289],
      bus:[121,474,170,151],'fire-engine':[269,368,126,94],'bicycle':[309,477,126,107],'black-car':[595,609,157,88],ambulance:[794,521,124,107],'green-car':[626,530,112,73],taxi:[214,650,158,95],'blue-car':[423,572,138,84],
      bridge:[23,976,459,185],swings:[338,722,182,129],slide:[464,673,188,188],bench:[185,832,179,121],
      gazebo:[639,753,196,210],'picnic-basket':[461,888,87,80],umbrella:[615,998,238,108],palm:[813,944,222,240],
      bucket:[771,1149,97,125],starfish:[905,1275,105,73],sailboat:[875,688,206,218],swan:[331,1143,144,117],
      ducklings:[207,1168,112,73],'water-lilies':[456,1234,190,116],
      dolphin:[919,575,165,110],whales:[952,478,133,93],penguins:[845,1326,124,118],turtles:[875,1187,206,89]
    }
  };
  const ultraWideScene = {
    width:2172, height:724, artwork:'./game-book-art/v580/find-asked-town-ultrawide.webp',
    regions:{
      sun:[198,10,149,140],parrot:[545,6,164,127],bird:[798,14,151,88],dove:[1197,5,123,115],eagle:[1608,4,229,132],
      'blue-house':[313,153,189,124],'pink-house':[530,153,125,119],'yellow-house':[73,185,302,226],'shih-tzu':[223,380,94,90],
      school:[915,120,310,230],metro:[1222,120,372,86],hospital:[1455,195,339,141],lighthouse:[1857,92,108,243],
      bus:[655,258,114,80],'fire-engine':[751,201,112,77],'bicycle':[905,314,89,61],'black-car':[717,355,153,96],ambulance:[1482,307,149,89],'green-car':[562,310,109,73],taxi:[492,432,164,92],'blue-car':[215,486,187,112],
      bridge:[459,498,406,131],swings:[1117,386,150,90],slide:[1216,365,169,125],bench:[1008,476,119,66],
      gazebo:[1380,418,179,142],'picnic-basket':[1234,515,63,54],umbrella:[1567,507,185,72],palm:[1737,435,167,187],
      bucket:[1714,605,79,71],starfish:[1846,654,87,58],sailboat:[1946,363,177,162],swan:[871,602,126,89],
      ducklings:[672,614,122,61],'water-lilies':[1128,615,158,76],
      dolphin:[1909,519,167,108],whales:[1971,227,186,103],penguins:[1938,630,110,91],turtles:[1763,574,146,78]
    }
  };

  const parkObjects = [
    {id:'sun', name:'the sun', tip:'Look up in the sky.'},
    {id:'kite', name:'the kite', tip:'Look for the colourful kite in the sky.'},
    {id:'tree', name:'the tree', tip:'Look for the tall leafy tree.'},
    {id:'swings', name:'the swings', plural:true, tip:'Look for the hanging seats.'},
    {id:'slide', name:'the slide', tip:'Look for the yellow slide.'},
    {id:'climbing-frame', name:'the climbing frame', tip:'Look for the dome of climbing bars.'},
    {id:'tunnel', name:'the play tunnel', tip:'Look for the colourful tunnel to crawl through.'},
    {id:'seesaw', name:'the seesaw', tip:'Look for the long board that goes up and down.'},
    {id:'roundabout', name:'the merry-go-round', tip:'Look for the round spinning ride.'},
    {id:'spring-rider', name:'the rocking horse', tip:'Look for the little horse on a spring.'},
    {id:'sandpit', name:'the sandpit', tip:'Look for the big box of sand.'},
    {id:'bench', name:'the park bench', tip:'Look for the wooden seat.'},
    {id:'fountain', name:'the drinking fountain', tip:'Look for the fountain where we can drink water.'},
    {id:'bin', name:'the trash bin', tip:'Look for the green bin.'},
    {id:'tricycle', name:'the tricycle', tip:'Look for the little bike with three wheels.'},
    {id:'ball', name:'the ball', tip:'Look for the round colourful ball.'}
  ];

  const parkQuestionRows = [
    ['sun','kite'],
    ['tree','swings','slide','climbing-frame','tunnel'],
    ['seesaw','roundabout','spring-rider','sandpit'],
    ['bench','fountain','bin','tricycle','ball']
  ];
  const parkWide = {
    width:1859, height:846, artwork:'./game-book-art/v570/play-park-wide.webp',
    regions:{
      sun:[394,4,164,153],kite:[1555,7,241,191],tree:[0,0,376,400],
      swings:[319,181,351,208],slide:[703,147,345,242], 'climbing-frame':[1094,190,329,194],tunnel:[1475,210,279,185],
      seesaw:[211,382,400,166],roundabout:[679,386,317,169],'spring-rider':[1068,354,234,216],sandpit:[1364,411,442,164],
      bench:[110,551,439,267],fountain:[610,537,161,282],bin:[876,554,158,242],tricycle:[1155,549,314,253],ball:[1552,592,216,197]
    },
    outlines:{
      tree:'0,0 349,0 376,89 354,145 269,187 224,220 180,308 201,357 239,381 204,400 0,400',
      'spring-rider':'1068,428 1094,379 1103,356 1126,356 1155,379 1190,414 1234,425 1261,420 1293,447 1300,471 1292,521 1270,531 1231,525 1228,550 1204,569 1142,569 1129,550 1167,534 1134,510 1102,538 1075,516 1095,477 1070,463'
    }
  };
  const parkPortrait = {
    width:1086, height:1448, artwork:'./game-book-art/v570/play-park-portrait.webp',
    questionRows:[['sun','kite'],['tree','swings','slide'],['climbing-frame','tunnel','seesaw'],['roundabout','spring-rider','sandpit'],['bench','fountain','bin','tricycle'],['ball']],
    regions:{
      sun:[175,5,220,200],kite:[645,6,335,200],tree:[0,150,324,333],
      swings:[347,258,353,244],slide:[731,202,333,302],'climbing-frame':[31,518,297,203],tunnel:[382,528,308,187],
      seesaw:[727,531,342,165],roundabout:[47,752,314,178],'spring-rider':[423,713,221,226],sandpit:[687,760,384,193],
      bench:[31,965,335,244],fountain:[387,951,133,230],bin:[580,953,144,220],tricycle:[759,964,304,235],ball:[427,1188,237,229]
    }
  };
  const parkUltraWide = {
    width:2172, height:724, artwork:'./game-book-art/v570/play-park-ultrawide.webp',
    regions:{
      sun:[341,0,171,151],kite:[1860,0,248,197],tree:[0,13,383,423],
      swings:[382,150,318,209],slide:[765,111,325,232],'climbing-frame':[1170,123,297,207],tunnel:[1560,193,267,162],
      seesaw:[405,344,425,140],roundabout:[940,319,287,161],'spring-rider':[1324,304,210,211],sandpit:[1616,352,410,161],
      bench:[186,474,342,223],fountain:[681,445,139,247],bin:[915,486,139,207],tricycle:[1168,469,278,222],ball:[1570,490,200,182]
    },
    outlines:{
      tree:'0,15 280,15 336,60 383,154 373,231 280,281 227,306 201,371 240,421 204,436 0,436',
      'spring-rider':'1324,365 1344,326 1365,305 1381,307 1402,332 1420,361 1451,374 1486,369 1527,392 1534,410 1526,456 1504,470 1471,466 1477,493 1493,507 1458,515 1372,513 1356,502 1373,487 1399,480 1398,463 1352,464 1333,443 1350,414 1325,389'
    }
  };

  const farmObjects = [
    {id:'cow', name:'the cow', tip:'Look for the black and white dairy cow.'},
    {id:'buffalo', name:'the water buffalo', tip:'Look for the dark buffalo with broad curved horns.'},
    {id:'horse', name:'the horse', tip:'Look for the tall brown horse.'},
    {id:'donkey', name:'the donkey', tip:'Look for the grey animal with long ears.'},
    {id:'alpaca', name:'the alpaca', tip:'Look for the fluffy animal with a long neck.'},
    {id:'ostrich', name:'the ostrich', tip:'Look for the tall bird with a long bare neck and black and white feathers.'},
    {id:'emu', name:'the emu', tip:'Look for the tall shaggy brown bird.'},
    {id:'sheep', name:'the sheep', tip:'Look for the animal with thick white wool.'},
    {id:'goat', name:'the goat', tip:'Look for the animal with horns and a little beard.'},
    {id:'pig', name:'the pig', tip:'Look for the pink animal with a round snout.'},
    {id:'rabbit', name:'the rabbit', tip:'Look for the little white animal with long ears.'},
    {id:'dog', name:'the dog', tip:'Look for the friendly farm dog.'},
    {id:'cat', name:'the cat', tip:'Look for the ginger cat.'},
    {id:'peacock', name:'the peacock', tip:'Look for the bird with the beautiful colourful fan tail.'},
    {id:'turkey', name:'the turkey', tip:'Look for the bird with a red wattle and a broad brown tail.'},
    {id:'duck', name:'the duck', tip:'Look for the bird with a flat orange bill.'},
    {id:'goose', name:'the goose', tip:'Look for the water bird with a longer neck.'},
    {id:'rooster', name:'the rooster', tip:'Look for the bright chicken with a red comb.'},
    {id:'hen', name:'the chicken', tip:'Look for the brown hen, a female chicken.'},
    {id:'chicks', name:'the chicks', plural:true, tip:'Look for the little yellow baby chickens.'},
    {id:'guinea-fowl', name:'the guinea fowl', tip:'Look for the bird with spotted grey feathers.'},
    {id:'quail', name:'the quail', tip:'Look for the small brown bird.'},
    {id:'pigeon', name:'the pigeon', tip:'Look for the grey bird with a shiny blue green neck.'}
  ];

  const farmQuestionRows = [
    ['cow','buffalo','horse','donkey','alpaca','ostrich','emu'],
    ['sheep','goat','pig','rabbit','dog','cat'],
    ['peacock','turkey','duck','goose'],
    ['rooster','hen','chicks','guinea-fowl','quail','pigeon']
  ];
  const farmWide = {
    width:1859, height:846, artwork:'./game-book-art/v571/farm-wide.webp',
    regions:{
      cow:[60,38,314,237],buffalo:[369,48,276,223],horse:[649,5,260,272],donkey:[907,26,222,249],
      alpaca:[1141,33,200,241],ostrich:[1380,15,193,258],emu:[1639,63,168,211],
      sheep:[145,251,245,186],goat:[432,234,223,200],pig:[714,283,258,156],rabbit:[1030,270,150,163],dog:[1264,251,140,181],cat:[1544,256,185,168],
      peacock:[165,404,399,246],turkey:[598,414,253,238],duck:[1040,451,203,188],goose:[1452,382,232,254],
      rooster:[65,590,273,240],hen:[444,620,188,209],chicks:[694,699,228,118],'guinea-fowl':[1023,614,223,215],quail:[1318,670,180,156],pigeon:[1581,625,218,198]
    },
    outlines:{
      peacock:'166,566 179,506 226,439 310,405 395,406 477,430 534,495 564,586 490,608 427,606 421,622 413,648 359,649 346,624 340,606 167,608',
      goose:'1452,405 1467,392 1491,383 1513,385 1527,410 1532,452 1548,483 1625,490 1684,542 1671,568 1631,590 1584,603 1582,633 1541,636 1518,626 1514,597 1486,579 1464,548 1476,482 1476,430 1452,424'
    }
  };
  const farmPortrait = {
    width:1086, height:1448, artwork:'./game-book-art/v571/farm-portrait.webp',
    questionRows:[['cow','buffalo','horse','donkey'],['alpaca','sheep','goat','pig'],['rabbit','dog','cat','ostrich','emu'],['peacock','turkey','duck','goose'],['rooster','hen','chicks','guinea-fowl','quail','pigeon']],
    regions:{
      cow:[21,168,284,233],buffalo:[285,180,271,228],horse:[575,143,255,263],donkey:[842,175,217,234],
      alpaca:[42,390,220,261],sheep:[297,436,234,201],goat:[560,415,216,216],pig:[817,467,242,167],
      rabbit:[35,700,146,170],dog:[182,665,174,207],cat:[371,685,153,187],ostrich:[583,625,222,277],emu:[819,638,240,255],
      peacock:[13,879,347,252],turkey:[376,909,211,220],duck:[626,935,175,189],goose:[853,897,215,228],
      rooster:[13,1123,195,226],hen:[219,1160,148,185],chicks:[367,1226,173,116],'guinea-fowl':[547,1144,173,202],quail:[724,1188,146,152],pigeon:[885,1165,180,170]
    }
  };
  const farmUltraWide = {
    width:2172, height:724, artwork:'./game-book-art/v571/farm-ultrawide.webp',
    questionRows:[['cow','buffalo','horse','donkey','alpaca','ostrich','emu'],['sheep','goat','pig','rabbit','dog','cat','peacock','turkey','duck','goose'],['rooster','hen','chicks','guinea-fowl','quail','pigeon']],
    regions:{
      cow:[183,44,284,255],buffalo:[473,62,292,231],horse:[746,7,252,285],donkey:[1006,16,212,276],
      alpaca:[1273,22,183,267],ostrich:[1559,11,178,297],emu:[1840,59,172,246],
      sheep:[52,280,213,201],goat:[278,268,205,217],pig:[497,312,203,172],rabbit:[714,297,138,183],dog:[864,286,181,194],cat:[1040,297,129,183],
      peacock:[1171,277,221,207],turkey:[1392,272,193,212],duck:[1623,325,151,164],goose:[1772,279,179,209],
      rooster:[247,466,234,236],hen:[542,482,174,215],chicks:[773,532,312,145],'guinea-fowl':[1145,480,212,209],quail:[1421,499,180,193],pigeon:[1658,495,223,200]
    }
  };

  const zooObjects = [
    {id:'elephant', name:'the elephant', tip:'Look for the big grey animal with a long trunk.'},
    {id:'giraffe', name:'the giraffe', tip:'Look for the very tall animal with a long neck.'},
    {id:'zebra', name:'the zebra', tip:'Look for the animal with black and white stripes.'},
    {id:'rhino', name:'the rhinoceros', tip:'Look for the grey animal with horns on its nose.'},
    {id:'hippo', name:'the hippopotamus', tip:'Look for the wide grey animal with a big mouth.'},
    {id:'camel', name:'the camel', tip:'Look for the animal with humps on its back.'},
    {id:'lion', name:'the lion', tip:'Look for the big cat with a golden mane.'},
    {id:'tiger', name:'the tiger', tip:'Look for the orange big cat with black stripes.'},
    {id:'leopard', name:'the leopard', tip:'Look for the sturdy golden cat with rosette shaped spots.'},
    {id:'cheetah', name:'the cheetah', tip:'Look for the slender spotted cat with dark tear marks on its face.'},
    {id:'brown-bear', name:'the brown bear', tip:'Look for the big furry brown bear.'},
    {id:'polar-bear', name:'the polar bear', tip:'Look for the big white bear.'},
    {id:'panda', name:'the panda', tip:'Look for the black and white bear.'},
    {id:'gorilla', name:'the gorilla', tip:'Look for the large dark ape with broad shoulders.'},
    {id:'chimpanzee', name:'the chimpanzee', tip:'Look for the smaller dark ape with a light face.'},
    {id:'orangutan', name:'the orangutan', tip:'Look for the ape with long orange hair.'},
    {id:'monkey', name:'the capuchin monkey', tip:'Look for the small monkey with a long tail.'},
    {id:'kangaroo', name:'the kangaroo', tip:'Look for the animal with big back feet and a long strong tail.'},
    {id:'koala', name:'the koala', tip:'Look for the little grey animal hugging a tree.'},
    {id:'wolf', name:'the wolf', tip:'Look for the grey wild animal with pointed ears.'},
    {id:'fox', name:'the fox', tip:'Look for the reddish animal with a bushy tail.'},
    {id:'deer', name:'the deer', tip:'Look for the animal with branching antlers.'},
    {id:'lemur', name:'the ring-tailed lemur', tip:'Look for the animal with a striped tail.'},
    {id:'meerkat', name:'the meerkat', tip:'Look for the small tan animal standing upright.'},
    {id:'crocodile', name:'the crocodile', tip:'Look for the long green reptile with a big snout.'},
    {id:'flamingo', name:'the flamingo', tip:'Look for the pink bird with very long legs.'},
    {id:'penguin', name:'the penguin', tip:'Look for the black and white bird that cannot fly.'},
    {id:'tortoise', name:'the tortoise', tip:'Look for the reptile with a round domed shell.'}
  ];

  const zooQuestionRows = [
    ['elephant','giraffe','zebra','rhino','hippo','camel'],
    ['lion','tiger','leopard','cheetah','brown-bear','polar-bear','panda'],
    ['gorilla','chimpanzee','orangutan','monkey','kangaroo','koala'],
    ['wolf','fox','deer','lemur','meerkat','crocodile','flamingo','penguin','tortoise']
  ];
  const zooWide = {
    width:1859, height:846, artwork:'./game-book-art/v573/zoo-wide.webp',
    regions:{
      elephant:[58,12,333,246],giraffe:[398,5,231,253],zebra:[617,46,209,216],rhino:[850,64,285,191],hippo:[1177,85,294,172],camel:[1523,32,281,226],
      lion:[14,237,291,210],tiger:[302,255,272,192],leopard:[545,255,287,188],cheetah:[805,250,244,193],'brown-bear':[1060,252,240,193],'polar-bear':[1337,245,226,173],panda:[1599,266,204,178],
      gorilla:[125,400,252,225],chimpanzee:[438,455,148,172],orangutan:[647,439,227,187],monkey:[930,469,175,161],kangaroo:[1096,422,289,207],koala:[1512,435,168,192],
      wolf:[18,613,219,201],fox:[229,639,207,176],deer:[444,574,214,246],lemur:[646,635,165,187],meerkat:[805,631,115,188],crocodile:[918,690,349,117],flamingo:[1273,569,152,248],penguin:[1450,631,102,188],tortoise:[1568,644,259,165]
    },
    outlines:{
      leopard:'545,395 565,390 585,403 602,400 614,345 638,304 705,282 754,277 777,258 812,255 831,271 832,306 816,341 797,361 790,441 766,443 743,397 728,396 717,441 689,443 679,394 659,393 637,441 613,442 602,411 581,422 545,418',
      cheetah:'805,395 821,388 840,398 850,376 865,329 893,286 955,286 987,251 1034,250 1049,274 1046,315 1030,345 1017,373 1020,443 994,443 975,400 963,389 951,443 927,443 919,399 902,396 879,442 857,443 855,405 830,420 805,412',
      deer:'444,668 553,664 551,574 658,574 658,698 621,712 621,820 444,820',
      flamingo:'1273,678 1300,646 1361,637 1371,595 1384,573 1415,569 1424,589 1425,621 1403,624 1395,657 1410,698 1379,721 1390,817 1355,817 1344,722 1310,722 1300,715 1273,712'
    }
  };
  const zooPortrait = {
    width:1086, height:1448, artwork:'./game-book-art/v573/zoo-portrait.webp',
    questionRows:[['elephant','giraffe','zebra','rhino'],['hippo','camel','lion','tiger'],['leopard','cheetah','brown-bear','polar-bear','panda'],['gorilla','chimpanzee','orangutan','monkey','kangaroo','koala'],['wolf','fox','deer','lemur','meerkat'],['crocodile','flamingo','penguin','tortoise']],
    regions:{
      elephant:[25,83,324,253],giraffe:[348,5,200,332],zebra:[545,112,234,226],rhino:[793,142,274,196],
      hippo:[17,367,279,178],camel:[303,338,232,209],lion:[509,341,266,207],tiger:[766,373,292,177],
      leopard:[7,566,221,183],cheetah:[205,552,220,196],'brown-bear':[424,555,219,195],'polar-bear':[636,563,232,163],panda:[874,583,202,162],
      gorilla:[8,753,200,220],chimpanzee:[217,802,135,169],orangutan:[357,775,187,194],monkey:[549,795,143,168],kangaroo:[707,752,252,216],koala:[908,756,174,211],
      wolf:[15,985,228,202],fox:[224,1004,225,181],deer:[469,961,216,232],lemur:[717,988,177,201],meerkat:[908,987,142,206],
      crocodile:[18,1233,357,152],flamingo:[389,1189,160,229],penguin:[606,1194,126,214],tortoise:[777,1206,276,176]
    }
  };
  const zooUltraWide = {
    width:2172, height:724, artwork:'./game-book-art/v573/zoo-ultrawide.webp',
    regions:{
      elephant:[259,0,304,212],giraffe:[595,5,206,213],zebra:[812,42,196,176],rhino:[1030,55,271,158],hippo:[1360,69,280,145],camel:[1720,19,220,193],
      lion:[111,199,245,185],tiger:[391,216,276,163],leopard:[677,224,260,156],cheetah:[945,211,231,171],'brown-bear':[1220,207,247,174],'polar-bear':[1515,198,241,154],panda:[1857,226,169,147],
      gorilla:[234,348,220,184],chimpanzee:[548,376,169,155],orangutan:[784,360,238,168],monkey:[1094,371,191,160],kangaroo:[1298,344,284,195],koala:[1739,365,150,167],
      wolf:[108,527,224,175],fox:[333,532,213,174],deer:[578,492,192,215],lemur:[806,525,184,181],meerkat:[991,527,123,175],crocodile:[1135,580,373,110],flamingo:[1520,490,137,214],penguin:[1688,529,113,176],tortoise:[1828,544,228,152]
    },
    outlines:{
      deer:'578,563 662,562 666,493 770,492 770,605 735,625 735,707 578,707',
      flamingo:'1520,599 1548,560 1603,544 1604,513 1620,491 1645,490 1657,515 1653,537 1636,537 1642,575 1633,612 1612,633 1619,704 1580,704 1575,634 1541,621 1520,613'
    }
  };

  const ageScenes = {
    2: {name:'My Play Park', objects:parkObjects, questionRows:parkQuestionRows, wide:parkWide, portrait:parkPortrait, ultrawide:parkUltraWide},
    3: {name:'My Farm', objects:farmObjects, questionRows:farmQuestionRows, wide:farmWide, portrait:farmPortrait, ultrawide:farmUltraWide},
    4: {name:'My Zoo', objects:zooObjects, questionRows:zooQuestionRows, wide:zooWide, portrait:zooPortrait, ultrawide:zooUltraWide},
    5: {name:'My Town', objects:townObjects, questionRows:townQuestionRows, wide:wideScene, portrait:portraitScene, ultrawide:ultraWideScene}
  };

  function mount({room, hint, speak, stopSpeaking, demoState, feedback, isBlocked}) {
    const map = room.querySelector('#find-asked-map');
    const stage = room.querySelector('#find-asked-stage');
    const toolbar = room.querySelector('#find-asked-toolbar');
    const tab = room.querySelector('#find-asked-town-tab');
    const selectTab = room.querySelector('#find-asked-select-tab');
    const popToggle = room.querySelector('#find-asked-pop-toggle');
    const popPreview = room.querySelector('#find-asked-pop-preview');
    const popArt = room.querySelector('#find-asked-pop-art');
    const popSprite = room.querySelector('#find-asked-pop-sprite');
    const popClip = room.querySelector('#find-asked-pop-clip rect');
    const popFrame = room.querySelector('#find-asked-pop-frame');
    const repeat = room.querySelector('#find-asked-repeat');
    const objectList = room.querySelector('#find-asked-object-list');
    const listHeading = room.querySelector('#find-asked-list-heading');
    const objectListItems = room.querySelector('#find-asked-list-items');
    const counter = room.querySelector('#find-asked-counter');
    const localQuestion = room.querySelector('#find-asked-question');
    const targets = room.querySelector('#find-asked-targets');
    const tipArt = room.querySelector('#find-asked-tip-art');
    const tipShape = room.querySelector('#find-asked-tip-shape');
    const tipMask = room.querySelector('#find-asked-tip-mask');
    const townArt = map.querySelector('image');
    const seaAnimals = room.querySelector('#find-asked-sea-animals');
    const nodes = new Map();
    const outlines = new Map();
    const listItems = new Map();
    const sprites = new Map();
    const popDetails = new Map();
    const roomyTargets = new Set(['swings','ducklings']);

    let active = false, age = 0, queue = [], current = null, found = 0;
    let advancing = false, advanceTimer = null, demoActive = false, demoMotion = null;
    let wrongTimer = null, lastWrong = 0;
    let tipTimer = null, tipVisible = false, tipObject = null;
    let content = null, scene = null, objects = [], objectsById = new Map();
    let mode = 'find', identified = null;
    let popEnabled = true, popHold = null, suppressPopClick = false;
    try { popEnabled = localStorage.getItem('sanaFindAskedPopV1') !== 'off'; } catch {}
    const selectInstruction = 'Touch any object to hear its name.';
    const playable = () => active && Boolean(content);
    const selecting = () => mode === 'select';
    const identification = object => (object.plural ? 'These are ' : 'This is ') + object.name + '.';
    const selectionMessage = () => identified ? identification(identified) : selectInstruction;

    function loadContent(nextContent) {
      if (content === nextContent) return;
      content = nextContent;
      scene = null;
      objects = content?.objects || [];
      objectsById = new Map(objects.map(object => [object.id, object]));
      targets.replaceChildren();
      seaAnimals.replaceChildren();
      objectListItems.replaceChildren();
      nodes.clear();
      outlines.clear();
      listItems.clear();
      sprites.clear();
      popDetails.clear();
      if (content) {
        map.setAttribute('aria-label', 'Illustrated ' + content.name + ' map');
        toolbar.querySelector('[role="tablist"]').setAttribute('aria-label', content.name + ' activities');
      }
      for (const object of objects) {
        const rectangular = Boolean(object.asset) || roomyTargets.has(object.id);
        const node = document.createElementNS(svgNS, rectangular ? 'rect' : 'polygon');
        if (rectangular) node.setAttribute('rx',14);
        node.setAttribute('class','find-asked-target');
        node.setAttribute('data-find-object',object.id);
        node.setAttribute('role','button');
        node.setAttribute('aria-label',object.name);
        node.setAttribute('tabindex','0');
        const outline = document.createElementNS(svgNS, 'rect');
        outline.setAttribute('class','find-asked-outline');
        outline.setAttribute('aria-hidden','true');
        if (object.asset) {
          const group = document.createElementNS(svgNS, 'g');
          const art = document.createElementNS(svgNS, 'image');
          art.setAttribute('preserveAspectRatio','xMidYMid meet');
          art.setAttribute('aria-hidden','true');
          art.setAttribute('class','find-asked-sea-art');
          art.setAttribute('data-find-animal',object.id);
          if (object.motion) group.setAttribute('class','find-asked-motion-' + object.motion);
          group.append(art, node, outline);
          seaAnimals.append(group);
          sprites.set(object.id, art);
        } else targets.append(node, outline);
        nodes.set(object.id,node);
        outlines.set(object.id,outline);
        const item = document.createElement('li');
        const name = object.name.replace(/^the /, '');
        item.textContent = name[0].toUpperCase() + name.slice(1);
        objectListItems.append(item);
        listItems.set(object.id, item);
      }
    }
    function geometryFor(object) {
      const layout = scene || content?.wide;
      const region = layout?.regions?.[object.id];
      const override = layout?.outlines?.[object.id];
      if (region && override) return {region, outline:override};
      if (!region) return object;
      const [x,y,width,height] = region;
      if (!object.outline) return {region, outline:`${x},${y} ${x+width},${y} ${x+width},${y+height} ${x},${y+height}`};
      const [sourceX,sourceY,sourceWidth,sourceHeight] = object.region;
      const outline = object.outline.split(' ').map(point => {
        const [px,py] = point.split(',').map(Number);
        return [x+(px-sourceX)*width/sourceWidth,y+(py-sourceY)*height/sourceHeight].join(',');
      }).join(' ');
      return {region, outline};
    }
    function updateOutlines() {
      if (!scene || !stage.clientWidth || !stage.clientHeight) return;
      // A small gap in screen pixels keeps the dotted frame outside the hit shape.
      const scaleX = scene.width / stage.clientWidth;
      const scaleY = scene.height / stage.clientHeight;
      const gapX = 3 * scaleX;
      const gapY = 3 * scaleY;
      for (const [id, node] of nodes) {
        const bounds = node.getBBox();
        const outline = outlines.get(id);
        const x = Math.max(0, bounds.x - gapX);
        const y = Math.max(0, bounds.y - gapY);
        const right = Math.min(scene.width, bounds.x + bounds.width + gapX);
        const bottom = Math.min(scene.height, bounds.y + bounds.height + gapY);
        for (const [key, value] of Object.entries({
          x, y, width:right-x, height:bottom-y, rx:5*scaleX, ry:5*scaleY
        })) outline.setAttribute(key,value);
      }
    }
    function updateScene() {
      if (!playable() || !stage.clientWidth || !stage.clientHeight) return;
      const ratio = stage.clientWidth / stage.clientHeight;
      const nextScene = ratio < 1.15 ? content.portrait : ratio > 2.65 ? content.ultrawide : content.wide;
      if (scene === nextScene) {
        updateOutlines();
        return;
      }
      clearPopHold();
      scene = nextScene;
      map.setAttribute('viewBox', '0 0 ' + scene.width + ' ' + scene.height);
      for (const image of [townArt, tipArt]) {
        image.setAttribute('href', scene.artwork);
        image.setAttribute('width', scene.width);
        image.setAttribute('height', scene.height);
      }
      tipMask.setAttribute('width', scene.width);
      tipMask.setAttribute('height', scene.height);
      for (const object of objects) {
        const geometry = geometryFor(object);
        const node = nodes.get(object.id);
        const sprite = sprites.get(object.id);
        if (sprite) sprite.setAttribute('href', object.asset);
        if (node.localName === 'rect') {
          const [x,y,width,height] = geometry.region;
          for (const [key,value] of Object.entries({x,y,width,height})) {
            node.setAttribute(key,value);
            if (sprite) sprite.setAttribute(key,value);
          }
        } else node.setAttribute('points', geometry.outline);
      }
      updateOutlines();
      if (tipVisible && tipObject && !tipObject.asset) tipShape.setAttribute('points', geometryFor(tipObject).outline);
    }
    const questionFor = object => (object.plural ? 'Where are ' : 'Where is ') + object.name + '?';
    const question = () => current ? questionFor(current) : '';
    const questionWithTip = () => question() + (tipVisible ? ' Tip: ' + current.tip : '');
    const say = (message, aloud) => {
      localQuestion.textContent = message;
      hint(message);
      if (aloud && !isBlocked() && !document.hidden) return speak(message);
      return 0;
    };
    function orderedQuestions() {
      const centerX = object => {
        const [x,,width] = geometryFor(object).region;
        return x + width / 2;
      };
      return (scene?.questionRows || content.questionRows).flatMap((row,index) => {
        const direction = index % 2 === 0 ? 1 : -1;
        return row.map(id => objectsById.get(id)).sort((a,b) => direction * (centerX(a) - centerX(b)));
      });
    }
    function clearHighlights() {
      clearTimeout(wrongTimer);
      for (const node of nodes.values()) node.classList.remove('correct','incorrect','demo-target','identified');
    }
    function clearTip() {
      clearTimeout(tipTimer);
      tipVisible = false;
      tipObject = null;
      tipArt.setAttribute('hidden','');
      tipShape.removeAttribute('points');
      for (const sprite of sprites.values()) sprite.classList.remove('tip-active');
    }
    function showTip() {
      if (!playable() || selecting() || advancing || !current || tipVisible) return;
      if (demoActive || popHold || isBlocked() || objectList.open || document.hidden) {
        tipTimer = setTimeout(showTip, 500);
        return;
      }
      paintTip(current);
      say(questionWithTip(), false);
      speak(current.tip);
    }
    function paintTip(object) {
      tipVisible = true;
      tipObject = object;
      if (object.asset) sprites.get(object.id).classList.add('tip-active');
      else {
        tipShape.setAttribute('points', geometryFor(object).outline);
        tipArt.removeAttribute('hidden');
      }
    }
    function highlightList(highlighted) {
      for (const [id, item] of listItems) {
        if (id === highlighted?.id) item.setAttribute('aria-current','true');
        else item.removeAttribute('aria-current');
      }
    }
    function updateCounter() {
      counter.textContent = found + ' / ' + objects.length + ' found';
      highlightList(selecting() ? identified : current);
    }
    function nextQuestion(aloud = true) {
      clearTimeout(advanceTimer);
      clearTip();
      advancing = false;
      clearHighlights();
      if (!queue.length) {
        queue = orderedQuestions();
        for (const object of queue) objectListItems.append(listItems.get(object.id));
        found = 0;
      }
      current = queue.shift();
      primePopDetail(current.id);
      updateCounter();
      lastWrong = 0;
      say(question(), aloud);
      tipTimer = setTimeout(showTip, 3000);
    }
    function updateModeControls() {
      const available = playable();
      room.dataset.mode = mode;
      room.dataset.pop = String(popEnabled);
      popToggle.disabled = !available;
      popToggle.setAttribute('aria-pressed', String(popEnabled));
      popToggle.querySelector('[data-pop-state]').textContent = popEnabled ? 'ON' : 'OFF';
      tab.disabled = selectTab.disabled = !available;
      tab.setAttribute('aria-selected', String(available && !selecting()));
      selectTab.setAttribute('aria-selected', String(available && selecting()));
      tab.tabIndex = available && !selecting() ? 0 : -1;
      selectTab.tabIndex = available && selecting() ? 0 : -1;
      stage.setAttribute('aria-labelledby', selecting() ? selectTab.id : tab.id);
      repeat.textContent = selecting() ? 'Repeat name' : 'Repeat question';
      listHeading.textContent = selecting() ? 'Objects in ' + content.name : 'Objects to find';
      counter.hidden = !available || selecting();
    }
    function showSelection(aloud = false) {
      clearHighlights();
      if (identified) nodes.get(identified.id).classList.add('identified');
      updateCounter();
      say(selectionMessage(), aloud);
    }
    function switchMode(nextMode) {
      if (!playable() || isBlocked() || nextMode === mode) return;
      clearPopHold();
      stopDemo();
      stopSpeaking();
      if (!selecting() && advancing) nextQuestion(false);
      clearTimeout(advanceTimer);
      clearTip();
      clearHighlights();
      objectList.open = false;
      mode = nextMode;
      updateModeControls();
      if (selecting()) showSelection(true);
      else if (current) {
        updateCounter();
        say(question(), true);
        tipTimer = setTimeout(showTip, 3000);
      } else nextQuestion();
      room.dispatchEvent(new Event('sana-book-page-change',{bubbles:true}));
    }
    function stopDemo() {
      if (!demoActive) return false;
      demoActive = false;
      demoMotion?.stop();
      demoMotion = null;
      clearPopHold();
      clearHighlights();
      clearTip();
      demoState(false);
      stopSpeaking();
      if (playable()) {
        updateModeControls();
        if (selecting()) showSelection();
        else if (!advancing) {
          updateCounter();
          say(question(), false);
          tipTimer = setTimeout(showTip, 3000);
        }
      }
      return true;
    }
    function newRound() {
      if (!active) return;
      clearPopHold();
      stopDemo();
      stopSpeaking();
      objectList.open = false;
      clearTimeout(advanceTimer);
      clearTip();
      clearHighlights();
      if (playable() && selecting()) {
        identified = null;
        showSelection(true);
        return;
      }
      advancing = false;
      queue = [];
      current = null;
      found = 0;
      if (playable()) nextQuestion();
      else say('', false);
    }
    function start(selectedAge) {
      const nextAge = Number(selectedAge);
      if (active && age === nextAge && !room.hidden) {
        newRound();
        return;
      }
      clearPopHold();
      stopDemo();
      clearTimeout(advanceTimer);
      clearTip();
      clearHighlights();
      active = true;
      age = nextAge;
      mode = 'find';
      identified = null;
      current = null;
      advancing = false;
      loadContent(ageScenes[age] || null);
      room.hidden = false;
      const available = playable();
      map.toggleAttribute('hidden', !available);
      repeat.hidden = !available;
      objectList.hidden = !available;
      updateModeControls();
      stage.classList.toggle('has-town', available);
      toolbar.classList.toggle('has-town', available);
      if (available) updateScene();
      newRound();
    }
    function leave() {
      clearPopHold();
      stopDemo();
      clearTimeout(advanceTimer);
      clearTip();
      clearHighlights();
      active = false;
      advancing = false;
      objectList.open = false;
      room.hidden = true;
    }
    function pause() {
      clearPopHold();
      objectList.open = false;
      stopDemo();
      if (playable() && !selecting() && advancing) nextQuestion(false);
    }
    function select(id) {
      if (!playable() || isBlocked() || stopDemo()) return;
      if (selecting()) {
        objectList.open = false;
        const object = objectsById.get(id);
        if (!object) return;
        stopSpeaking();
        identified = object;
        showSelection(true);
        return;
      }
      if (advancing || !current) return;
      if (objectList.open) { objectList.open = false; return; }
      if (id === current.id) {
        advancing = true;
        clearTip();
        clearHighlights();
        nodes.get(id).classList.add('correct');
        found++;
        updateCounter();
        feedback('success');
        stopSpeaking();
        const duration = say('Well done! You found ' + current.name + '!', true);
        advanceTimer = setTimeout(() => {
          if (playable()) nextQuestion(!isBlocked());
        }, Math.max(1700, Number(duration) || 0));
      } else {
        if (id) {
          clearHighlights();
          nodes.get(id)?.classList.add('incorrect');
          wrongTimer = setTimeout(clearHighlights, 600);
        }
        const now = performance.now();
        const aloud = now - lastWrong > 1200 || !lastWrong;
        if (aloud) {
          lastWrong = now;
          feedback('retry');
        }
        say('Try again. ' + questionWithTip(), aloud);
      }
    }
    async function playDemo() {
      clearPopHold();
      if (stopDemo() || !playable() || advancing || isBlocked()) return;
      objectList.open = false;
      clearTip();
      clearHighlights();
      stopSpeaking();
      const demoObjects = orderedQuestions();
      const exploring = selecting();
      const motion = window.SaNaDemoMotion.start('find-asked');
      demoMotion = motion;
      demoActive = true;
      demoState(true);
      counter.hidden = false;
      const progress = count => {
        counter.textContent = 'Demo ' + count + ' / ' + demoObjects.length + (exploring ? ' named' : ' found');
      };
      let position = window.SaNaDemoMotion.center(stage);
      motion.point(position);
      progress(0);
      const wait = async ms => await motion.pause(ms) && !isBlocked() && !document.hidden;
      const narrate = async (words, minimum = 1000) => {
        stopSpeaking();
        const duration = say(words, true);
        return wait(Math.max(minimum, Number(duration) || 0));
      };
      try {
        if (exploring && !await narrate(selectInstruction)) return;
        for (const [index, object] of demoObjects.entries()) {
          clearHighlights();
          highlightList(object);
          if (!exploring) {
            if (!await narrate(questionFor(object), index === 0 ? 3000 : 1000)) return;
            if (index === 0) {
              paintTip(object);
              say(questionFor(object) + ' Tip: ' + object.tip, false);
              const duration = speak(object.tip);
              if (!await wait(Math.max(1100, Number(duration) || 0))) return;
              clearTip();
            }
          }
          const node = nodes.get(object.id);
          if (!await motion.animate(450, fraction => {
            const destination = window.SaNaDemoMotion.center(node);
            motion.point({x:position.x+(destination.x-position.x)*fraction,
              y:position.y+(destination.y-position.y)*fraction});
          })) return;
          if (isBlocked() || document.hidden) return;
          position = window.SaNaDemoMotion.center(node);
          node.classList.add('demo-target');
          motion.press(position);
          if (exploring) {
            stopSpeaking();
            const duration = say(identification(object), true);
            progress(index+1);
            const popped = popEnabled && showPopPreview(object.id);
            if (!await wait(popped ? 1000 : 350)) return;
            clearPopHold();
            if (!await wait(Math.max(300, (Number(duration) || 0)-(popped ? 1000 : 350)))) return;
          } else {
            if (popEnabled && showPopPreview(object.id)) {
              if (!await wait(1000)) return;
              clearPopHold();
            }
            node.classList.add('correct');
            progress(index+1);
            feedback('success');
            if (!await narrate('Well done! You found ' + object.name + '!', 1200)) return;
          }
        }
        clearHighlights();
        await narrate('Well done! Your turn!', 2000);
      } finally {
        if (demoMotion === motion) stopDemo();
      }
    }
    function tappedObject(event) {
      const direct = event.target.closest('[data-find-object]');
      if (direct) return direct.dataset.findObject;
      // A little extra touch tolerance helps on compact screens.
      if (event.pointerType !== 'touch') return undefined;
      let nearest, distance = 10;
      for (const [id, node] of nodes) {
        const rect = node.getBoundingClientRect();
        const dx = Math.max(rect.left - event.clientX, event.clientX - rect.right, 0);
        const dy = Math.max(rect.top - event.clientY, event.clientY - rect.bottom, 0);
        const gap = Math.hypot(dx, dy);
        if (gap < distance) {
          nearest = id;
          distance = gap;
        }
      }
      return nearest;
    }
    function clearPopHold() {
      clearTimeout(popHold?.timer);
      popHold = null;
      popPreview.setAttribute('hidden','');
      popPreview.removeAttribute('data-object');
      popPreview.removeAttribute('data-quality');
    }
    function primePopDetail(id) {
      if (popDetails.has(id)) {
        const detail = popDetails.get(id);
        popDetails.delete(id);
        popDetails.set(id, detail);
        return detail;
      }
      const detail = {age, id, image:new Image(), src:'./game-book-art/v585/pop/'+age+'/'+id+'.webp?v586'};
      detail.image.decoding = 'async';
      detail.image.addEventListener('load', () => {
        if (detail.age === age && popPreview.dataset.object === id) showPopDetail(detail);
      });
      detail.image.src = detail.src;
      popDetails.set(id, detail);
      if (popDetails.size > 6) popDetails.delete(popDetails.keys().next().value);
      return detail;
    }
    function setPopFrame(x,y,width,height) {
      popPreview.setAttribute('viewBox', `${x} ${y} ${width} ${height}`);
      for (const rect of [popClip,popFrame]) {
        for (const [key,value] of Object.entries({x,y,width,height})) rect.setAttribute(key,value);
      }
    }
    function showPopDetail(detail) {
      const {naturalWidth:width,naturalHeight:height} = detail.image;
      if (!width || !height || detail.age !== age || popPreview.dataset.object !== detail.id) return false;
      setPopFrame(0,0,width,height);
      popArt.setAttribute('href',detail.src);
      popArt.setAttribute('width',width);
      popArt.setAttribute('height',height);
      popSprite.setAttribute('hidden','');
      popPreview.dataset.quality = 'high';
      return true;
    }
    function showPopPreview(id) {
      const bounds = outlines.get(id)?.getBBox();
      if (!scene || !bounds?.width || !bounds.height) return false;
      const {x,y,width,height} = bounds;
      popPreview.dataset.object = id;
      const detail = primePopDetail(id);
      if (detail.image.complete && showPopDetail(detail)) {
        popPreview.removeAttribute('hidden');
        return true;
      }
      // Display the exact scene crop immediately while the dedicated detail loads.
      setPopFrame(x,y,width,height);
      popArt.setAttribute('href', scene.artwork);
      popArt.setAttribute('width', scene.width);
      popArt.setAttribute('height', scene.height);
      const sprite = sprites.get(id);
      popSprite.toggleAttribute('hidden', !sprite);
      if (sprite) {
        for (const key of ['href','x','y','width','height']) popSprite.setAttribute(key,sprite.getAttribute(key));
      }
      popPreview.dataset.quality = 'base';
      popPreview.removeAttribute('hidden');
      return true;
    }
    function canPop() {
      return popEnabled && !popHold && playable() && !isBlocked() && !advancing && !demoActive && !objectList.open && !document.hidden;
    }
    function startPop(id, pointerId) {
      if (!canPop() || !id || !nodes.has(id) || !showPopPreview(id)) return false;
      const hold = {id, pointerId, startedAt:performance.now(), released:false, selected:false, timer:null};
      popHold = hold;
      if (selecting()) {
        select(id);
        hold.selected = true;
      }
      return true;
    }
    function beginPopHold(event) {
      suppressPopClick = false;
      if (popHold) { suppressPopClick = true; return; }
      if (event.isPrimary === false || event.button > 0) return;
      startPop(tappedObject(event), event.pointerId);
    }
    function beginTouchPop(event) {
      // Safari and touch-only browsers can deliver touch events without a usable pointer event.
      // A pointer-triggered pop takes priority when both event families are delivered.
      if (popHold || event.touches.length !== 1 || !canPop()) return;
      const touch = event.changedTouches[0];
      if (!touch) return;
      suppressPopClick = false;
      const id = tappedObject({target:touch.target || event.target,pointerType:'touch',clientX:touch.clientX,clientY:touch.clientY});
      startPop(id, 'touch:' + touch.identifier);
    }
    function endTouchPop(event) {
      if (!popHold) return;
      for (const touch of Array.from(event.changedTouches)) {
        if (popHold.pointerId !== 'touch:' + touch.identifier) continue;
        if (event.type === 'touchend') releasePopHold();
        else clearPopHold();
        break;
      }
    }
    function releasePopHold() {
      const hold = popHold;
      if (!hold || hold.released) return;
      hold.released = true;
      suppressPopClick = true;
      if (!hold.selected) select(hold.id);
      const remaining = Math.max(0, 1000 - (performance.now() - hold.startedAt));
      if (remaining) hold.timer = setTimeout(() => {
        if (popHold === hold) clearPopHold();
      }, remaining);
      else clearPopHold();
    }
    function movePopHold(event) {
      if (!popHold || popHold.released || popHold.pointerId !== event.pointerId) return;
      if (event.pointerType === 'mouse' && !event.buttons) releasePopHold();
    }
    function endPopHold(event) {
      if (!popHold || popHold.pointerId !== event.pointerId) return;
      if (event.type === 'pointerup') releasePopHold();
      else clearPopHold();
    }
    popToggle.addEventListener('click', () => {
      if (!playable() || isBlocked()) return;
      stopDemo();
      clearPopHold();
      popEnabled = !popEnabled;
      try { localStorage.setItem('sanaFindAskedPopV1',popEnabled ? 'on' : 'off'); } catch {}
      updateModeControls();
    });
    map.addEventListener('pointerdown', beginPopHold);
    map.addEventListener('touchstart', beginTouchPop, {passive:true});
    window.addEventListener('pointermove', movePopHold);
    window.addEventListener('pointerup', endPopHold, true);
    window.addEventListener('pointercancel', endPopHold, true);
    window.addEventListener('touchend', endTouchPop, {capture:true,passive:true});
    window.addEventListener('touchcancel', endTouchPop, {capture:true,passive:true});
    window.addEventListener('blur', clearPopHold);
    map.addEventListener('click', event => {
      if (suppressPopClick || popHold) { suppressPopClick = false; return; }
      const id = tappedObject(event);
      if (startPop(id,null)) {
        releasePopHold();
        suppressPopClick = false;
      } else select(id);
    });
    map.addEventListener('keydown', event => {
      const target = event.target.closest('[data-find-object]');
      if (!target || !['Enter',' '].includes(event.key)) return;
      event.preventDefault();
      select(target.dataset.findObject);
    });
    objectList.addEventListener('toggle', () => {
      if (objectList.open) stopDemo();
    });
    repeat.addEventListener('click', () => {
      if (!playable() || isBlocked() || advancing) return;
      stopDemo();
      stopSpeaking();
      say(selecting() ? selectionMessage() : questionWithTip(), true);
    });
    tab.addEventListener('click', () => {
      if (selecting()) { switchMode('find'); return; }
      if (!playable() || isBlocked() || advancing) return;
      stopDemo();
      say(questionWithTip(), false);
    });
    selectTab.addEventListener('click', () => switchMode('select'));
    tab.parentElement.addEventListener('keydown', event => {
      if (!playable() || isBlocked() || !['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 'find' : event.key === 'End' ? 'select' : selecting() ? 'find' : 'select';
      switchMode(next);
      (selecting() ? selectTab : tab).focus();
    });
    if ('ResizeObserver' in window) new ResizeObserver(updateScene).observe(stage);
    else window.addEventListener('resize', updateScene);
    function bookPages(){
      const pages=playable()?[['find',tab.textContent],['select',selectTab.textContent]].map(([key,label])=>({
        key,label,open(){switchMode(key);}
      })):[];
      return {pages,current:mode};
    }
    return {start, leave, newRound, pause, playDemo, stopDemo, bookPages};
  }
  window.SaNaFindAsked = {mount};
})();
