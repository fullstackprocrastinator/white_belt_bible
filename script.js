const roadmapItems = [
  {
    id: "tap-early",
    category: "safety",
    title: "Tap early and reset without ego",
    detail: "You understand that tapping is training data, not failure, and you protect partners the same way."
  },
  {
    id: "hygiene",
    category: "safety",
    title: "Know mat hygiene and etiquette",
    detail: "Clean gear, trimmed nails, covered cuts, no shoes on the mat, and controlled intensity with newer partners."
  },
  {
    id: "positional-map",
    category: "safety",
    title: "Name the main positions",
    detail: "Mount, back, side control, knee-on-belly, closed guard, half guard, open guard, turtle, and standing."
  },
  {
    id: "frames",
    category: "escape",
    title: "Build frames without bench-pressing",
    detail: "You place forearms on strong lines, keep elbows close, and create space before moving."
  },
  {
    id: "shrimp-bridge",
    category: "escape",
    title: "Bridge, shrimp, technical stand-up",
    detail: "The three basic movements show up in nearly every escape, guard recovery, and safe reset."
  },
  {
    id: "mount-escape",
    category: "escape",
    title: "Escape mount two ways",
    detail: "Trap-and-roll for posted hands and elbow-knee escape when you can recover a knee."
  },
  {
    id: "side-escape",
    category: "escape",
    title: "Escape side control without turning your back",
    detail: "Frame shoulder and hip, bridge, shrimp, insert a knee, or underhook to come to your knees."
  },
  {
    id: "back-escape",
    category: "escape",
    title: "Survive and escape back control",
    detail: "Two-on-one the choking arm, move head to the safe side, clear hooks, and get shoulders to the mat."
  },
  {
    id: "closed-guard-survival",
    category: "passing",
    title: "Stay safe inside closed guard",
    detail: "Posture, elbows in, hands in safe lanes, no one-arm-in-one-arm-out triangle invitations."
  },
  {
    id: "closed-guard-break",
    category: "passing",
    title: "Open closed guard reliably",
    detail: "Use a standing or kneeling opening sequence you can perform without leaning forward."
  },
  {
    id: "knee-cut",
    category: "passing",
    title: "Understand knee cut passing",
    detail: "Win inside position, control the underhook/head line, clear the knee shield, and stabilize."
  },
  {
    id: "toreando",
    category: "passing",
    title: "Use a basic outside pass",
    detail: "Strip grips, move feet, control knees or ankles, turn the hips, and settle chest-to-chest."
  },
  {
    id: "guard-retention",
    category: "guard",
    title: "Recover guard when passed",
    detail: "Keep knees between you and your partner, pummel feet inside, and avoid flat hips."
  },
  {
    id: "closed-guard-attacks",
    category: "guard",
    title: "Attack from closed guard safely",
    detail: "Learn posture breaking, hip angle, cross-collar choke, armbar, triangle, and hip-bump sweep concepts."
  },
  {
    id: "half-guard",
    category: "guard",
    title: "Play simple half guard",
    detail: "Protect the crossface, fight for underhook or knee shield, and come up or recover full guard."
  },
  {
    id: "open-guard",
    category: "guard",
    title: "Use open guard grips and feet",
    detail: "Feet on hips/biceps, sleeve or wrist control, off-balancing, and guard retention before fancy sweeps."
  },
  {
    id: "butterfly",
    category: "guard",
    title: "Know butterfly guard posture",
    detail: "Sit up, stay connected with hooks, control an arm, and use elevation rather than leg strength."
  },
  {
    id: "sweep-basics",
    category: "guard",
    title: "Finish at least three basic sweeps",
    detail: "Scissor, hip-bump, flower/pendulum, sit-up single, or butterfly sweep with positional control after."
  },
  {
    id: "sub-safety",
    category: "safety",
    title: "Apply submissions slowly",
    detail: "Chokes and joint locks are controlled, progressive, and released immediately when a partner taps."
  },
  {
    id: "front-headlock",
    category: "escape",
    title: "Protect your neck in front headlock",
    detail: "Hands fight the choking arm, posture returns, and you know the basic guillotine danger signs."
  },
  {
    id: "breakfall",
    category: "standing",
    title: "Breakfall and stand safely",
    detail: "You can fall without posting an arm, stand in base, and hand-fight without panic."
  },
  {
    id: "takedown-entry",
    category: "standing",
    title: "Have one takedown or pull plan",
    detail: "A basic double, single, foot sweep, snap-down, or safe guard pull is enough if you understand the grips."
  },
  {
    id: "top-control",
    category: "passing",
    title: "Stabilize after passing",
    detail: "Chest pressure, head control, hip control, and three seconds of calm matter more than sprinting to submit."
  },
  {
    id: "mount-control",
    category: "passing",
    title: "Hold mount without floating",
    detail: "Knees pinch, feet hide, hands base, and you climb only after your partner's elbows open."
  },
  {
    id: "back-control",
    category: "passing",
    title: "Control the back safely",
    detail: "Seatbelt, hooks, head position, choking-arm patience, and awareness of partner taps."
  },
  {
    id: "points",
    category: "rules",
    title: "Know basic scoring logic",
    detail: "Takedown, sweep, guard pass, knee-on-belly, mount, back control, advantages, and penalties."
  },
  {
    id: "illegal",
    category: "rules",
    title: "Know common white belt illegal techniques",
    detail: "Rules vary, but you must ask before using leg locks, neck cranks, slams, spinal pressure, or jumping attacks."
  },
  {
    id: "training-notes",
    category: "safety",
    title: "Keep a short training notebook",
    detail: "Track one stuck position, one question, one win, and one next-class focus."
  },
  {
    id: "ask-questions",
    category: "safety",
    title: "Ask precise questions",
    detail: "Instead of 'what do I do?', ask 'where should my elbow be when they crossface me?'"
  },
  {
    id: "rolling-gears",
    category: "safety",
    title: "Roll at different gears",
    detail: "You can flow, positional spar, reset, and compete without every round becoming a survival sprint."
  },
  {
    id: "breathing",
    category: "escape",
    title: "Breathe under pressure",
    detail: "You can exhale, frame, and move even when someone is heavy on top."
  },
  {
    id: "grip-fighting",
    category: "guard",
    title: "Understand first grips",
    detail: "Sleeves, collars, wrists, head position, underhooks, and inside ties decide what happens next."
  },
  {
    id: "leg-pummeling",
    category: "guard",
    title: "Pummel legs back inside",
    detail: "Your feet and knees return between you and your partner before they settle the pass."
  },
  {
    id: "pass-sequence",
    category: "passing",
    title: "Chain two passes together",
    detail: "When one pass is blocked, you switch direction instead of forcing through frames."
  },
  {
    id: "escape-to-attack",
    category: "escape",
    title: "Turn escapes into top position",
    detail: "You recognize when an underhook, single-leg, or reversal is available during escapes."
  },
  {
    id: "leg-lock-awareness",
    category: "rules",
    title: "Recognize leg entanglement danger",
    detail: "Even if you do not attack legs, you know when knees are twisting and when to tap."
  },
  {
    id: "coach-language",
    category: "safety",
    title: "Speak your academy's language",
    detail: "You know how your coach names the main positions, grips, and safety rules."
  },
  {
    id: "drill-quality",
    category: "safety",
    title: "Be a good drilling partner",
    detail: "Give realistic reactions, keep tempo, protect your partner, and avoid surprise resistance."
  },
  {
    id: "competition-basics",
    category: "rules",
    title: "Understand tournament rhythm",
    detail: "Warm-up, weigh-in, uniform checks, referee commands, scoreboard, and mat-side coach instructions."
  },
  {
    id: "guard-choice",
    category: "guard",
    title: "Choose one A-game guard",
    detail: "Closed, half, butterfly, or open guard becomes your home base for learning, not your whole identity."
  },
  {
    id: "pass-choice",
    category: "passing",
    title: "Choose one A-game pass",
    detail: "Knee cut, over-under, body lock, or torreando gives you a default plan against resistance."
  },
  {
    id: "recovery",
    category: "safety",
    title: "Manage recovery like training",
    detail: "Sleep, hydration, progressive strength work, and injury honesty keep you on the mat."
  }
];

