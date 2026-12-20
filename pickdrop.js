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
    const modeButtons = room.querySelectorAll(".mode-btn");

    const promptBanner = room.querySelector("#pickdrop-promptBanner");
    const promptIcon = room.querySelector("#pickdrop-promptIcon");
    const promptTitle = room.querySelector("#pickdrop-promptTitle");
    const wordSlotsEl = room.querySelector("#pickdrop-wordSlots");
    const promptSub = room.querySelector("#pickdrop-promptSub");

    // Game State
    let speedMult = 1.0;
    let bounceMult = 1.0;
    let sizeMult = 1.0; // 1.00x = Doubled Base Size (76px diameter), scales linearly up to 1.50x (114px diameter)
    let activeMode = "letters";
    let activeRange = "A-I";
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
      R: { word: "RAIN", icon: "\u{1F308}" },
      S: { word: "SUN", icon: "\u{2600}\u{FE0F}" },
      T: { word: "TREE", icon: "\u{1F333}" },
      U: { word: "UMBRELLA", icon: "\u{2602}\u{FE0F}" },
      V: { word: "VAN", icon: "\u{1F690}" },
      W: { word: "WHALE", icon: "\u{1F433}" },
      X: { word: "XYLOPHONE", icon: "\u{1F3B6}" },
      Y: { word: "YOYO", icon: "\u{1FA80}" },
      Z: { word: "ZEBRA", icon: "\u{1F993}" }
    };

    const rangeLists = {
      "A-I": ["A", "B", "C", "D", "E", "F", "G", "H", "I"],
      "J-R": ["J", "K", "L", "M", "N", "O", "P", "Q", "R"],
      "S-Z": ["S", "T", "U", "V", "W", "X", "Y", "Z"],
      "1-10": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      "11-20": [11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      "21-30": [21, 22, 23, 24, 25, 26, 27, 28, 29, 30]
    };

    // Progression State
    let wordQueue = [];
    let currentWordIdx = 0;
    let currentCharIdx = 0;
    let lockedWordRows = [];
    let activeWordBalls = [];

    let numberQueue = [];
    let currentNumIdx = 0;
    let tubeBalls = [];

    let bothTurn = "letters";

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

    function getLayout() {
      const w = canvas.width, h = canvas.height;
      const currentKey = wordQueue[currentWordIdx] || "A";
      const currentWordLen = wordBank[currentKey]?.word.length || 5;
      const basketCols = Math.max(5, currentWordLen, ...lockedWordRows.map(row => row.length));
      const basketRows = h < 260 ? 2 : h < 400 ? 3 : 5, tubeRows = basketRows;
      const basketVisible = activeMode === "letters" || activeMode === "both";
      const numTubes = activeMode === "numbers" ? 2 : activeMode === "both" ? 1 : 0;
      const spawnCount = (basketVisible ? currentWordLen + 3 : 0) + (activeMode === "numbers" ? 10 : activeMode === "both" ? 6 : 0);
      const tall = w < h * .92;
      const compact = w <= 1000 || h <= 540;
      const containerBottomY = h - 14;
      const margin = 14;

      function geometry(ballR) {
        const ballD = ballR * 2;
        const basketW = basketCols * ballD + 16;
        const basketH = basketRows * ballD + 18;
        const tubeW = ballD + 12;
        const tubeH = tubeRows * ballD + 18;
        const gap = compact ? 10 : 18;
        const totalRightW = (basketVisible ? basketW : 0) +
          (basketVisible && numTubes > 0 ? gap : 0) +
          (numTubes > 0 ? numTubes * tubeW + (numTubes - 1) * gap : 0);
        const rightStartX = tall ? (w - totalRightW) / 2 : w - totalRightW - margin;
        const basket = {x:rightStartX,y:containerBottomY-basketH,w:basketW,h:basketH,
          cols:basketCols,rows:basketRows,ballR,visible:basketVisible};
        const tubes = [];
        const tubesStartX = basketVisible ? basket.x + basket.w + gap : rightStartX;
        for (let i=0;i<numTubes;i++) tubes.push({
          x:tubesStartX+i*(tubeW+gap),y:containerBottomY-tubeH,w:tubeW,h:tubeH,
          rows:tubeRows,ballR,visible:true
        });
        const containerTop = basketVisible ? basket.y : tubes[0].y;
        const ground = tall ? {
          minX:ballR+margin,maxX:w-ballR-margin,
          minY:Math.max(ballR+10,containerTop-Math.max(h*.43,155)),maxY:containerTop-ballR-Math.max(12,ballR*.75+4)
        } : {
          minX:ballR+margin,maxX:rightStartX-ballR-14,
          minY:Math.max(ballR+10,h*(h<340 ? .25 : .60)+ballR*.25),maxY:h-ballR-14
        };
        const pitch=ballD+7;
        const columns=Math.max(0,Math.floor((ground.maxX-ground.minX)/pitch)+1);
        const rows=Math.max(0,Math.floor((ground.maxY-ground.minY)/pitch)+1);
        const topClearance=2*ballR+16;
        return {w,h,basket,tubes,ground,ballR,containerBottomY,columns,rows,
          fits:rightStartX>=margin-1&&containerTop>=topClearance&&columns*rows>=spawnCount};
      }

      // Maintain the chosen size where possible and use uniform, smaller pieces
      // when screen space is limited. The containers always stay fully in view.
      for (let r=getBallRadius();r>=9;r--) {
        const layout=geometry(r);
        if (layout.fits) return layout;
      }
      return geometry(9);
    }

    function arrangeGroundBalls() {
      if (!groundBalls.length) return;
      const {ground,ballR,columns}=getLayout();
      const cols=Math.max(1,Math.min(groundBalls.length,columns));
      const rows=Math.ceil(groundBalls.length/cols);
      groundBalls.forEach((ball,index)=>{
        const col=index%cols,row=Math.floor(index/cols);
        const rowCount=Math.min(cols,groundBalls.length-row*cols);
        const x=rowCount===1?(ground.minX+ground.maxX)/2:ground.minX+(ground.maxX-ground.minX)*col/(rowCount-1);
        const rowSpan=Math.min(ground.maxY-ground.minY,(rows-1)*(2*ballR+13));
        const baseY=rows===1?ground.maxY:ground.maxY-rowSpan+rowSpan*row/(rows-1);
        const y=Math.max(ground.minY,Math.min(ground.maxY,baseY+(col%3-1)*4));
        Object.assign(ball,{x,y,groundY:y,r:ballR,vx:0,vy:0,isFlying:false});
      });
    }

    function clampGroundBallsToBounds() {
      arrangeGroundBalls();
    }
    // Setup Round & Ground Balls
    function setupRound(announce = true) {
      clearTimeout(roundTimer);
      roundTimer = null;
      transitioning = false;
      stopDemo();
      releaseDrag(true);
      particles = [];
      splashPopup = null;
      lockedWordRows = [];
      activeWordBalls = [];
      tubeBalls = [];
      groundBalls = [];
      droppingBalls = [];
      currentWordIdx = 0;
      currentCharIdx = 0;
      currentNumIdx = 0;
      bothTurn = "letters";
      idleTimer = 0;

      if (activeMode === "letters") {
        wordQueue = [...rangeLists[activeRange]];
      } else if (activeMode === "numbers") {
        numberQueue = [...rangeLists[activeRange]];
      } else {
        wordQueue = [...rangeLists["A-I"]];
        numberQueue = [...rangeLists["1-10"]];
      }

      spawnGroundSet();
      updatePromptBanner(announce);
    }

    function spawnGroundSet() {
      groundBalls = [];
      const itemsToSpawn = [];

      if (activeMode === "letters" || activeMode === "both") {
        const wordObj = wordBank[wordQueue[currentWordIdx]];
        if (wordObj) {
          const needed = wordObj.word.split("");
          const pool = rangeLists[activeRange] || rangeLists["A-I"];
          needed.forEach((ch) => itemsToSpawn.push({ value: ch, kind: "letter" }));
          for (let i = 0; i < 3; i++) {
            const extra = pool[Math.floor(Math.random() * pool.length)];
            itemsToSpawn.push({ value: extra, kind: "letter" });
          }
        }
      }

      if (activeMode === "numbers" || activeMode === "both") {
        const start = Math.min(currentNumIdx, Math.max(0, numberQueue.length-6));
        const nums = activeMode === "both" ? numberQueue.slice(start,start+6) : numberQueue;
        nums.forEach((n) => itemsToSpawn.push({ value: String(n), kind: "number" }));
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
      if (activeMode === "letters" || (activeMode === "both" && bothTurn === "letters")) {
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

    function updatePromptBanner(announce = false) {
      const target = getCurrentTarget();

      if (target.kind === "letter") {
        promptBanner.classList.remove("number-theme");
        promptSub.classList.remove("number-theme");
        promptIcon.textContent = target.icon;
        promptTitle.textContent = "";
        const lead=document.createElement("span");lead.className="word-letter";lead.style.color="#dc2626";lead.textContent=target.key;promptTitle.append(lead," for ");
        const wordPalette=["#dc2626","#d97706","#15803d","#2563eb","#a21caf"];
        for(const [i,ch] of [...target.word].entries()){const letter=document.createElement("span");letter.className="word-letter";letter.style.color=wordPalette[i%wordPalette.length];letter.textContent=ch;promptTitle.append(letter);}
        promptSub.textContent = `Drop "${target.char}" into TOP of Red-Rim Basket!`;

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
        promptIcon.textContent = "\u{1F522}";
        promptTitle.textContent = `Find Number ${target.num}`;
        wordSlotsEl.innerHTML = "";
        promptSub.textContent = `Drop "${target.num}" into TOP of Green-Rim Tube!`;

        if (announce) {
          speakText(`Find number ${target.num}. Drop ${target.num} into the top of the green tube!`);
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

    function nextGroundSet() {
      transitioning = true;
      clearTimeout(roundTimer);
      roundTimer = setTimeout(() => {
        roundTimer = null;
        transitioning = false;
        spawnGroundSet();
        updatePromptBanner(true);
      }, 620);
    }
    // Animate ball falling smoothly to bottom slot after entering top rim
    function acceptBallThroughTopRim(ball) {
      const target = getCurrentTarget();
      const { basket, tubes } = getLayout();
      idleTimer = 0;

      if (draggedBall === ball) draggedBall = null;
      groundBalls = groundBalls.filter((b) => b !== ball);

      if (target.kind === "letter") {
        const r = basket.ballR;
        const slotW = (basket.w - 16) / basket.cols;
        const layerH = r * 2;
        const colIdx = activeWordBalls.length;

        const targetX = basket.x + 8 + colIdx * slotW + slotW / 2;
        const targetY = basket.y + basket.h - 9 - r - Math.min(lockedWordRows.length, basket.rows - 1) * layerH;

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
              if (lockedWordRows.length >= 5) {
                lockedWordRows.shift();
              }
              activeWordBalls = [];
              currentCharIdx = 0;
              currentWordIdx = (currentWordIdx + 1) % wordQueue.length;

              if (activeMode === "both") {
                bothTurn = "numbers";
              }

              nextGroundSet();
            } else {
              updatePromptBanner(false);
            }
          }
        });
      } else {
        const activeTubeRef = tubes[0];
        const r = activeTubeRef.ballR;
        const ballsPerTube = 5;
        if (tubeBalls.length >= ballsPerTube * tubes.length) tubeBalls = [];
        const tubeIdx = Math.min(tubes.length - 1, Math.floor(tubeBalls.length / ballsPerTube));
        const activeTube = tubes[tubeIdx];
        const rowInTube = Math.min(tubeBalls.length % ballsPerTube, activeTube.rows - 1);
        const stepH = r * 2;

        const targetX = activeTube.x + activeTube.w / 2;
        const targetY = activeTube.y + activeTube.h - 9 - r - rowInTube * stepH;

        droppingBalls.push({
          x: targetX,
          y: activeTube.y + 12,
          targetX,
          targetY,
          r,
          color: ball.color,
          label: ball.value,
          onComplete: () => {
            tubeBalls.push({ num: ball.value, color: ball.color });
            triggerCelebration(
              activeTube.x + activeTube.w / 2,
              activeTube.y,
              `GREAT JOB! Number "${ball.value}" in tube!`
            );
            speakText(`Great job! Number ${ball.value}!`);

            currentNumIdx++;
            const finishedNumbers = currentNumIdx >= numberQueue.length;
            if (finishedNumbers) currentNumIdx = 0;

            if (activeMode === "both") {
              bothTurn = "letters";
              nextGroundSet();
            } else if (finishedNumbers) {
              nextGroundSet();
            } else {
              updatePromptBanner(true);
            }
          }
        });
      }
    }

    // Solid Shell Collision Prevention (Blocks left, right, and bottom glass walls)
    function resolveSolidContainerWalls(ball, prevX, prevY, isDragging) {
      const { basket, tubes } = getLayout();
      const target = getCurrentTarget();
      const boxes = [];

      if (basket.visible) boxes.push({ ...basket, type: "basket" });
      tubes.forEach((t) => {
        if (t.visible) boxes.push({ ...t, type: "tube" });
      });

      for (const box of boxes) {
        const pad = ball.r;
        const leftWall = box.x - pad;
        const rightWall = box.x + box.w + pad;
        const topRim = box.y;
        const bottomWall = box.y + box.h + pad;

        // 1. Top Rim Inlet Check
        const withinOpeningX = ball.x > box.x - 10 && ball.x < box.x + box.w + 10;
        const crossedTopFromAbove = prevY <= topRim + 8 && ball.y >= topRim - 12 && ball.y > prevY + .1 && withinOpeningX;

        if (crossedTopFromAbove) {
          const ready = !transitioning && droppingBalls.length === 0;
          const isValidLetter = ready && box.type === "basket" && target.kind === "letter" && ball.kind === "letter" && ball.value === target.char;
          const isValidNumber = ready && box.type === "tube" && target.kind === "number" && ball.kind === "number" && ball.value === target.num;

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
      if (draggedBall) {
        if (cancelled) {
          const {ground}=getLayout();
          draggedBall.x=Math.max(ground.minX,Math.min(ground.maxX,draggedBall.x));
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
      if (demo) { stopDemo(); return; }
      const pos = getCanvasCoords(e);
      const ball = groundBalls.map(b=>({ball:b,distance:Math.hypot(pos.x-b.x,pos.y-b.y)}))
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
      if (isBlocked()) { releaseDrag(true); return; }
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
    // Physics Update Loop
    function updatePhysics() {
      const { w, ground } = getLayout();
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
              b.x=Math.max(ground.minX,Math.min(ground.maxX,b.x));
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

    function draw3DBall(x, y, r, color, label, highlight = false) {
      ctx.save();

      ctx.beginPath();
      ctx.ellipse(x, y + r * 0.9, r * 0.85, r * 0.28, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 0, 0, 0.22)";
      ctx.fill();

      if (highlight) {
        const pulse = 6 + Math.sin(performance.now() * 0.008) * 5;
        ctx.beginPath();
        ctx.arc(x, y, r + pulse, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(250, 204, 21, 0.5)";
        ctx.fill();
      }

      const grad = ctx.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.15, x, y, r);
      grad.addColorStop(0, "#ffffff");
      grad.addColorStop(0.30, color);
      grad.addColorStop(0.76, color);
      const rgb=color.match(/[0-9a-f]{2}/gi).map(c=>Math.round(parseInt(c,16)*.54));
      grad.addColorStop(1, "rgb("+rgb.join(",")+")");

      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(255,255,255,0.65)";
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = `900 ${Math.max(12,Math.round(r * 1.08))}px "Trebuchet MS", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.shadowColor = "rgba(0,0,0,0.55)";
      ctx.shadowBlur = 4;
      ctx.fillText(label, x, y + 1);

      ctx.restore();
    }

    // A visible opening in perspective gives children a clear drop target.
    function drawContainerOpening(box, isTube) {
      const depth = Math.max(24, box.ballR * 1.4);
      const thickness = Math.max(4, box.ballR * .15);
      const left = box.x - 4, width = box.w + 8, top = box.y - depth / 2;
      const colours = isTube ? ["#b8ffd9", "#16bd86", "#086d54"] : ["#ffd6bd", "#fb5d50", "#b2202b"];
      const shape = (path, inset) => {
        const x = left + inset, y = top + inset, w = width - 2 * inset, h = depth - 2 * inset;
        if (isTube) path.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
        else path.roundRect(x, y, w, h, h * .35);
      };
      ctx.save();
      const opening = new Path2D();
      shape(opening, thickness);
      ctx.fillStyle = isTube ? "rgba(14, 82, 65, .38)" : "rgba(108, 41, 29, .35)";
      ctx.fill(opening);
      const ring = new Path2D();
      shape(ring, 0);
      shape(ring, thickness);
      const gradient = ctx.createLinearGradient(0, top, 0, top + depth);
      gradient.addColorStop(0, colours[0]);
      gradient.addColorStop(.36, colours[1]);
      gradient.addColorStop(.72, colours[2]);
      gradient.addColorStop(1, colours[1]);
      ctx.fillStyle = gradient;
      ctx.fill(ring, "evenodd");
      ctx.lineWidth = Math.max(1.5, thickness * .35);
      ctx.strokeStyle = colours[0];
      ctx.stroke(opening);
      ctx.restore();
    }

    function drawContainers(basket, tubes) {
      // 1. Red-Rim Rectangular Word Basket (Linearly proportional to ball diameter)
      if (basket.visible) {
        ctx.save();
        ctx.fillStyle = "rgba(213, 250, 255, 0.14)";
        ctx.strokeStyle = "rgba(42, 143, 160, 0.82)";
        ctx.lineWidth = 4;
        drawRoundRect(ctx, basket.x, basket.y, basket.w, basket.h, 14);
        ctx.fill();
        ctx.stroke();

        const r = basket.ballR;
        const layerH = r * 2;

        ctx.strokeStyle = "rgba(255, 255, 255, 0.32)";
        ctx.lineWidth = 1;
        for (let row = 1; row < basket.rows; row++) {
          const ly = basket.y + basket.h - 9 - row * layerH;
          ctx.beginPath();
          ctx.moveTo(basket.x + 6, ly);
          ctx.lineTo(basket.x + basket.w - 6, ly);
          ctx.stroke();
        }

        drawContainerOpening(basket, false);
        ctx.restore();

        const slotW = (basket.w - 16) / basket.cols;

        // Locked Word Rows (Bottom-Up)
        lockedWordRows.slice(-Math.min(lockedWordRows.length, basket.rows - 1)).forEach((rowBalls, rowIdx) => {
          const rowY = basket.y + basket.h - 9 - r - rowIdx * layerH;
          rowBalls.forEach((item, colIdx) => {
            const bx = basket.x + 8 + colIdx * slotW + slotW / 2;
            draw3DBall(bx, rowY, r, item.color, item.char, false);
          });
        });

        // Active Word Row
        if (activeWordBalls.length > 0) {
          const rowY = basket.y + basket.h - 9 - r - Math.min(lockedWordRows.length, basket.rows - 1) * layerH;
          activeWordBalls.forEach((item, colIdx) => {
            const bx = basket.x + 8 + colIdx * slotW + slotW / 2;
            draw3DBall(bx, rowY, r, item.color, item.char, false);
          });
        }
      }

      // 2. Green-Rim Parallel Vertical Number Tubes (Linearly proportional to ball diameter)
      tubes.forEach((tube, tubeIdx) => {
        if (!tube.visible) return;

        ctx.save();
        ctx.fillStyle = "rgba(213, 250, 255, 0.14)";
        ctx.strokeStyle = "rgba(42, 143, 160, 0.82)";
        ctx.lineWidth = 4;
        drawRoundRect(ctx, tube.x, tube.y, tube.w, tube.h, 16);
        ctx.fill();
        ctx.stroke();

        drawContainerOpening(tube, true);
        ctx.restore();

        const r = tube.ballR;
        const ballsPerTube = 5;
        const slice = tubeBalls.slice(tubeIdx * ballsPerTube, (tubeIdx + 1) * ballsPerTube).slice(-tube.rows);
        const stepH = r * 2;

        slice.forEach((item, idx) => {
          const bx = tube.x + tube.w / 2;
          const by = tube.y + tube.h - 9 - r - idx * stepH;
          draw3DBall(bx, by, r, item.color, item.num, false);
        });
      });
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
      const { w, h, basket, tubes } = getLayout();
      ctx.clearRect(0, 0, w, h);

      drawContainers(basket, tubes);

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
      else if (!isBlocked()) updatePhysics();
    }

    // Control Panel Event Wiring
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
      sizeMult = parseFloat(sizeSlider.value);
      sizeVal.textContent = `${sizeMult.toFixed(2)}x`;
      clampGroundBallsToBounds();
    });

    modeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        modeButtons.forEach((b) => { b.classList.remove("active", "active-red", "active-green"); b.setAttribute("aria-pressed", String(b === btn)); });
        activeMode = btn.dataset.mode;
        activeRange = btn.dataset.range;

        if (activeMode === "letters") btn.classList.add("active-red");
        else if (activeMode === "numbers") btn.classList.add("active-green");
        else btn.classList.add("active");

        setupRound(true);
      });
    });

    function stopDemo() {
      if (!demo) return false;
      demo = null;
      demoState(false);
      stopSpeaking();
      hint(defaultHint);
      return true;
    }

    function playDemo() {
      if (stopDemo() || transitioning || droppingBalls.length || !active) return;
      releaseDrag(true);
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
      const { basket, tubes } = getLayout();
      const ball = demo.ball;
      const tubeIndex = Math.floor(tubeBalls.length / 5) % Math.max(1, tubes.length);
      const destination = ball.kind === "letter" ? basket : tubes[tubeIndex];
      if (!destination || elapsed >= 3.4) { stopDemo(); return; }
      const x = destination.x + destination.w / 2;
      const y = destination.y - ball.r - 7;
      const points = [[ball.x, ball.y], [ball.x, y], [x, y], [x, destination.y + destination.h - ball.r - 9]];
      const step = Math.min(2.999, Math.max(0, elapsed / .85));
      const segment = Math.floor(step), fraction = step - segment;
      const from = points[segment], to = points[segment + 1];
      draw3DBall(from[0] + (to[0] - from[0]) * fraction, from[1] + (to[1] - from[1]) * fraction, ball.r, ball.color, ball.value, true);
    }

    function start() {
      droppingBalls = [];
      active = true;
      room.hidden = false;
      resizeCanvas();
      setupRound(false);
      hint(defaultHint);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(renderLoop);
    }
    function leave() {
      stopDemo();
      active = false;
      releaseDrag(true);
      clearTimeout(roundTimer);
      roundTimer = null;
      droppingBalls = [];
      cancelAnimationFrame(frame);
      room.hidden = true;
    }
    function pause() { stopDemo(); releaseDrag(true); }
    return { start, leave, pause, cancelDrag: pause, playDemo, stopDemo, newRound: () => setupRound(true) };
  }};
})();
