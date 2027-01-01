(() => {
  "use strict";
  window.SaNaPickDrop = { mount({ room, hint, speak, stopSpeaking, feedback, demoState, isBlocked, defaultHint }) {
    const canvas = room.querySelector("#pickdrop-field");
    const ctx = canvas.getContext("2d");

    // UI Elements
    const speedSlider = room.querySelector("#pickdrop-speedSlider");
    const speedVal = room.querySelector("#pickdrop-speedVal");
    const bounceSlider = room.querySelector("#pickdrop-bounceSlider");
    const bounceVal = room.querySelector("#pickdrop-bounceVal");
    const sizeSlider = room.querySelector("#pickdrop-sizeSlider");
    const sizeVal = room.querySelector("#pickdrop-sizeVal");
    const shapeSelect = room.querySelector("#pickdrop-piece-shape");
    const jumpCountControl = room.querySelector("#pickdrop-jump-count-control");
    const jumpCountSelect = room.querySelector("#pickdrop-jump-count");
    const modeButtons = room.querySelectorAll(".mode-btn");
    const numberFillingControl=room.querySelector("#pickdrop-number-filling");
    const numberFillingButtons=numberFillingControl.querySelectorAll("[data-fill-order]");
    const modeTabs = room.querySelectorAll("[data-pickdrop-tab]");
    const rangePanels = {
      letters: room.querySelector("#pickdrop-letter-ranges"),
      numbers: room.querySelector("#pickdrop-number-ranges")
    };

    const promptBanner = room.querySelector("#pickdrop-promptBanner");
    const promptIcon = room.querySelector("#pickdrop-promptIcon");
    const promptTitle = room.querySelector("#pickdrop-promptTitle");
    const wordSlotsEl = room.querySelector("#pickdrop-wordSlots");
    const promptSub = room.querySelector("#pickdrop-promptSub");
    const sequenceButton = room.querySelector("#pickdrop-sequence-button");
    const sequencePanel = room.querySelector("#pickdrop-sequence-panel");
    const sequenceTitle = room.querySelector("#pickdrop-sequence-title");
    const sequenceList = room.querySelector("#pickdrop-sequence-list");

    // Game State
    let numberFillOrder="vertical";
    let speedMult = 1.0;
    let bounceMult = 1.0;
    let sizeMult = 1.0; // 1.00x = Doubled Base Size (76px diameter), scales linearly up to 1.50x (114px diameter)
    let activeMode = "letters";
    let pieceShape = "round";
    const jumpHint = "Tap to jump and scatter. Hold and drag in any direction, then release.";
    const currentHint = () => activeMode === "jump" ? jumpHint : pieceShape === "square" ? "Lift the matching box above the rim and drop it in." : defaultHint;
    let jumpCount = 10, jumpAge = null;
    let jumpMarker = null, jumpHold = null, jumpFloorSlots = [];
    let activeRange = "A-I";
    const selectedRanges = {letters:"A-I", numbers:"1-10"};
    let active = false, frame = 0, demo = null;

    const ballColors = ["#ef4444", "#3b82f6", "#eab308", "#22c55e", "#a855f7", "#ec4899", "#06b6d4", "#f97316"];

    // A-Z Toddler Words
    const wordBank = {
      A: { word: "APPLE", icon: "\u{1F34E}" },
      B: { word: "BALL", icon: "\u{26BD}" },
      C: { word: "CAT", icon: "\u{1F431}" },
      D: { word: "DOG", icon: "\u{1F436}" },
      E: { word: "EGG", icon: "\u{1F95A}" },
      F: { word: "FISH", icon: "\u{1F41F}" },
      G: { word: "GRAPE", icon: "\u{1F347}" },
      H: { word: "HAT", icon: "\u{1F3A9}" },
      I: { word: "ICE", icon: "\u{1F366}" },
      J: { word: "JAM", icon: "\u{1F353}" },
      K: { word: "KITE", icon: "\u{1FA81}" },
      L: { word: "LION", icon: "\u{1F981}" },
      M: { word: "MOON", icon: "\u{1F319}" },
      N: { word: "NEST", icon: "\u{1FAB9}" },
      O: { word: "OWL", icon: "\u{1F989}" },
      P: { word: "PIG", icon: "\u{1F437}" },
      Q: { word: "QUEEN", icon: "\u{1F451}" },
      R: { word: "RAIN", icon: "\u{1F327}\u{FE0F}" },
      S: { word: "SUN", icon: "\u{2600}\u{FE0F}" },
      T: { word: "TREE", icon: "\u{1F333}" },
      U: { word: "UMBRELLA", icon: "\u{2602}\u{FE0F}" },
      V: { word: "VAN", icon: "\u{1F690}" },
      W: { word: "WHALE", icon: "\u{1F433}" },
      X: { word: "XYLOPHONE", icon: "\u{1F3B6}" },
      Y: { word: "YOYO", icon: "\u{1FA80}" },
      Z: { word: "ZEBRA", icon: "\u{1F993}" }
    };

    // Each original glossy picture occupies a verified cell in its 3×3 atlas.
    function renderWordIcon(element, key) {
      const index = key.charCodeAt(0) - 65;
      const sheet = ["a-i", "j-r", "s-z"][Math.floor(index / 9)];
      const tile = index % 9;
      element.classList.add("pickdrop-word-art");
      element.textContent = "";
      element.style.backgroundImage = 'url("pickdrop-art/words-' + sheet + '.webp")';
      element.style.backgroundSize = "300% 300%";
      element.style.backgroundPosition = (tile % 3) * 50 + "% " + Math.floor(tile / 3) * 50 + "%";
      // Keep the adjacent xylophone edge outside the whale thumbnail.
      element.style.clipPath = key === "W" ? "inset(0 4% 0 0)" : "";
    }

    const numberWords = [
      "", "ONE", "TWO", "THREE", "FOUR", "FIVE", "SIX", "SEVEN", "EIGHT", "NINE", "TEN",
      "ELEVEN", "TWELVE", "THIRTEEN", "FOURTEEN", "FIFTEEN", "SIXTEEN", "SEVENTEEN", "EIGHTEEN", "NINETEEN", "TWENTY",
      "TWENTY-ONE", "TWENTY-TWO", "TWENTY-THREE", "TWENTY-FOUR", "TWENTY-FIVE", "TWENTY-SIX", "TWENTY-SEVEN", "TWENTY-EIGHT", "TWENTY-NINE", "THIRTY"
    ];

    const rangeLists = {
      "A-I": ["A", "B", "C", "D", "E", "F", "G", "H", "I"],
      "J-R": ["J", "K", "L", "M", "N", "O", "P", "Q", "R"],
      "S-Z": ["S", "T", "U", "V", "W", "X", "Y", "Z"],
      "1-10": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      "11-20": [11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      "21-30": [21, 22, 23, 24, 25, 26, 27, 28, 29, 30]
    };

    const fullLetters = Object.keys(wordBank);
    const fullNumbers = rangeLists["1-10"].concat(rangeLists["11-20"], rangeLists["21-30"]);
    rangeLists["A-Z"]=fullLetters;
    rangeLists["1-30"]=fullNumbers;
    let availableLetters = fullLetters, availableNumbers = fullNumbers;
    let maxWordLength = Math.max(...fullLetters.map(key => wordBank[key].word.length));

    function isFullRange(range) {
      return range==="A-Z"||range==="1-30";
    }

    function itemsForRange(range) {
      const values=rangeLists[range]||[];
      const available=typeof values[0]==="number"?availableNumbers:availableLetters;
      if (isFullRange(range)&&available.length<values.length) return [];
      return values.filter(value=>available.includes(value));
    }

    function rangeLabel(values) {
      if (values.length === 1) return String(values[0]);
      return values[0] + "–" + values[values.length - 1];
    }

    function configureAge(age) {
      const level = Math.max(1, Math.min(4, (Number(age) || 2) - 1));
      const fraction = level / 4;
      if (jumpAge !== level) {
        jumpAge = level;
        jumpCount = level * 10;
      }
      for (const option of jumpCountSelect.options) {
        option.disabled = Number(option.value) > level * 10;
        option.hidden = option.disabled;
      }
      jumpCountSelect.value = String(jumpCount);
      availableLetters = fullLetters.slice(0, Math.ceil(fullLetters.length * fraction));
      availableNumbers = fullNumbers.slice(0, Math.max(10, Math.ceil(fullNumbers.length * fraction)));
      maxWordLength = Math.max(...availableLetters.map(key => wordBank[key].word.length));
      for (const mode of ["letters", "numbers"]) {
        if (!itemsForRange(selectedRanges[mode]).length) selectedRanges[mode] = mode === "letters" ? "A-I" : "1-10";
      }
      activeRange = selectedRanges[activeMode] || "A-I";
      for (const button of modeButtons) {
        const values = itemsForRange(button.dataset.range);
        button.hidden = !values.length;
        if (!button.hidden) button.textContent = rangeLabel(values);
      }
      updateModeButtons();
    }

    function updateModeButtons() {
      for (const tab of modeTabs) {
        const selected = tab.dataset.pickdropTab === activeMode;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
      }
      for (const [mode, panel] of Object.entries(rangePanels)) panel.hidden = mode !== activeMode;
      const jumping = activeMode === "jump";
      sequenceButton.hidden = jumping;
      shapeSelect.hidden = jumping;
      jumpCountControl.hidden = !jumping;
      numberFillingControl.hidden=activeMode!=="numbers";
      for (const button of numberFillingButtons) {
        const selected=button.dataset.fillOrder===numberFillOrder;
        button.classList.toggle("active-green",selected);
        button.setAttribute("aria-pressed",String(selected));
      }
      canvas.setAttribute("aria-label", jumping
        ? "Jump Up. Tap or click to jump and scatter. Hold and drag in any direction to lead the balls. Release to scatter onto the floor."
        : "Glossy matching pieces. Lift the requested piece above the matching glass rim and lower it inside.");
      for (const button of modeButtons) {
        const selected = button.dataset.mode === activeMode && button.dataset.range === activeRange;
        button.classList.toggle("active-red", selected && activeMode === "letters");
        button.classList.toggle("active-green", selected && activeMode === "numbers");
        button.setAttribute("aria-pressed", String(selected));
      }
    }

    // Progression State
    let wordQueue = [];
    let currentWordIdx = 0;
    let currentCharIdx = 0;
    let lockedWordRows = [];
    let activeWordBalls = [];

    let numberQueue = [];
    let currentNumIdx = 0;
    let numberBalls = [];
    let collectionPage = null;
    let layoutCache = null;
    const collectionNav = room.querySelector("#pickdrop-collection-nav");
    const collectionLabel = room.querySelector("#pickdrop-collection-label");
    const collectionPrevious = room.querySelector("#pickdrop-collection-prev");
    const collectionNext = room.querySelector("#pickdrop-collection-next");
    const collectionLatest = room.querySelector("#pickdrop-collection-latest");

    // Physics & Interaction
    let groundBalls = [];
    let droppingBalls = [];
    let draggedBall = null;
    let activePointerId = null;
    let roundTimer = null;
    let transitioning = false;
    let prevDragPos = { x: 0, y: 0 };
    let pointerPos = { x: 0, y: 0 };
    let pointerVel = { vx: 0, vy: 0 };
    let lastPointerTime = 0;
    let idleTimer = 0;

    // Celebration Effects
    let particles = [];
    let splashPopup = null;

    // Web Audio Cheer Chime + Voice Readout
    function playCheerSound() { feedback("success"); }
    function playBoingSound() { feedback("bounce"); }
    function speakText(text) { if (active) speak(text); }

    function drawRoundRect(ctx, x, y, w, h, r) {
      const radius = Math.max(0, Math.min(r, w / 2, h / 2));
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.lineTo(x + w - radius, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
      ctx.lineTo(x + w, y + h - radius);
      ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
      ctx.lineTo(x + radius, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
      ctx.lineTo(x, y + radius);
      ctx.quadraticCurveTo(x, y, x + radius, y);
      ctx.closePath();
    }

    function resizeCanvas() {
      if (!active) return;
      const rect = canvas.getBoundingClientRect();
      const width = Math.round(rect.width), height = Math.round(rect.height);
      if (!width || !height || (canvas.width === width && canvas.height === height)) return;
      stopDemo();
      // A ball already accepted through a rim counts once, even during a view change.
      const pending = droppingBalls.splice(0);
      pending.forEach(ball => ball.onComplete());
      releaseDrag(true);
      canvas.width = width;
      canvas.height = height;
      clampGroundBallsToBounds();
      particles = [];
      splashPopup = null;
    }
    window.addEventListener("resize", resizeCanvas);
    new ResizeObserver(resizeCanvas).observe(canvas);

    function getBallRadius() {
      return Math.round(38 * sizeMult);
    }

    function containerRimMetrics(radius) {
      return {
        depth:Math.max(8,radius*1.25),
        thickness:Math.max(2,radius*.20),
        lipHeight:Math.max(2,radius*.30)
      };
    }

    function storagePadding(radius) {
      const {depth,lipHeight}=containerRimMetrics(radius);
      return {top:Math.ceil(depth/2+lipHeight)+4,bottom:Math.ceil(Math.max(5,radius*.38)+3)};
    }

    let matchingPromptMeasure=null;

    function matchingPromptHeight() {
      const rect=promptBanner.getBoundingClientRect();
      const key=[rect.width,window.innerWidth,window.innerHeight,availableLetters.length,availableNumbers.length].join("|");
      if (matchingPromptMeasure?.key===key) return matchingPromptMeasure.height;

      // Measure every age-appropriate prompt with its real typography and
      // letter slots. This reserves a common virtual stage without adding
      // empty space to the shorter number instructions.
      const probe=promptBanner.cloneNode(true);
      probe.removeAttribute("role");
      probe.removeAttribute("aria-live");
      probe.setAttribute("aria-hidden","true");
      probe.classList.remove("jump-theme");
      Object.assign(probe.style,{position:"absolute",left:"-10000px",top:"0",width:rect.width+"px",
        boxSizing:"border-box",height:"auto",minHeight:"0",visibility:"hidden",pointerEvents:"none"});
      const icon=probe.querySelector("#pickdrop-promptIcon");
      const title=probe.querySelector("#pickdrop-promptTitle");
      const slots=probe.querySelector("#pickdrop-wordSlots");
      const instructions=probe.querySelector("#pickdrop-promptSub");
      icon.removeAttribute("style");
      room.append(probe);
      let height=0;
      const measure=()=>{height=Math.max(height,probe.getBoundingClientRect().height);};

      icon.classList.add("pickdrop-word-art");
      icon.textContent="";
      probe.classList.remove("number-theme");
      instructions.classList.remove("number-theme");
      instructions.textContent='Drop "W" into TOP of red basket!';
      for (const key of availableLetters) {
        const word=wordBank[key].word;
        title.replaceChildren();
        const lead=document.createElement("span");
        lead.className="word-letter";
        lead.textContent=key;
        title.append(lead," for ");
        for (const char of word) {
          const letter=document.createElement("span");
          letter.className="word-letter";
          letter.textContent=char;
          title.append(letter);
        }
        slots.replaceChildren(...Array.from(word,(char,index)=>{
          const slot=document.createElement("div");
          slot.className=index===0?"slot-box current":"slot-box";
          slot.textContent=char;
          return slot;
        }));
        measure();
      }

      icon.classList.remove("pickdrop-word-art");
      icon.textContent="🔢";
      probe.classList.add("number-theme");
      instructions.classList.add("number-theme");
      slots.replaceChildren();
      for (const number of availableNumbers) {
        title.textContent=number+" for "+numberWords[number];
        instructions.textContent='Drop "'+number+'" into TOP of green basket!';
        measure();
      }
      probe.remove();
      matchingPromptMeasure={key,height:Math.ceil(height)};
      return matchingPromptMeasure.height;
    }

    function getLayout() {
      const w=canvas.width,actualH=canvas.height;
      const jumping=activeMode==="jump";
      const letters=activeMode==="letters";
      const rangeItems=itemsForRange(activeRange);
      // Both matching activities share the age's longest-word basket.
      const basketCols=maxWordLength;
      const historyCount=letters?lockedWordRows.length:numberBalls.length;
      const sequenceLength=jumping?0:rangeItems.length;
      const sequenceComplete=sequenceLength>0&&historyCount>=sequenceLength;
      const fullAge=availableNumbers.length===fullNumbers.length;
      // Reserve the same floor capacity in either matching activity,
      // including the full alphabet and number sequence at age five.
      const matchingSpawnCount=Math.max(basketCols+3,fullAge?availableNumbers.length:Math.min(10,availableNumbers.length));
      const spawnCount=jumping?jumpCount:matchingSpawnCount;
      const margin=14;
      const key=[w,actualH,window.innerWidth,window.innerHeight,activeMode,activeRange,basketCols,spawnCount,sequenceLength,sizeMult,historyCount,collectionPage].join("|");
      if (layoutCache?.key === key) return layoutCache.layout;

      // The visible canvas follows the current instruction height. The common
      // jar geometry instead uses the space available with the tallest prompt.
      const toolsHeight=room.querySelector(".pickdrop-tools").getBoundingClientRect().height;
      const referenceHeight=jumping?actualH:Math.max(1,Math.min(actualH,
        Math.floor(room.getBoundingClientRect().height-toolsHeight-matchingPromptHeight())));

      function floorTopAt(h) {
        const smallPortrait=window.innerWidth<=360&&window.innerWidth<window.innerHeight;
        const imageScale=Math.max(w/1672,h*(smallPortrait?1.55:1)/941);
        const shortLandscape=window.innerHeight<=530&&window.innerWidth>window.innerHeight;
        const imageOffset=(941*imageScale-h)*(shortLandscape ? .85 : 1);
        return Math.max(0,658*imageScale-imageOffset);
      }

      function geometry(ballR,h) {
        const stacked=w<h*.92||(w<360&&window.innerHeight>window.innerWidth);
        const floorTop=floorTopAt(h);
        const pitch=ballR*2+Math.max(jumping?2:3,Math.round(ballR*.16));
        const floorMinY = Math.max(ballR + 10, floorTop - ballR * .75);
        const ground = {minX:ballR+margin,maxX:w-ballR-54,minY:floorMinY,maxY:h-ballR-margin};
        const floorRows = Math.max(0,Math.floor((ground.maxY-ground.minY)/pitch)+1);
        const fullColumns = Math.max(0,Math.floor((ground.maxX-ground.minX)/pitch)+1);
        const base = {w,h,ground,ballR,pitch,stacked,floorTop,basket:{visible:false},baskets:[],numberBaskets:[],
          activeContainer:null,groupCount:0,pages:1,pageIndex:0};
        if (jumping) return {...base,columns:fullColumns,rows:floorRows,containerBottomY:h-margin,
          fits:fullColumns*floorRows>=spawnCount};

        // Preserve a spacious floor and a clear path above the tallest glass rim.
        const requiredRows = Math.ceil(spawnCount/Math.max(1,fullColumns));
        const topClearance=ballR+Math.max(20,Math.ceil(ballR*.65)+8);
        if (stacked) ground.minY = ground.maxY - (requiredRows-1)*pitch;
        const containerBottomY = stacked ? ground.minY-ballR-12 : h-margin;
        const regionHeight = containerBottomY-topClearance;
        const minGroundColumns = Math.ceil(spawnCount/Math.max(1,floorRows));
        const regionLeft=stacked?margin:Math.max(w*.23,
          ground.minX+(minGroundColumns-1)*pitch+ballR+20);
        const regionRight=w-(stacked?margin:54);
        const regionWidth = regionRight-regionLeft;
        // The glass uses the exact radius of the loose classroom pieces.
        // Add full-size containers and collection pages instead of reducing
        // the size of pieces that have been placed inside.
        const inset=storagePadding(ballR);
        // Use one common glass grid for Letters and Numbers. Only the
        // occupied slots and the order in which they fill differ.
        const containerCols=basketCols;
        const rowLimit=fullAge?13:5;
        const containerRows=Math.max(1,Math.min(rowLimit,
          Math.floor((regionHeight-inset.top-inset.bottom)/(2*ballR))));
        const capacity=letters?containerRows:containerRows*containerCols;
        const groupCount=Math.max(1,Math.ceil((historyCount+(sequenceComplete?0:1))/capacity));
        const gap=10;
        const tierGap=Math.max(18,ballR+12);
        const boxW=containerCols*2*ballR+16;
        const boxH=containerRows*2*ballR+inset.top+inset.bottom;
        const maxCols=Math.max(0,Math.floor((regionWidth+gap)/(boxW+gap)));
        const maxTiers=Math.max(0,Math.floor((regionHeight+tierGap)/(boxH+tierGap)));
        const maxGroups=maxCols*maxTiers;
        const pageCapacity=Math.max(1,maxGroups);
        const pages=Math.ceil(groupCount/pageCapacity);
        const pageIndex=Math.min(pages-1,collectionPage??pages-1);
        const startGroup=pageIndex*pageCapacity;
        const visibleGroups=Math.min(groupCount-startGroup,pageCapacity);
        const gridCols=Math.max(1,Math.min(maxCols,visibleGroups));
        const gridRows=Math.ceil(visibleGroups/gridCols);
        const totalWidth=gridCols*(boxW+gap)-gap;
        const totalHeight=gridRows*(boxH+tierGap)-tierGap;
        const startX=stacked?(w-totalWidth)/2:regionRight-totalWidth;
        const startY=containerBottomY-totalHeight;
        const boxes=Array.from({length:visibleGroups},(_,i)=>{
          const group=startGroup+i;
          const row=Math.floor(i/gridCols),col=i%gridCols;
          const rowCount=Math.min(gridCols,visibleGroups-row*gridCols);
          const rowWidth=rowCount*(boxW+gap)-gap;
          const rowX=stacked?(w-rowWidth)/2:regionRight-rowWidth;
          return {x:rowX+col*(boxW+gap),y:startY+row*(boxH+tierGap),w:boxW,h:boxH,
            cols:containerCols,rows:containerRows,capacity,ballR,topInset:inset.top,bottomInset:inset.bottom,
            visible:true,itemStart:group*capacity,active:group===groupCount-1&&!sequenceComplete};
        });
        const activeContainer = boxes.find(box=>box.active) || null;
        if (!stacked) ground.maxX = startX-ballR-14;
        const columns = Math.max(0,Math.floor((ground.maxX-ground.minX)/pitch)+1);
        const rows = Math.max(0,Math.floor((ground.maxY-ground.minY)/pitch)+1);
        return {...base,ground,columns,rows,containerBottomY,groupCount,pages,pageIndex,
          basket:letters && activeContainer ? activeContainer : base.basket,
          baskets:letters?boxes:[],numberBaskets:letters?[]:boxes,activeContainer,
          fits:maxGroups>0 && ground.minY>=floorMinY && columns*rows>=spawnCount &&
            (!stacked || containerBottomY>=floorTop-4)};
      }

      // Choose one responsive radius and the same glass grid in both
      // matching modes. Use the real stage height only if an exceptionally
      // small room cannot fit even the smallest shared geometry.
      function fitLayout(h) {
        const maxRadius=jumping?getBallRadius():Math.min(getBallRadius(),Math.max(9,Math.floor(h/7)));
        const minimumGroundRadius=jumping||fullAge?3:5;
        let candidate,firstFit=null;
        for (let r=maxRadius;r>=minimumGroundRadius;r--) {
          candidate=geometry(r,h);
          if (!candidate.fits) continue;
          if (!firstFit) firstFit=candidate;
          if (jumping||[...candidate.baskets,...candidate.numberBaskets][0].rows>=2) return candidate;
        }
        return firstFit||candidate;
      }
      let layout=fitLayout(referenceHeight);
      if (!layout.fits&&referenceHeight<actualH) layout=fitLayout(actualH);
      const extraHeight=actualH-layout.h;
      if (extraHeight>0) {
        // Align the common-sized jars and the compact ground set to the real
        // bottom of the room. The additional space stays available for play.
        layout.h=actualH;
        layout.ground.minY+=extraHeight;
        layout.ground.maxY+=extraHeight;
        layout.containerBottomY+=extraHeight;
        layout.floorTop=floorTopAt(actualH);
        for (const box of [...layout.baskets,...layout.numberBaskets]) box.y+=extraHeight;
      }
      layoutCache={key,layout};
      return layout;
    }

    // Compact, balanced rows keep neighboring shapes one small gap apart.
    // In matching modes the group sits at the far left and bottom of the floor,
    // leaving the maximum practical distance from the right-hand glass.
    function compactFloorSlots(count,layout,rows,anchorX,anchorY) {
      const {ground,pitch}=layout;
      const cols=Math.ceil(count/rows);
      const spareX=Math.max(0,ground.maxX-ground.minX-(cols-1)*pitch);
      const spareY=Math.max(0,ground.maxY-ground.minY-(rows-1)*pitch);
      const left=ground.minX+spareX*anchorX;
      const top=ground.minY+spareY*anchorY;
      const slots=[];
      for (let row=0;row<rows;row++) {
        const rowCount=Math.floor(count/rows)+(row<count%rows?1:0);
        const indent=(cols-rowCount)*pitch/2;
        for (let col=0;col<rowCount;col++) {
          slots.push({x:left+indent+col*pitch,y:top+row*pitch});
        }
      }
      return slots;
    }

    function arrangeGroundBalls(preserveMotion=false) {
      if (!groundBalls.length) return;
      const layout=getLayout();
      const {ballR,columns,rows:availableRows,stacked}=layout;
      if (activeMode==="jump") {
        jumpFloorSlots=makeJumpFloorSlots(false);
        groundBalls.forEach((ball,index)=>{
          const {x,y}=jumpFloorSlots[index];
          Object.assign(ball,{x,y,groundX:x,groundY:y,r:ballR,slot:index,vx:0,vy:0,isFlying:false,jump:null});
        });
        return;
      }
      const count=groundBalls.length;
      const minimumRows=Math.ceil(count/Math.max(1,columns));
      const rows=stacked?minimumRows:Math.max(minimumRows,Math.min(availableRows,Math.ceil(Math.sqrt(count))));
      const slots=compactFloorSlots(count,layout,rows,0,1);
      groundBalls.forEach((ball,index)=>{
        const {x,y}=slots[index];
        Object.assign(ball,{groundX:x,groundY:y,r:ballR});
        if (!preserveMotion||(ball!==draggedBall&&!ball.isFlying)) {
          Object.assign(ball,{x,y,vx:0,vy:0,isFlying:false,jump:null});
        }
      });
    }

    let collectionRoute='';
    function syncCollectionControls(layout) {
      const route=activeMode==='jump'?'jump':layout.pageIndex+'/'+layout.pages;
      if(route!==collectionRoute){
        collectionRoute=route;
        room.dispatchEvent(new Event('sana-book-page-change',{bubbles:true}));
      }
      const wasHidden=collectionNav.hidden;
      collectionNav.hidden=activeMode==="jump"||layout.pages<=1;
      if (collectionNav.hidden) return;
      const boxes=[...layout.baskets,...layout.numberBaskets];
      const first=boxes[0].itemStart/boxes[0].capacity+1;
      const last=first+boxes.length-1;
      const label=first===last?"Container "+first+" / "+layout.groupCount:
        "Containers "+first+"–"+last+" / "+layout.groupCount;
      if (collectionLabel.textContent!==label) collectionLabel.textContent=label;
      collectionPrevious.disabled=layout.pageIndex===0;
      collectionNext.disabled=layout.pageIndex===layout.pages-1;
      collectionLatest.disabled=collectionNext.disabled;
      if (wasHidden) {
        const strip=collectionNav.parentElement;
        const navRect=collectionNav.getBoundingClientRect(),stripRect=strip.getBoundingClientRect();
        if (navRect.left<stripRect.left||navRect.right>stripRect.right) {
          strip.scrollLeft+=navRect.left-stripRect.left;
        }
      }
    }

    function showCollectionPage(page) {
      if (droppingBalls.length || activePointerId!==null) return;
      stopDemo();
      collectionPage=page;
      arrangeGroundBalls();
      syncCollectionControls(getLayout());
    }
    collectionPrevious.addEventListener("click",()=>showCollectionPage(Math.max(0,getLayout().pageIndex-1)));
    collectionNext.addEventListener("click",()=>showCollectionPage(Math.min(getLayout().pages-1,getLayout().pageIndex+1)));
    collectionLatest.addEventListener("click",()=>showCollectionPage(null));

    function clampGroundBallsToBounds() {
      arrangeGroundBalls();
    }
    // Setup Round & Ground Balls
    function setupRound(announce = true) {
      closeSequence();
      clearTimeout(roundTimer);
      roundTimer = null;
      transitioning = false;
      stopDemo();
      releaseDrag(true);
      particles = [];
      splashPopup = null;
      lockedWordRows = [];
      activeWordBalls = [];
      numberBalls = [];
      collectionPage = null;
      groundBalls = [];
      droppingBalls = [];
      currentWordIdx = 0;
      currentCharIdx = 0;
      currentNumIdx = 0;
      idleTimer = 0;
      jumpMarker = null;
      jumpHold = null;
      jumpFloorSlots = [];

      if (activeMode === "letters") {
        wordQueue = itemsForRange(activeRange);
      } else if (activeMode === "numbers") {
        numberQueue = itemsForRange(activeRange);
      }

      spawnGroundSet();
      updatePromptBanner(announce);
      hint(currentHint());
    }

    function spawnGroundSet() {
      groundBalls = [];
      const itemsToSpawn = [];

      if (activeMode === "jump") {
        groundBalls = Array.from({length:jumpCount},(_,index)=>({value:"",kind:"jump",color:ballColors[index%ballColors.length]}));
        arrangeGroundBalls();
        return;
      }

      if (activeMode==="letters"&&activeRange==="A-Z") {
        wordQueue.forEach(value=>itemsToSpawn.push({value,kind:"letter"}));
      } else if (activeMode === "letters") {
        const wordObj = wordBank[wordQueue[currentWordIdx]];
        if (wordObj) {
          const needed = wordObj.word.split("");
          const pool = itemsForRange(activeRange);
          needed.forEach((ch) => itemsToSpawn.push({ value: ch, kind: "letter" }));
          for (let i = 0; i < 3; i++) {
            const extra = pool[Math.floor(Math.random() * pool.length)];
            itemsToSpawn.push({ value: extra, kind: "letter" });
          }
        }
      }

      if (activeMode === "numbers") {
        numberQueue.forEach((n) => itemsToSpawn.push({ value: String(n), kind: "number" }));
      }

      for (let i=itemsToSpawn.length-1;i>0;i--) {
        const j=Math.floor(Math.random()*(i+1));
        [itemsToSpawn[i],itemsToSpawn[j]]=[itemsToSpawn[j],itemsToSpawn[i]];
      }
      groundBalls = itemsToSpawn.map((item,idx)=>({
        value:item.value,kind:item.kind,color:ballColors[(idx+item.value.charCodeAt(0))%ballColors.length]
      }));
      arrangeGroundBalls();
    }
    function getCurrentTarget() {
      if (activeMode === "jump") return {kind:"jump"};
      if (activeMode === "letters") {
        const key = wordQueue[currentWordIdx];
        const wordObj = wordBank[key];
        return {
          kind: "letter",
          key,
          word: wordObj.word,
          icon: wordObj.icon,
          char: wordObj.word[currentCharIdx]
        };
      } else {
        return {
          kind: "number",
          num: String(numberQueue[currentNumIdx])
        };
      }
    }

    function closeSequence(restoreFocus = false) {
      if (sequencePanel.hidden) return;
      sequencePanel.hidden = true;
      sequenceButton.setAttribute("aria-expanded", "false");
      if (restoreFocus) sequenceButton.focus({preventScroll:true});
    }

    function renderSequence() {
      const letters = activeMode === "letters";
      sequenceButton.textContent = letters ? "Word list ▾" : "Number list ▾";
      if (sequencePanel.hidden) return;
      sequenceTitle.textContent = letters ? "Words in order" : "Numbers in order";
      sequenceList.replaceChildren();
      function appendRanges(ranges, isLetters) {
        const playingRange = activeRange;
        const current = isLetters ? wordQueue[currentWordIdx] : numberQueue[currentNumIdx];
        for (const range of ranges) {
          const values = itemsForRange(range);
          if (!values.length) continue;
          const group = document.createElement("section");
          group.className = "pickdrop-sequence-group";
          const playing = range === playingRange;
          const heading = document.createElement("h4");
          heading.textContent = (isLetters ? "Letters " : "Numbers ") + rangeLabel(values) + (playing ? " · Playing" : "");
          group.append(heading);
          const list = document.createElement("ol");
          for (const value of values) {
            const item = document.createElement("li");
            item.className = "pickdrop-sequence-card";
            if (playing && value === current) item.setAttribute("aria-current", "true");
            const thumb = document.createElement("span");
            thumb.className = "pickdrop-sequence-thumb" + (isLetters ? "" : " number");
            if (isLetters) renderWordIcon(thumb, value);
            else {
              thumb.textContent = String(value);
              thumb.style.setProperty("--number-colour", ballColors[(value - 1) % ballColors.length]);
            }
            thumb.setAttribute("aria-hidden", "true");
            const label = document.createElement("span");
            label.textContent = isLetters ? value + " · " + wordBank[value].word : value + " for " + numberWords[value];
            item.append(thumb, label);
            list.append(item);
          }
          group.append(list);
          sequenceList.append(group);
        }
      }
      if (letters) appendRanges(activeRange==="A-Z"?["A-Z"]:["A-I","J-R","S-Z"],true);
      else appendRanges(activeRange==="1-30"?["1-30"]:["1-10","11-20","21-30"],false);
    }

    sequenceButton.addEventListener("click", () => {
      if (!sequencePanel.hidden) { closeSequence(); return; }
      stopDemo();
      releaseDrag(true);
      sequencePanel.hidden = false;
      sequenceButton.setAttribute("aria-expanded", "true");
      renderSequence();
      sequencePanel.focus({preventScroll:true});
      sequencePanel.querySelector('[aria-current="true"]')?.scrollIntoView({block:"nearest"});
    });
    room.querySelector("#pickdrop-sequence-close").addEventListener("click", () => closeSequence(true));
    room.addEventListener("keydown", event => {
      if (event.key === "Escape" && !sequencePanel.hidden) {
        event.preventDefault();
        event.stopPropagation();
        closeSequence(true);
      }
    });

    function updatePromptBanner(announce = false) {
      const target = getCurrentTarget();
      promptBanner.classList.toggle("jump-theme", activeMode === "jump");
      if (activeMode === "jump") {
        closeSequence();
        promptBanner.classList.remove("number-theme");
        promptSub.classList.remove("number-theme");
        promptIcon.classList.remove("pickdrop-word-art");
        promptIcon.style.backgroundImage = "";
        promptIcon.style.clipPath = "";
        promptIcon.textContent = "⬆";
        promptTitle.textContent = "JUMP UP!";
        wordSlotsEl.replaceChildren();
        promptSub.textContent = "Tap to scatter! Hold and drag anywhere, then release.";
        if (announce) speakText("Jump up! Tap to scatter. Hold and drag anywhere, then release.");
        return;
      }
      renderSequence();

      if (target.kind === "letter") {
        promptBanner.classList.remove("number-theme");
        promptSub.classList.remove("number-theme");
        renderWordIcon(promptIcon, target.key);
        promptTitle.textContent = "";
        const lead=document.createElement("span");lead.className="word-letter";lead.style.color="#dc2626";lead.textContent=target.key;promptTitle.append(lead," for ");
        const wordPalette=["#dc2626","#d97706","#15803d","#2563eb","#a21caf"];
        for(const [i,ch] of [...target.word].entries()){const letter=document.createElement("span");letter.className="word-letter";letter.style.color=wordPalette[i%wordPalette.length];letter.textContent=ch;promptTitle.append(letter);}
        promptSub.textContent = `Drop "${target.char}" into TOP of red basket!`;

        wordSlotsEl.innerHTML = "";
        target.word.split("").forEach((ch, idx) => {
          const slot = document.createElement("div");
          slot.className = "slot-box";
          if (idx < currentCharIdx) {
            slot.classList.add("filled");
            slot.textContent = ch;
          } else if (idx === currentCharIdx) {
            slot.classList.add("current");
            slot.textContent = ch;
          } else {
            slot.textContent = ch;
          }
          wordSlotsEl.appendChild(slot);
        });

        if (announce) {
          speakText(`${target.key} for ${target.word}. Drop ${target.char} into the top of the red basket!`);
        }
      } else {
        promptBanner.classList.add("number-theme");
        promptSub.classList.add("number-theme");
        promptIcon.classList.remove("pickdrop-word-art");
        promptIcon.style.backgroundImage = "";
        promptIcon.style.clipPath = "";
        promptIcon.textContent = "\u{1F522}";
        promptTitle.textContent = "";
        const numeral = document.createElement("span");
        numeral.className = "word-letter";
        numeral.style.color = "#15803d";
        numeral.textContent = target.num;
        promptTitle.append(numeral, " for ", numberWords[Number(target.num)]);
        wordSlotsEl.innerHTML = "";
        promptSub.textContent = `Drop "${target.num}" into TOP of green basket!`;

        if (announce) {
          speakText(`${target.num} for ${numberWords[Number(target.num)]}. Drop ${target.num} into the top of the green basket!`);
        }
      }
    }

    // Celebration Splash & Confetti
    function triggerCelebration(x, y, labelText) {
      playCheerSound();
      splashPopup = {
        x,
        y: Math.max(130, y - 26),
        text: labelText,
        alpha: 1.0,
        scale: 0.65
      };

      for (let i = 0; i < 34; i++) {
        const angle = (Math.PI * 2 * i) / 34;
        const speed = 2.5 + Math.random() * 5;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2,
          color: ballColors[i % ballColors.length],
          size: 5 + Math.random() * 5,
          life: 1.0
        });
      }
    }

    function nextGroundSet(sequenceFinished=false) {
      transitioning = true;
      clearTimeout(roundTimer);
      roundTimer = setTimeout(() => {
        roundTimer = null;
        transitioning = false;
        if (sequenceFinished) {
          lockedWordRows=[];
          activeWordBalls=[];
          numberBalls=[];
          collectionPage=null;
        }
        spawnGroundSet();
        updatePromptBanner(true);
      }, 620);
    }
    function numberStorageSlot(box,index) {
      const vertical=numberFillOrder==="vertical";
      const col=vertical?Math.floor(index/box.rows):index%box.cols;
      const row=vertical?index%box.rows:Math.floor(index/box.cols);
      const diameter=box.ballR*2;
      return {
        x:box.x+8+(col+.5)*diameter,
        y:box.y+box.h-box.bottomInset-(row+.5)*diameter
      };
    }

    // Animate ball falling smoothly to bottom slot after entering top rim
    function acceptBallThroughTopRim(ball) {
      const target = getCurrentTarget();
      const { activeContainer } = getLayout();
      if (!activeContainer) return;
      const basket = activeContainer;
      idleTimer = 0;

      if (draggedBall === ball) draggedBall = null;
      groundBalls = groundBalls.filter((b) => b !== ball);
      // A full alphabet begins with one of each letter. Replace a letter
      // only when the current word needs another copy (APPLE, EGG, etc.).
      if (activeMode==="letters"&&activeRange==="A-Z"&&
          target.word.slice(currentCharIdx+1).includes(ball.value)&&
          !groundBalls.some(piece=>piece.value===ball.value)) {
        groundBalls.push({value:ball.value,kind:"letter",color:ball.color});
      }
      arrangeGroundBalls(true);

      if (target.kind === "letter") {
        const r = basket.ballR;
        const slotW = (basket.w - 16) / basket.cols;
        const layerH = r * 2;
        const colIdx = activeWordBalls.length;

        const targetX = basket.x + 8 + colIdx * slotW + slotW / 2;
        const targetY = basket.y + basket.h - basket.bottomInset - r - (lockedWordRows.length - basket.itemStart) * layerH;

        droppingBalls.push({
          x: ball.x,
          y: basket.y + 12,
          targetX,
          targetY,
          r,
          color: ball.color,
          label: ball.value,
          onComplete: () => {
            activeWordBalls.push({ char: ball.value, color: ball.color });
            triggerCelebration(
              basket.x + basket.w / 2,
              basket.y,
              `AWESOME! Letter "${ball.value}" placed!`
            );
            speakText(`Awesome! Letter ${ball.value}!`);

            currentCharIdx++;

            if (currentCharIdx >= target.word.length) {
              lockedWordRows.push([...activeWordBalls]);
              collectionPage = null;
              arrangeGroundBalls(true);
              activeWordBalls = [];
              currentCharIdx = 0;
              currentWordIdx = (currentWordIdx + 1) % wordQueue.length;

              nextGroundSet(currentWordIdx===0);
            } else {
              updatePromptBanner(false);
            }
          }
        });
      } else {
        const numberBasket=activeContainer;
        const r=numberBasket.ballR;
        const {x:targetX,y:targetY}=numberStorageSlot(numberBasket,numberBalls.length-numberBasket.itemStart);

        droppingBalls.push({
          x: ball.x,
          y: numberBasket.y + 12,
          targetX,
          targetY,
          r,
          color: ball.color,
          label: ball.value,
          onComplete: () => {
            numberBalls.push({ num: ball.value, color: ball.color });
            collectionPage = null;
            // A newly opened basket may take up additional floor space.
            if (getLayout().activeContainer?.itemStart !== numberBasket.itemStart) arrangeGroundBalls(true);
            triggerCelebration(
              numberBasket.x + numberBasket.w / 2,
              numberBasket.y,
              `GREAT JOB! Number "${ball.value}" in basket!`
            );
            speakText(`Great job! Number ${ball.value}!`);

            currentNumIdx++;
            const finishedNumbers = currentNumIdx >= numberQueue.length;
            if (finishedNumbers) currentNumIdx = 0;

            if (finishedNumbers) {
              nextGroundSet(true);
            } else {
              updatePromptBanner(true);
            }
          }
        });
      }
    }

    // Solid Shell Collision Prevention (Blocks left, right, and bottom glass walls)
    function resolveSolidContainerWalls(ball, prevX, prevY, isDragging) {
      const { baskets, numberBaskets, stacked } = getLayout();
      const target = getCurrentTarget();
      const boxes = [];

      baskets.forEach(basket => boxes.push({ ...basket, type:"basket" }));
      numberBaskets.forEach(basket=>boxes.push({...basket,type:"number"}));

      for (const box of boxes) {
        const pad = ball.r;
        const leftWall = box.x - pad;
        const rightWall = box.x + box.w + pad;
        const topRim = box.y;
        const bottomWall = box.y + box.h + pad;

        // 1. Top Rim Inlet Check
        const withinOpeningX = ball.x > box.x - 10 && ball.x < box.x + box.w + 10;
        const crossedTopFromAbove = prevY <= topRim + 8 && ball.y >= topRim - 12 && ball.y > prevY + .1 && withinOpeningX;

        if (box.active && crossedTopFromAbove) {
          const ready = !transitioning && droppingBalls.length === 0;
          const isValidLetter = ready && box.type === "basket" && target.kind === "letter" && ball.kind === "letter" && ball.value === target.char;
          const isValidNumber = ready && box.type === "number" && target.kind === "number" && ball.kind === "number" && ball.value === target.num;

          if (isValidLetter || isValidNumber) {
            acceptBallThroughTopRim(ball);
            return true;
          } else {
            ball.y = topRim - pad - 4;
            ball.vy = -8 * bounceMult;
            ball.vx = -6;
            ball.isFlying = true;
            if (isDragging) draggedBall = null;
            playBoingSound();
            if (ready) speakText(`Oops! Put ${target.kind === "letter" ? target.char : target.num} in the matching rim!`);
            return true;
          }
        }

        // A held piece can pass in front of filled glass containers or
        // the stacked layout. Only the active opening accepts a piece.
        if (isDragging && (stacked || !box.active)) continue;

        // 2. Solid Left, Right, and Bottom Glass Walls
        const overlapsY = ball.y > topRim + 4 && ball.y < bottomWall;
        const overlapsX = ball.x > leftWall && ball.x < rightWall;

        if (overlapsX && overlapsY) {
          const distLeft = Math.abs(prevX - leftWall);
          const distRight = Math.abs(prevX - rightWall);
          const distBottom = Math.abs(prevY - bottomWall);

          if (prevX <= box.x || (distLeft <= distRight && distLeft <= distBottom)) {
            ball.x = leftWall - 2;
            if (!isDragging) ball.vx = -Math.abs(ball.vx || 5) * 0.75 * bounceMult;
          } else if (prevX >= box.x + box.w || distRight <= distBottom) {
            ball.x = rightWall + 2;
            if (!isDragging) ball.vx = Math.abs(ball.vx || 5) * 0.75 * bounceMult;
          } else {
            ball.y = bottomWall + 2;
            if (!isDragging) ball.vy = Math.abs(ball.vy || 5) * 0.75 * bounceMult;
          }
          playBoingSound();
        }
      }
      return false;
    }

    // Pointer / Touch Drag & Toss Handlers
    function getCanvasCoords(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: (e.clientX - rect.left) * canvas.width / rect.width,
        y: (e.clientY - rect.top) * canvas.height / rect.height
      };
    }

    function releaseDrag(cancelled = false) {
      const id = activePointerId;
      activePointerId = null;
      if (jumpHold) {
        const held = jumpHold;
        jumpHold = null;
        if (cancelled) arrangeGroundBalls();
        else if (held.following) scatterJump(groundBalls,performance.now(),true);
      }
      if (draggedBall) {
        if (cancelled) {
          draggedBall.x=draggedBall.groundX;
          draggedBall.y=draggedBall.groundY;
          draggedBall.vx=draggedBall.vy=0;
          draggedBall.isFlying=false;
        } else {
          draggedBall.vx = Math.max(-22, Math.min(22, pointerVel.vx * speedMult));
          draggedBall.vy = Math.max(-24, Math.min(24, pointerVel.vy * speedMult));
          draggedBall.isFlying = true;
        }
        draggedBall = null;
      }
      if (id!==null&&canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
    }

    canvas.addEventListener("pointerdown", (e) => {
      if (!active || isBlocked() || activePointerId!==null || transitioning || droppingBalls.length || e.button!==0) return;
      if (!sequencePanel.hidden) { closeSequence(); return; }
      if (demo) { stopDemo(); return; }
      const pos = getCanvasCoords(e);
      if (activeMode === "jump") {
        e.preventDefault();
        activePointerId = e.pointerId;
        canvas.setPointerCapture(e.pointerId);
        const now = performance.now();
        launchJump(pos, now, true);
        jumpHold = {point:pos,origin:pos,lastTime:now,following:false,slots:null};
        return;
      }
      if (!getLayout().activeContainer) { showCollectionPage(null); return; }
      const ball = groundBalls.map(b=>({ball:b,distance:pieceShape === "square"
        ? Math.max(Math.abs(pos.x-b.x),Math.abs(pos.y-b.y))
        : Math.hypot(pos.x-b.x,pos.y-b.y)}))
        .filter(hit=>hit.distance<=Math.max(22,hit.ball.r+10)).sort((a,b)=>a.distance-b.distance)[0]?.ball;
      if (!ball) return;
      e.preventDefault();
      activePointerId=e.pointerId;
      canvas.setPointerCapture(e.pointerId);
      draggedBall=ball;
      ball.isFlying=false;
      ball.vx=ball.vy=0;
      pointerPos=pos;
      prevDragPos=pos;
      pointerVel={vx:0,vy:0};
      lastPointerTime=performance.now();
      idleTimer=0;
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!active || isBlocked()) { releaseDrag(true); return; }
      if (activeMode === "jump") {
        if (demo) return;
        if (jumpHold && e.pointerId === activePointerId) {
          e.preventDefault();
          const point=getCanvasCoords(e);
          if (Math.hypot(point.x-jumpHold.origin.x,point.y-jumpHold.origin.y)>=5) jumpHold.following=true;
          jumpHold.point=point;
          jumpMarker={x:point.x,y:point.y,started:performance.now()};
        }
        return;
      }
      if (!draggedBall || e.pointerId!==activePointerId) return;
      e.preventDefault();
      const pos = getCanvasCoords(e);
      const now = performance.now();
      const dt = Math.max(8, now - lastPointerTime);
      pointerVel.vx = ((pos.x - pointerPos.x) / dt) * 16;
      pointerVel.vy = ((pos.y - pointerPos.y) / dt) * 16;
      prevDragPos = { x: draggedBall.x, y: draggedBall.y };
      draggedBall.x = Math.max(draggedBall.r + 8, Math.min(canvas.width - draggedBall.r - 8, pos.x));
      draggedBall.y = Math.max(draggedBall.r + 8, Math.min(canvas.height - draggedBall.r - 8, pos.y));
      resolveSolidContainerWalls(draggedBall, prevDragPos.x, prevDragPos.y, true);
      pointerPos = pos;
      lastPointerTime = now;
    });
    canvas.addEventListener("pointerup", e => {if(e.pointerId===activePointerId)releaseDrag();});
    canvas.addEventListener("pointercancel", e => {if(e.pointerId===activePointerId)releaseDrag(true);});
    canvas.addEventListener("lostpointercapture", e => {if(e.pointerId===activePointerId)releaseDrag(true);});
    // Each resting ball has its own space on the illustrated wooden floor.
    // Reuse the available spaces when some balls are still in flight.
    function makeJumpFloorSlots(scattered) {
      const layout=getLayout();
      const count=groundBalls.length;
      const minRows=Math.ceil(count/Math.max(1,layout.columns));
      const rows=scattered?Math.max(minRows,Math.min(layout.rows,3,Math.ceil(count/4))):minRows;
      return compactFloorSlots(count,layout,rows,scattered?Math.random():.5,scattered?Math.random():1);
    }

    function clampJump(value,min,max) {
      return Math.max(min,Math.min(max,value));
    }

    function launchJump(point,now,audible) {
      jumpMarker={x:point.x,y:point.y,started:now};
      const grounded=groundBalls.filter(ball=>!ball.jump);
      if (!grounded.length) return;
      scatterJump(grounded,now,false);
      if (audible) playBoingSound();
    }

    function scatterJump(balls,now,released) {
      const {w,h,ballR}=getLayout();
      const all=balls.length===groundBalls.length;
      if (all) jumpFloorSlots=makeJumpFloorSlots(true);
      const slots=all ? jumpFloorSlots.map((_,index)=>index) : balls.map(ball=>ball.slot);
      for (let i=slots.length-1;i>0;i--) {
        const j=Math.floor(Math.random()*(i+1));
        [slots[i],slots[j]]=[slots[j],slots[i]];
      }
      const angleOffset=Math.random()*Math.PI*2;
      balls.forEach((ball,index)=>{
        ball.slot=slots[index];
        const {x:toX,y:toY}=jumpFloorSlots[ball.slot];
        const angle=angleOffset+index*Math.PI*2/balls.length+(Math.random()-.5)*.3;
        const spread=Math.max(ballR*2,Math.min(w,h)*.26)*(.65+Math.random()*.35);
        const height=Math.max(ballR*1.8,h*.42*bounceMult)*(.8+Math.random()*.2);
        const apexX=clampJump(ball.x+Math.cos(angle)*spread,ballR+4,w-ballR-54);
        const apexY=released
          ? clampJump(ball.y+Math.sin(angle)*spread*(.65+.35*bounceMult),ballR+4,h-ballR-4)
          : clampJump(Math.min(ball.y,toY)-height,ballR+4,h-ballR-4);
        const started=now+Math.random()*55;
        ball.groundX=toX;
        ball.groundY=toY;
        ball.jump={landing:released,fromX:ball.x,fromY:ball.y,toX,toY,apexX,apexY,
          started,lastTime:started,progress:0,duration:Math.max(400,1100/speedMult),
          rebound:Math.min(ball.r*.65*bounceMult,h*.10)};
      });
      if (released) {
        jumpMarker=null;
        playBoingSound();
      }
    }

    // Keep a spacious, non-overlapping group centred as close to the pointer
    // as possible. Both axes follow the pointer, including near the floor.
    function followTargets(point) {
      const {w,h,ballR,pitch}=getLayout();
      const count=groundBalls.length;
      const maxCols=Math.max(1,Math.floor((w-2*ballR-58)/pitch)+1);
      const maxRows=Math.max(1,Math.floor((h-2*ballR-8)/pitch)+1);
      const preferredCols=Math.ceil(Math.sqrt(count*(w-54)/Math.max(1,h)));
      const cols=Math.min(maxCols,Math.max(Math.ceil(count/maxRows),preferredCols));
      const rows=Math.ceil(count/cols);
      const spreadX=(cols-1)*pitch/2,spreadY=(rows-1)*pitch/2;
      const centerX=clampJump(point.x,ballR+4+spreadX,w-ballR-54-spreadX);
      const centerY=clampJump(point.y,ballR+4+spreadY,h-ballR-4-spreadY);
      return groundBalls.map((_,index)=>{
        const row=Math.floor(index/cols),col=index%cols;
        const rowCount=Math.min(cols,count-row*cols);
        return {x:centerX+(col-(rowCount-1)/2)*pitch,y:centerY+(row-(rows-1)/2)*pitch};
      });
    }

    function separateJumpBalls() {
      const {w,h}=getLayout();
      const following=!!jumpHold?.following;
      if (!following && !groundBalls.some(ball=>ball.jump)) return;
      // Resolve crossings during flight as well as during pointer following.
      // Grounded balls retain their assigned spaces while other balls move.
      for (let pass=0;pass<10;pass++) {
        let separated=false;
        for (let i=0;i<groundBalls.length;i++) {
          const a=groundBalls[i],movingA=following||!!a.jump;
          for (let j=i+1;j<groundBalls.length;j++) {
            const b=groundBalls[j],movingB=following||!!b.jump;
            if (!movingA&&!movingB) continue;
            let dx=b.x-a.x,dy=b.y-a.y;
            let distance=Math.hypot(dx,dy);
            const minimum=a.r+b.r+1;
            if (distance>=minimum-.1) continue;
            if (distance<.001) {
              dx=Math.cos(i+j);
              dy=Math.sin(i+j);
              distance=1;
            }
            const push=(minimum-distance+.1)/(movingA&&movingB?2:1);
            const ux=dx/distance,uy=dy/distance;
            if (movingA) {
              a.x=clampJump(a.x-ux*push,a.r+3,w-a.r-54);
              a.y=clampJump(a.y-uy*push,a.r+3,h-a.r-3);
            }
            if (movingB) {
              b.x=clampJump(b.x+ux*push,b.r+3,w-b.r-54);
              b.y=clampJump(b.y+uy*push,b.r+3,h-b.r-3);
            }
            separated=true;
          }
        }
        if (!separated) break;
      }

      // At a busy crossing, the iterative separation can leave two edges
      // overlapping near a wall. Find the nearest free space for each moving
      // ball so every circle remains fully visible, including with 40 balls.
      const moving=groundBalls.filter(ball=>following||ball.jump);
      const placed=groundBalls.filter(ball=>!following&&!ball.jump);
      for (const ball of moving) {
        const fits=(x,y)=>placed.every(other=>Math.hypot(x-other.x,y-other.y)>=ball.r+other.r+.5);
        if (!fits(ball.x,ball.y)) {
          const desiredX=ball.x,desiredY=ball.y;
          let free=null;
          const step=Math.max(2,ball.r*.3);
          for (let distance=step; distance<=Math.hypot(w,h)&&!free;distance+=step) {
            for (let direction=0;direction<24;direction++) {
              const angle=direction*Math.PI/12;
              const x=clampJump(desiredX+Math.cos(angle)*distance,ball.r+3,w-ball.r-54);
              const y=clampJump(desiredY+Math.sin(angle)*distance,ball.r+3,h-ball.r-3);
              if (fits(x,y)) { free={x,y}; break; }
            }
          }
          if (!free) {
            // The reserved floor slots always form a valid, separate layout.
            for (const piece of moving) {
              const slot=jumpFloorSlots[piece.slot];
              piece.x=slot.x;
              piece.y=slot.y;
            }
            return;
          }
          ball.x=free.x;
          ball.y=free.y;
        }
        placed.push(ball);
      }
    }

    function updateJumpMotion(now) {
      if (jumpHold) {
        const elapsed=Math.min(64,Math.max(0,now-jumpHold.lastTime));
        jumpHold.lastTime=now;
        if (jumpHold.following) {
          const targets=followTargets(jumpHold.point);
          if (!jumpHold.slots) {
            const unused=targets.map((_,index)=>index);
            jumpHold.slots=groundBalls.map(ball=>{
              let nearest=0;
              for (let i=1;i<unused.length;i++) {
                const a=targets[unused[i]],b=targets[unused[nearest]];
                if (Math.hypot(a.x-ball.x,a.y-ball.y)<Math.hypot(b.x-ball.x,b.y-ball.y)) nearest=i;
              }
              return unused.splice(nearest,1)[0];
            });
          }
          const follow=1-Math.exp(-elapsed*.012*speedMult);
          groundBalls.forEach((ball,index)=>{
            const target=targets[jumpHold.slots[index]];
            ball.jump=null;
            ball.x+=(target.x-ball.x)*follow;
            ball.y+=(target.y-ball.y)*follow;
          });
          separateJumpBalls();
          return;
        }
      }
      for (const ball of groundBalls) {
        const jump=ball.jump;
        if (!jump) continue;
        const elapsed=Math.max(0,now-jump.lastTime);
        jump.lastTime=Math.max(jump.lastTime,now);
        jump.duration=Math.max(400,1100/speedMult);
        jump.progress=Math.min(1,jump.progress+elapsed/jump.duration);
        const t=jump.progress;
        const apexTime=jump.landing ? .26 : .5;
        const fallEnd=jump.landing ? .86 : 1;
        if (t<apexTime) {
          const u=t/apexTime,ease=1-(1-u)*(1-u);
          ball.x=jump.fromX+(jump.apexX-jump.fromX)*ease;
          ball.y=jump.fromY+(jump.apexY-jump.fromY)*ease;
        } else if (t<fallEnd) {
          const u=(t-apexTime)/(fallEnd-apexTime);
          ball.x=jump.apexX+(jump.toX-jump.apexX)*u;
          ball.y=jump.apexY+(jump.toY-jump.apexY)*u*u;
        } else {
          ball.x=jump.toX;
          ball.y=jump.landing?jump.toY-jump.rebound*Math.sin(Math.PI*(t-fallEnd)/(1-fallEnd)):jump.toY;
        }
        if (t===1) {
          ball.x=jump.toX;
          ball.y=jump.toY;
          ball.jump=null;
        }
      }
      separateJumpBalls();
      if (!jumpHold && jumpMarker && now-jumpMarker.started>750) jumpMarker=null;
    }

    function drawJumpMarker(now) {
      if (!jumpMarker) return;
      const fraction=jumpHold ? .22 : Math.min(1,Math.max(0,(now-jumpMarker.started)/750));
      ctx.save();
      ctx.globalAlpha=.8*(1-fraction);
      ctx.strokeStyle="#fff6af";
      ctx.lineWidth=4;
      ctx.beginPath();
      ctx.arc(jumpMarker.x,jumpMarker.y,12+fraction*30,0,Math.PI*2);
      ctx.stroke();
      ctx.restore();
    }

    // Physics Update Loop
    function updatePhysics() {
      const {w}=getLayout();
      idleTimer += 1 / 60;

      for (let i = groundBalls.length - 1; i >= 0; i--) {
        const b = groundBalls[i];
        if (b === draggedBall) continue;

        if (b.isFlying) {
          const prevX = b.x;
          const prevY = b.y;

          b.vy += 0.45 * speedMult;
          b.x += b.vx * speedMult;
          b.y += b.vy * speedMult;

          if (b.x - b.r < 10) {
            b.x = 10 + b.r;
            b.vx = Math.abs(b.vx) * 0.75 * bounceMult;
          } else if (b.x + b.r > w - 10) {
            b.x = w - 10 - b.r;
            b.vx = -Math.abs(b.vx) * 0.75 * bounceMult;
          }

          if (b.y - b.r < 10) {
            b.y = 10 + b.r;
            b.vy = Math.abs(b.vy) * 0.7 * bounceMult;
          }

          const accepted = resolveSolidContainerWalls(b, prevX, prevY, false);
          if (accepted) continue;

          if (b.y >= b.groundY) {
            b.y = b.groundY;
            if (Math.abs(b.vy) > 2.2) {
              b.vy = -Math.abs(b.vy) * 0.45 * bounceMult;
              b.vx *= 0.85;
            } else {
              b.vy = 0;
              b.vx = 0;
              b.isFlying = false;
              b.x=b.groundX;
            }
          }
        }
      }

      for (let i = droppingBalls.length - 1; i >= 0; i--) {
        const db = droppingBalls[i];
        db.x += (db.targetX - db.x) * 0.18;
        db.y += Math.max(7, (db.targetY - db.y) * 0.18) * speedMult;

        if (db.y >= db.targetY - 2) {
          db.y = db.targetY;
          const done = db.onComplete;
          droppingBalls.splice(i, 1);
          done();
        }
      }

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.15;
        p.life -= 0.02;
      });
      particles = particles.filter((p) => p.life > 0);

      if (splashPopup) {
        splashPopup.y -= 0.35;
        splashPopup.scale = Math.min(1.0, splashPopup.scale + 0.06);
        splashPopup.alpha -= 0.012;
        if (splashPopup.alpha <= 0) splashPopup = null;
      }
    }

    function drawBallShadow(x,y,r,shadowY) {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(x, shadowY+r*.9, r*.85, r*.28, 0, 0, Math.PI*2);
      ctx.fillStyle="rgba(0, 0, 0, "+(.22/(1+Math.max(0,shadowY-y)/Math.max(1,r)*.12))+")";
      ctx.fill();
      ctx.restore();
    }

    function draw3DBall(x, y, r, color, label, highlight = false, shadowY = y) {
      const square = activeMode !== "jump" && pieceShape === "square";
      if (shadowY!==null) drawBallShadow(x,y,r,shadowY);
      ctx.save();

      if (highlight) {
        const pulse = 6 + Math.sin(performance.now() * 0.008) * 5;
        ctx.beginPath();
        if (square) drawRoundRect(ctx,x-r-pulse,y-r-pulse,2*(r+pulse),2*(r+pulse),r*.24);
        else ctx.arc(x, y, r + pulse, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(250, 204, 21, 0.5)";
        ctx.fill();
      }

      const rgb = color.match(/[0-9a-f]{2}/gi).map(c=>parseInt(c,16));
      const dark = "rgb("+rgb.map(c=>Math.round(c*.54)).join(",")+")";
      let grad;
      if (square) {
        const light = "rgb("+rgb.map(c=>Math.round(c*.66+255*.34)).join(",")+")";
        grad=ctx.createLinearGradient(x-r,y-r,x+r,y+r);
        grad.addColorStop(0,light);
        grad.addColorStop(.31,color);
        grad.addColorStop(.72,color);
        grad.addColorStop(1,dark);
      } else {
        grad=ctx.createRadialGradient(x-r*.35,y-r*.35,r*.15,x,y,r);
        grad.addColorStop(0,"#ffffff");
        grad.addColorStop(.30,color);
        grad.addColorStop(.76,color);
        grad.addColorStop(1,dark);
      }

      ctx.beginPath();
      if (square) drawRoundRect(ctx,x-r,y-r,r*2,r*2,Math.max(3,r*.16));
      else ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(255,255,255,0.65)";
      ctx.stroke();
      if (square) {
        ctx.save();
        const inset = Math.max(2,r*.10);
        drawRoundRect(ctx,x-r+inset,y-r+inset,2*(r-inset),2*(r-inset),r*.12);
        ctx.strokeStyle = "rgba(255,255,255,.25)";
        ctx.lineWidth = Math.max(1,r*.05);
        ctx.stroke();
        ctx.restore();
      }

      ctx.fillStyle = "#ffffff";
      ctx.font = `900 ${Math.max(r>=4?5:2,Math.round(r * 1.08))}px "Trebuchet MS", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.shadowColor = "rgba(0,0,0,0.55)";
      ctx.shadowBlur = 4;
      ctx.fillText(label, x, y + 1);

      ctx.restore();
    }

    // Render clear glass with refractive edges, a thick base and a glossy open rim.
    function drawGlassBody(box) {
      const {x, y, w, h, ballR: r} = box;
      const bottom = y + h, depth = Math.max(5, r * .38);
      const edge = Math.max(2, r * .09);
      ctx.save();

      // The base casts a soft contact shadow on the classroom floor.
      ctx.beginPath();
      ctx.ellipse(x + w / 2, bottom + 2, w * .51, Math.max(3, r * .16), 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(48,33,20,.19)";
      ctx.fill();

      const body = new Path2D();
      body.moveTo(x, y);
      body.lineTo(x, bottom - depth / 2);
      body.quadraticCurveTo(x,bottom,x+depth,bottom);
      body.lineTo(x+w-depth,bottom);
      body.quadraticCurveTo(x+w,bottom,x+w,bottom-depth/2);
      body.lineTo(x + w, y);
      body.closePath();

      const glass = ctx.createLinearGradient(x, 0, x + w, 0);
      const edgeRatio = Math.min(.045, edge * 2 / w);
      glass.addColorStop(0, "rgba(47,65,66,.40)");
      glass.addColorStop(edgeRatio * .4, "rgba(255,255,255,.88)");
      glass.addColorStop(edgeRatio, "rgba(232,249,247,.34)");
      glass.addColorStop(edgeRatio * 2.2, "rgba(255,255,255,.08)");
      glass.addColorStop(.42, "rgba(239,252,251,.07)");
      glass.addColorStop(.79, "rgba(239,252,251,.1)");
      glass.addColorStop(1 - edgeRatio, "rgba(255,255,255,.42)");
      glass.addColorStop(1 - edgeRatio * .4, "rgba(86,114,116,.42)");
      glass.addColorStop(1, "rgba(255,255,255,.65)");
      ctx.fillStyle = glass;
      ctx.fill(body);

      // No line across the mouth: the open glass walls meet the colored rim.
      ctx.strokeStyle = "rgba(58,83,84,.55)";
      ctx.lineWidth = Math.max(1, edge * .7);
      ctx.beginPath();
      ctx.moveTo(x + edge * .35, y + 2);
      ctx.lineTo(x + edge * .35, bottom - depth);
      ctx.moveTo(x + w - edge * .35, y + 2);
      ctx.lineTo(x + w - edge * .35, bottom - depth);
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.85)";
      ctx.lineWidth = edge;
      ctx.beginPath();
      ctx.moveTo(x + edge * 1.6, y + r * .6);
      ctx.lineTo(x + edge * 1.6, bottom - depth);
      ctx.moveTo(x + w - edge * 1.4, y + r * .6);
      ctx.lineTo(x + w - edge * 1.4, bottom - depth);
      ctx.stroke();

      const base = new Path2D();
      base.roundRect(x+edge*.3,bottom-depth,w-edge*.6,depth,depth*.45);
      const baseGlass = ctx.createLinearGradient(0, bottom - depth, 0, bottom);
      baseGlass.addColorStop(0, "rgba(255,255,255,.62)");
      baseGlass.addColorStop(.48, "rgba(194,220,219,.29)");
      baseGlass.addColorStop(.78, "rgba(74,99,100,.38)");
      baseGlass.addColorStop(1, "rgba(255,255,255,.76)");
      ctx.fillStyle = baseGlass;
      ctx.fill(base);
      ctx.strokeStyle = "rgba(225,241,240,.82)";
      ctx.lineWidth = Math.max(1, edge * .7);
      ctx.stroke(base);
      ctx.restore();
    }

    function drawContainerOpening(box, isNumber) {
      const {depth,thickness,lipHeight}=containerRimMetrics(box.ballR);
      const left = box.x - 4, width = box.w + 8, top = box.y - depth / 2;
      const colours = isNumber
        ? {light:"#a7f6d5", top:"#45c5a0", inner:"#167d64", dark:"#075143"}
        : {light:"#ffdfcc", top:"#f76c5e", inner:"#c93e38", dark:"#8e2527"};
      const shape = (path, inset, offset=0) => {
        const x = left + inset, y = top + inset + offset, w = width - 2 * inset, h = depth - 2 * inset;
        path.roundRect(x,y,w,h,h*.33);
      };
      ctx.save();

      // Draw only the front and sides of the thick colored rim below its top face.
      const lip = new Path2D();
      const midY = top + depth / 2, frontY = top + depth, right = left + width;
      lip.moveTo(left, midY);
      const corner=depth*.33;
      lip.lineTo(left,frontY-corner);
      lip.quadraticCurveTo(left,frontY,left+corner,frontY);
      lip.lineTo(right-corner,frontY);
      lip.quadraticCurveTo(right,frontY,right,frontY-corner);
      lip.lineTo(right,midY+lipHeight);
      lip.lineTo(right,frontY+lipHeight-corner);
      lip.quadraticCurveTo(right,frontY+lipHeight,right-corner,frontY+lipHeight);
      lip.lineTo(left+corner,frontY+lipHeight);
      lip.quadraticCurveTo(left,frontY+lipHeight,left,frontY+lipHeight-corner);
      lip.lineTo(left,midY+lipHeight);
      lip.closePath();
      const side = ctx.createLinearGradient(0, midY, 0, frontY + lipHeight);
      side.addColorStop(0, colours.top);
      side.addColorStop(.6, colours.inner);
      side.addColorStop(1, colours.dark);
      ctx.fillStyle = side;
      ctx.fill(lip);

      const opening = new Path2D();
      shape(opening, thickness);
      ctx.fillStyle = "rgba(28,51,48,.16)";
      ctx.fill(opening);
      const ring = new Path2D();
      shape(ring, 0);
      shape(ring, thickness);
      const rim = ctx.createLinearGradient(0, top, 0, top + depth);
      rim.addColorStop(0, colours.light);
      rim.addColorStop(.26, colours.top);
      rim.addColorStop(.64, colours.inner);
      rim.addColorStop(1, colours.top);
      ctx.fillStyle = rim;
      ctx.fill(ring, "evenodd");
      ctx.strokeStyle = colours.light;
      ctx.lineWidth = Math.max(1, thickness * .25);
      ctx.stroke(opening);
      ctx.restore();
    }

    function drawContainers({baskets,numberBaskets,groupCount}) {
      for (const basket of baskets) {
        drawGlassBody(basket);
        drawContainerOpening(basket, false);
        const r = basket.ballR;
        const layerH = r * 2;

        const slotW = (basket.w - 16) / basket.cols;

        // Locked Word Rows (Bottom-Up)
        const completedRows = lockedWordRows.slice(basket.itemStart,basket.itemStart+basket.rows);
        completedRows.forEach((rowBalls, rowIdx) => {
          const rowY = basket.y + basket.h - basket.bottomInset - r - rowIdx * layerH;
          rowBalls.forEach((item, colIdx) => {
            const bx = basket.x + 8 + colIdx * slotW + slotW / 2;
            draw3DBall(bx, rowY, r, item.color, item.char, false);
          });
        });

        // Active Word Row
        if (basket.active && activeWordBalls.length > 0) {
          const rowY = basket.y + basket.h - basket.bottomInset - r - (lockedWordRows.length - basket.itemStart) * layerH;
          activeWordBalls.forEach((item, colIdx) => {
            const bx = basket.x + 8 + colIdx * slotW + slotW / 2;
            draw3DBall(bx, rowY, r, item.color, item.char, false);
          });
        }
      }

      // A green rectangular basket holds consecutive numbers in the selected
      // row-major or column-major order, starting at its bottom left.
      for (const basket of numberBaskets) {
        drawGlassBody(basket);
        drawContainerOpening(basket,true);
        const items=numberBalls.slice(basket.itemStart,basket.itemStart+basket.capacity);
        items.forEach((item,index)=>{
          const {x,y}=numberStorageSlot(basket,index);
          draw3DBall(x,y,basket.ballR,item.color,item.num,false);
        });
      }
      const opening = [...baskets,...numberBaskets].find(box=>box.active);
      if (groupCount>1 && opening) {
        ctx.save();
        ctx.font = 'bold 13px "Trebuchet MS", sans-serif';
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        ctx.fillStyle = "#173e35";
        ctx.strokeStyle = "#fff6d8";
        ctx.lineWidth=4;
        ctx.strokeText("Drop here",opening.x+opening.w/2,opening.y-5);
        ctx.fillText("Drop here",opening.x+opening.w/2,opening.y-5);
        ctx.restore();
      }
    }

    function drawCelebrations() {
      particles.forEach((p) => {
        ctx.save();
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      if (splashPopup) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, splashPopup.alpha);
        ctx.translate(splashPopup.x, splashPopup.y);
        ctx.scale(splashPopup.scale, splashPopup.scale);

        ctx.font = '900 22px "Trebuchet MS", sans-serif';
        const textW = ctx.measureText(splashPopup.text).width;
        const boxW = textW + 34;

        ctx.fillStyle = "#fef08a";
        ctx.strokeStyle = "#f59e0b";
        ctx.lineWidth = 4;
        drawRoundRect(ctx, -boxW / 2, -24, boxW, 48, 24);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#b45309";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(splashPopup.text, 0, 1);
        ctx.restore();
      }
    }

    function renderLoop(now) {
      if (!active) return;
      frame = requestAnimationFrame(renderLoop);
      if (document.hidden || !canvas.width || !canvas.height) return;
      const layout = getLayout();
      const {w,h}=layout;
      syncCollectionControls(layout);
      ctx.clearRect(0, 0, w, h);

      if (activeMode === "jump") {
        if (!isBlocked()) updateJumpMotion(now);
        // Draw every floor shadow first so no airborne ball is darkened
        // by another ball's shadow or marker.
        groundBalls.forEach(ball=>drawBallShadow(ball.x,ball.y,ball.r,Math.max(ball.y,ball.groundY)));
        drawJumpMarker(now);
        groundBalls.forEach(ball=>draw3DBall(ball.x,ball.y,ball.r,ball.color,"",false,null));
        if (demo && now-demo.started>=2600) stopDemo();
        return;
      }

      drawContainers(layout);

      droppingBalls.forEach((db) => {
        draw3DBall(db.x, db.y, db.r, db.color, db.label, false);
      });

      const target = getCurrentTarget();
      const targetVal = target.kind === "letter" ? target.char : target.num;
      const shouldHint = idleTimer > 4.5;

      groundBalls.forEach((b) => {
        const isTarget = b.kind === target.kind && b.value === targetVal;
        draw3DBall(b.x, b.y, b.r, b.color, b.value, shouldHint && isTarget);
      });

      drawCelebrations();
      if (demo) drawDemo(now);
      else if (!isBlocked() && sequencePanel.hidden) updatePhysics();
    }

    // Control Panel Event Wiring
    function setJumpCount(count){
      if (activeMode!=="jump" || ![10,20,30,40].includes(count) || count>jumpAge*10 || count===jumpCount) return;
      jumpCount=count;
      jumpCountSelect.value=String(count);
      setupRound(false);
      room.dispatchEvent(new Event('sana-book-page-change',{bubbles:true}));
    }
    jumpCountSelect.addEventListener("change",()=>setJumpCount(Number(jumpCountSelect.value)));
    for (const button of numberFillingButtons) {
      button.addEventListener("click",()=>{
        const order=button.dataset.fillOrder;
        if (activeMode!=="numbers"||order===numberFillOrder) return;
        stopDemo();
        releaseDrag(true);
        droppingBalls.splice(0).forEach(ball=>ball.onComplete());
        numberFillOrder=order;
        updateModeButtons();
        hint(currentHint());
      });
    }
    shapeSelect.addEventListener("change", () => {
      pieceShape = shapeSelect.value;
      hint(currentHint());
    });
    speedSlider.addEventListener("input", () => {
      stopDemo();
      speedMult = parseFloat(speedSlider.value);
      speedVal.textContent = `${speedMult.toFixed(1)}x`;
    });

    bounceSlider.addEventListener("input", () => {
      stopDemo();
      bounceMult = parseFloat(bounceSlider.value);
      bounceVal.textContent = `${bounceMult.toFixed(1)}x`;
    });

    sizeSlider.addEventListener("input", () => {
      stopDemo();
      releaseDrag(true);
      droppingBalls.splice(0).forEach(ball=>ball.onComplete());
      sizeMult = parseFloat(sizeSlider.value);
      sizeVal.textContent = `${sizeMult.toFixed(2)}x`;
      clampGroundBallsToBounds();
    });

    function selectMode(mode) {
      if (activeMode === mode) return;
      activeMode = mode;
      activeRange = selectedRanges[mode] || "A-I";
      updateModeButtons();
      setupRound(true);
      room.dispatchEvent(new Event('sana-book-page-change',{bubbles:true}));
    }
    for (const tab of modeTabs) {
      tab.addEventListener("click", () => selectMode(tab.dataset.pickdropTab));
      tab.addEventListener("keydown", event => {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        const index = Array.from(modeTabs).indexOf(tab);
        const next = event.key === "Home" ? modeTabs[0] : event.key === "End" ? modeTabs[modeTabs.length-1]
          : modeTabs[(index+(event.key === "ArrowRight" ? 1 : -1)+modeTabs.length)%modeTabs.length];
        selectMode(next.dataset.pickdropTab);
        next.focus();
      });
    }

    function selectRange(mode,range){
      if ((activeMode===mode&&activeRange===range)||!itemsForRange(range).length) return;
      activeMode=mode;
      activeRange=range;
      selectedRanges[mode]=range;
      updateModeButtons();
      closeSequence();
      setupRound(true);
      room.dispatchEvent(new Event('sana-book-page-change',{bubbles:true}));
    }
    modeButtons.forEach(button=>button.addEventListener("click",()=>selectRange(button.dataset.mode,button.dataset.range)));

    function stopDemo() {
      if (!demo) return false;
      demo = null;
      demoState(false);
      stopSpeaking();
      hint(currentHint());
      return true;
    }

    function playDemo() {
      closeSequence();
      if (stopDemo() || transitioning || droppingBalls.length || !active) return;
      releaseDrag(true);
      if (activeMode === "jump") {
        const now=performance.now();
        demo={started:now,jump:true};
        arrangeGroundBalls();
        demoState(true);
        hint("Watch the balls jump high and scatter across the floor.");
        speak("Tap anywhere and watch the balls jump up!");
        launchJump({x:canvas.width*.57,y:canvas.height*.25},now,true);
        return;
      }
      if (!getLayout().activeContainer) showCollectionPage(null);
      const target = getCurrentTarget();
      const value = target.kind === "letter" ? target.char : target.num;
      const ball = groundBalls.find(b => b.kind === target.kind && b.value === value);
      if (!ball) return;
      demo = { ball, started: performance.now() };
      demoState(true);
      hint("Watch the ball go up and into the matching rim.");
      speak("Pick " + value + ". Lift it above the rim, then drop it inside.");
    }

    function drawDemo(now) {
      const elapsed = (now - demo.started) / 1000;
      const {activeContainer:destination} = getLayout();
      const ball = demo.ball;
      if (!destination || elapsed >= 3.4) { stopDemo(); return; }
      const x = destination.x + destination.w / 2;
      const y = destination.y - ball.r - 7;
      const r=destination.ballR;
      const isLetter=ball.kind==="letter";
      const slot=isLetter?{
        x:destination.x+8+(activeWordBalls.length+.5)*2*r,
        y:destination.y+destination.h-destination.bottomInset-r-(lockedWordRows.length-destination.itemStart)*2*r
      }:numberStorageSlot(destination,numberBalls.length-destination.itemStart);
      const endX=slot.x,endY=slot.y;
      const points=[[ball.x,ball.y],[ball.x,y],[x,y],[endX,endY]];
      const step = Math.min(2.999, Math.max(0, elapsed / .85));
      const segment = Math.floor(step), fraction = step - segment;
      const from = points[segment], to = points[segment + 1];
      draw3DBall(from[0] + (to[0] - from[0]) * fraction, from[1] + (to[1] - from[1]) * fraction, ball.r, ball.color, ball.value, true);
    }

    function start(age) {
      closeSequence();
      configureAge(age);
      droppingBalls = [];
      active = true;
      room.hidden = false;
      resizeCanvas();
      setupRound(false);
      hint(currentHint());
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(renderLoop);
    }
    function leave() {
      closeSequence();
      stopDemo();
      active = false;
      releaseDrag(true);
      clearTimeout(roundTimer);
      roundTimer = null;
      droppingBalls = [];
      cancelAnimationFrame(frame);
      room.hidden = true;
    }
    function pause() { closeSequence(); stopDemo(); releaseDrag(true); }
    function bookPages(){
      const pages=[...modeButtons].filter(button=>!button.hidden).map(button=>{
        const {mode,range}=button.dataset;
        return {
          key:mode+'/'+range,
          label:(mode==='letters'?'Letters':'Numbers')+' · '+button.textContent,
          open(){if(mode!==activeMode||range!==activeRange)selectRange(mode,range);}
        };
      });
      for(const option of jumpCountSelect.options){
        if(option.disabled)continue;
        const count=Number(option.value);
        pages.push({
          key:'jump/'+count,
          label:'Jump Up · '+count+' balls',
          open(){selectMode('jump');setJumpCount(count);}
        });
      }
      return {pages,current:activeMode==='jump'?'jump/'+jumpCount:activeMode+'/'+activeRange};
    }
    function detailPages(){
      if(!active||activeMode==='jump')return {pages:[],current:''};
      const layout=getLayout();
      const pages=Array.from({length:layout.pages},(_,index)=>({
        key:String(index),
        label:'Containers · Page '+(index+1),
        open(){
          if(index===getLayout().pageIndex)return;
          stopDemo();
          releaseDrag(true);
          droppingBalls.splice(0).forEach(ball=>ball.onComplete());
          showCollectionPage(index);
        }
      }));
      return {pages,current:String(layout.pageIndex)};
    }
    return {start,leave,pause,cancelDrag:pause,playDemo,stopDemo,bookPages,detailPages,newRound:()=>setupRound(true)};
  }};
})();