const guards = [
  {
    title: "Closed Guard",
    image: "assets/guards/closed-guard.svg",
    tags: ["beginner", "nogi", "gi"],
    recognize: "Their ankles lock behind your back and their hips control your posture.",
    goal: "Break your posture, climb the guard, create an angle, and attack chokes, armbars, triangles, or sweeps.",
    plan: "Posture first, elbows inside, control a hip or sleeve line, open the ankles standing or kneeling, then pass before they re-close.",
    danger: "One arm in, one arm out; head pulled down; hands posted on the mat; elbows drifting wide."
  },
  {
    title: "Half Guard",
    image: "assets/guards/half-guard.svg",
    tags: ["beginner", "nogi", "gi"],
    recognize: "They trap one of your legs while fighting for an underhook, knee shield, or deep half entry.",
    goal: "Keep you from flattening them, get to their side, come up on an underhook, sweep, or recover full guard.",
    plan: "Win the crossface and underhook, flatten their shoulders, free your knee line, then windshield-wiper or knee cut through.",
    danger: "Letting them sit up with an underhook; leaving your trapped knee low; posting a hand where they can roll you."
  },
  {
    title: "Knee Shield / Z Guard",
    image: "assets/guards/knee-shield.svg",
    tags: ["beginner", "open", "nogi", "gi"],
    recognize: "A shin frames across your torso while their bottom leg controls one of yours.",
    goal: "Keep distance, stop chest pressure, set up underhooks, frames, sweeps, or attacks on your lead arm.",
    plan: "Clear the top knee with hip pressure, windshield-wiper your trapped leg, pummel inside, or backstep when your coach teaches it.",
    danger: "Driving forward with your arm extended; letting their knee shield stay between your chest and hips."
  },
  {
    title: "Open Guard",
    image: "assets/guards/open-guard.svg",
    tags: ["beginner", "open", "nogi", "gi"],
    recognize: "Their legs are not locked, but feet, shins, hooks, or grips manage distance.",
    goal: "Off-balance you, insert stronger hooks, sweep, wrestle up, or enter specific guards.",
    plan: "Strip grips, control knees or ankles, keep posture, move around the feet, and settle chest-to-chest after passing.",
    danger: "Standing square and static; reaching down with both hands; letting both feet attach to hips or biceps."
  },
  {
    title: "Butterfly Guard",
    image: "assets/guards/butterfly-guard.svg",
    tags: ["beginner", "open", "nogi", "gi"],
    recognize: "They sit up with instep hooks inside your thighs and try to control an arm or your head.",
    goal: "Load your weight onto hooks, elevate, sweep, arm drag, snap down, or enter leg attacks in no-gi.",
    plan: "Flatten them, pummel your knees inside or step around, keep your head higher, and deny two-on-one arm control.",
    danger: "Driving straight in with weight on their hooks; letting your arm cross your centerline."
  },
  {
    title: "De La Riva Guard",
    image: "assets/guards/de-la-riva.svg",
    tags: ["open", "gi"],
    recognize: "One outside hook wraps your lead leg while they grip your sleeve, collar, ankle, or belt.",
    goal: "Turn your knee inward, off-balance you, expose your back, sweep, or transition to berimbolo-style attacks.",
    plan: "Break sleeve/collar grips, point your knee out, staple or clear the hook, then leg drag, backstep, or step out safely.",
    danger: "Letting your lead knee collapse inward; leaving the far sleeve controlled while you try to run away."
  },
  {
    title: "Spider / Lasso Guard",
    image: "assets/guards/spider-lasso.svg",
    tags: ["open", "gi"],
    recognize: "Sleeve grips connect to feet on biceps, with one leg sometimes wrapped around your arm as a lasso.",
    goal: "Stretch your posture, isolate arms, sweep, triangle, omoplata, or transition to collar-sleeve attacks.",
    plan: "Posture, step on or pin a leg line, circle hands to break sleeve tension, free one arm at a time, then pass around the legs.",
    danger: "Pulling straight back against sleeve grips; letting both arms be extended while your base narrows."
  },
  {
    title: "Single-Leg X / X Guard",
    image: "assets/guards/single-leg-x.svg",
    tags: ["open", "nogi", "gi"],
    recognize: "They are underneath you controlling one leg with feet on your hip, thigh, or far leg.",
    goal: "Elevate your hips, force a hop, sweep you backward, or enter ankle-lock style positions depending on rules.",
    plan: "Protect your knee line, remove the foot from your hip, turn your knee safe, peel hooks, and backstep or clear your leg before passing.",
    danger: "Twisting your own knee to escape; falling with your trapped leg exposed; ignoring legal/illegal leg lock rules."
  },
  {
    title: "Turtle",
    image: "assets/guards/turtle.svg",
    tags: ["beginner", "nogi", "gi"],
    recognize: "They are on elbows/knees or hands/knees with their neck hidden and elbows tight.",
    goal: "Recover guard, stand up, granby, catch a single, or wait for you to overcommit to back control.",
    plan: "Control hips and near shoulder, keep chest heavy without reaching, insert hooks only when safe, or spin behind and stabilize.",
    danger: "Putting both hands in front of their neck; leaning too far over the top; giving space for a sit-out or single-leg."
  }
];

const routines = [
  {
    area: "Wrists",
    title: "Grip-safe wrist prep",
    drills: [
      "Wrist circles and palm pulses: 60 seconds each direction",
      "Isometric flexion, extension, radial, and ulnar deviation: 3 x 10 seconds each",
      "Light pronation/supination with a hammer or small dumbbell: 2 x 12 each side"
    ],
    note: "Keep effort around 5/10. Wrists hate sudden heroic loading."
  },
  {
    area: "Fingers and grips",
    title: "Tendon-friendly grip work",
    drills: [
      "Towel squeeze holds: 3 x 20 seconds",
      "Rubber band finger opens: 2 x 20",
      "Dead hang or gi hang: 3 short sets, stop before grip form collapses"
    ],
    note: "Balance closing strength with finger opening work."
  },
  {
    area: "Shoulders",
    title: "Frame and post resilience",
    drills: [
      "Scapular push-ups: 2 x 12",
      "Band external rotations: 2 x 15 each side",
      "Wall slides or floor angels: 2 x 10 slow reps"
    ],
    note: "No grinding range. Strong shoulders still need calm frames."
  },
  {
    area: "Neck",
    title: "Choke-aware neck strength",
    drills: [
      "Gentle neck isometrics into your hand: front, back, left, right for 3 x 8 seconds",
      "Chin tucks on the floor: 2 x 10",
      "Slow controlled look-left/look-right mobility: 60 seconds"
    ],
    note: "Avoid neck bridges unless your coach specifically programs them."
  },
  {
    area: "Hips",
    title: "Guard retention engine",
    drills: [
      "90/90 hip switches: 2 x 8 each side",
      "Cossack squat to comfortable depth: 2 x 8 each side",
      "Glute bridge with three-second squeeze: 2 x 12"
    ],
    note: "Hips should rotate, not steal motion from your knees."
  },
  {
    area: "Knees",
    title: "Knee line insurance",
    drills: [
      "Spanish squat or wall sit: 3 x 20-40 seconds",
      "Step-downs from a low box: 2 x 8 each side",
      "Hamstring walkouts: 2 x 8 controlled reps"
    ],
    note: "Tap when the knee twists. Strength is not a license to gamble."
  },
  {
    area: "Ankles",
    title: "Base and passing feet",
    drills: [
      "Calf raises with slow lower: 3 x 12",
      "Tibialis raises against a wall: 2 x 15",
      "Single-leg balance with soft knee: 3 x 20 seconds each side"
    ],
    note: "Better ankles make standing passes and takedown practice less chaotic."
  },
  {
    area: "Core",
    title: "Escapes without panic",
    drills: [
      "Dead bug: 2 x 8 each side",
      "Side plank: 2 x 20-40 seconds each side",
      "Technical stand-up reps: 3 x 6 each side"
    ],
    note: "Train trunk control so your limbs do not flail under pressure."
  },
  {
    area: "Recovery",
    title: "Post-class reset",
    drills: [
      "Easy nasal breathing walk: 5-10 minutes",
      "Forearm, hip flexor, and lat relaxed stretching: 30 seconds each",
      "Note one sore area and one technical issue before leaving"
    ],
    note: "If pain changes your movement, tell your coach before rolling again."
  }
];

const state = {
  roadmapFilter: "all",
  roadmapQuery: "",
  guardFilter: "all",
  guardQuery: "",
  completed: new Set(JSON.parse(localStorage.getItem("bjj-roadmap-completed") || "[]"))
};

const roadmapList = document.querySelector("#roadmapList");
const guardGrid = document.querySelector("#guardGrid");
const routineGrid = document.querySelector("#routineGrid");
const readinessScore = document.querySelector("#readinessScore");
const readinessBar = document.querySelector("#readinessBar");
const roadmapSearch = document.querySelector("#roadmapSearch");
const guardSearch = document.querySelector("#guardSearch");
const resetProgress = document.querySelector("#resetProgress");
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#site-nav");

function saveProgress() {
  localStorage.setItem("bjj-roadmap-completed", JSON.stringify([...state.completed]));
}

function updateProgress() {
  const progress = Math.round((state.completed.size / roadmapItems.length) * 100);
  readinessScore.textContent = `${progress}%`;
  readinessBar.style.width = `${progress}%`;
}

function categoryLabel(category) {
  const labels = {
    safety: "Safety",
    escape: "Escapes",
    guard: "Guard",
    passing: "Passing",
    standing: "Standing",
    rules: "Rules"
  };
  return labels[category] || category;
}

function renderRoadmap() {
  const query = state.roadmapQuery.trim().toLowerCase();
  const filtered = roadmapItems.filter((item) => {
    const matchesFilter = state.roadmapFilter === "all" || item.category === state.roadmapFilter;
    const haystack = `${item.title} ${item.detail} ${item.category}`.toLowerCase();
    return matchesFilter && (!query || haystack.includes(query));
  });

  roadmapList.innerHTML = filtered.length
    ? filtered
        .map((item) => {
          const checked = state.completed.has(item.id);
          return `
            <label class="check-item ${checked ? "is-done" : ""}">
              <input type="checkbox" data-roadmap-id="${item.id}" ${checked ? "checked" : ""} />
              <span>
                <h3>${item.title}</h3>
                <p>${item.detail}</p>
                <span class="check-category">${categoryLabel(item.category)}</span>
              </span>
            </label>
          `;
        })
        .join("")
    : `<p class="empty-state">No roadmap items match that search yet.</p>`;
}

function renderGuards() {
  const query = state.guardQuery.trim().toLowerCase();
  const filtered = guards.filter((guard) => {
    const matchesFilter = state.guardFilter === "all" || guard.tags.includes(state.guardFilter);
    const haystack = `${guard.title} ${guard.recognize} ${guard.goal} ${guard.plan} ${guard.danger} ${guard.tags.join(" ")}`.toLowerCase();
    return matchesFilter && (!query || haystack.includes(query));
  });

  guardGrid.innerHTML = filtered.length
    ? filtered
        .map(
          (guard) => `
            <article class="guard-card">
              <figure>
                <img src="${guard.image}" alt="Schematic example image of ${guard.title}" loading="lazy" />
                <figcaption>Position recognition sketch: blue is the top player, white is the guard player.</figcaption>
              </figure>
              <div class="guard-card-content">
                <span class="tag">${guard.tags.join(" / ")}</span>
                <h3>${guard.title}</h3>
                <dl>
                  <div>
                    <dt>Recognize it</dt>
                    <dd>${guard.recognize}</dd>
                  </div>
                  <div>
                    <dt>Their goal</dt>
                    <dd>${guard.goal}</dd>
                  </div>
                  <div>
                    <dt>Your escape/pass plan</dt>
                    <dd>${guard.plan}</dd>
                  </div>
                  <div>
                    <dt>Danger signs</dt>
                    <dd>${guard.danger}</dd>
                  </div>
                </dl>
              </div>
            </article>
          `
        )
        .join("")
    : `<p class="empty-state">No guard cards match that search yet.</p>`;
}

function renderRoutines() {
  routineGrid.innerHTML = routines
    .map(
      (routine) => `
        <article class="routine-card">
          <span>${routine.area}</span>
          <h3>${routine.title}</h3>
          <ul>
            ${routine.drills.map((drill) => `<li>${drill}</li>`).join("")}
          </ul>
          <p class="routine-note">${routine.note}</p>
        </article>
      `
    )
    .join("");
}

document.addEventListener("change", (event) => {
  const checkbox = event.target.closest("[data-roadmap-id]");
  if (!checkbox) return;
  const id = checkbox.dataset.roadmapId;
  if (checkbox.checked) {
    state.completed.add(id);
  } else {
    state.completed.delete(id);
  }
  saveProgress();
  updateProgress();
  renderRoadmap();
});

document.querySelectorAll("[data-roadmap-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    state.roadmapFilter = button.dataset.roadmapFilter;
    document.querySelectorAll("[data-roadmap-filter]").forEach((item) => item.classList.toggle("is-active", item === button));
    renderRoadmap();
  });
});

document.querySelectorAll("[data-guard-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    state.guardFilter = button.dataset.guardFilter;
    document.querySelectorAll("[data-guard-filter]").forEach((item) => item.classList.toggle("is-active", item === button));
    renderGuards();
  });
});

roadmapSearch.addEventListener("input", (event) => {
  state.roadmapQuery = event.target.value;
  renderRoadmap();
});

guardSearch.addEventListener("input", (event) => {
  state.guardQuery = event.target.value;
  renderGuards();
});

resetProgress.addEventListener("click", () => {
  state.completed.clear();
  saveProgress();
  updateProgress();
  renderRoadmap();
});

navToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

renderRoadmap();
renderGuards();
renderRoutines();
updateProgress();
