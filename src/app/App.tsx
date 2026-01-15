import React, { useState, useEffect } from 'react';
import { ArrowLeft, Filter, CheckCircle2, Lock, Sparkles, BookOpen, AlertCircle, RefreshCw, LayoutTemplate, Smartphone, Globe, X, MapPin, Utensils, ArrowRight, Camera, ImagePlus, Star, Home, ChevronRight, ChevronLeft, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Textarea } from './components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./components/ui/card";
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { DishMapRegions } from './components/DishMapRegions';
const emptyStateImage = "/gemmy-home-reset.png"; // 你暂时没有 empty 图，先用 reset 顶上
const errorStateImage = "/gemmy-home-error.png";
const foodLoggerImage = "/gemmy-home-food-logger.png";
const dishCollectorImage = "/gemmy-home-dish-collector.png";
const tasteExplorerImage = "/gemmy-home-taste-explorer.png";

const chiliChaserImage = "/gemmy-dishmap-Chilli-Chaser.png"; // 先用这张当 Chili Chaser 图（之后你可以换成更合适的）
const dessertPieImage = "/gemmy-home-food-logger.png";       // 你还没导出 dessert/pie 图，先临时复用
const badge20LogImage = "/gemmy-home-dish-collector.png";    // 你还没导出 20 log 图，先临时复用

const unlockPopupImage1 = "/gemmy-home-unlocked-modal1.png";
const unlockPopupImage2 = "/gemmy-home-unlocked-modal2.png";
const unlockPopupImage3 = "/gemmy-home-unlocked-modal1.png"; // 你还没导出第3张，先复用
const unlockPopupStyle2 = "/gemmy-home-unlocked-modal2.png"; // 你还没导出 style2，先复用

const dishMapImage = "/gemmy-dishmap.png";
const dishbookImage = "/gemmy-home-dish-collector.png";      // 你还没导出 dishbook 图，先复用

// --- Assets ---

// --- Theme ---
const THEME = {
  bg: "bg-[#FDF6F0]",
  textPrimary: "text-[#5D4037]",
  textSecondary: "text-[#8D6E63]",
  accent: "bg-[#D96D49] hover:bg-[#BF5A38]",
  cardBg: "bg-[#FFF0E5]",
  cardWhite: "bg-white",
  border: "border-[#E6D0C3]",
};

// --- Translations ---
const TRANSLATIONS = {
  en: {
    headerTitle: "Gemmy Design Challenge",
    headerSubtitle: "Badge & Achievement System Analysis and Prototype",
    tabs: {
      analysis: "1. Competitive Analysis",
      flows: "2. Design Flows",
      prototype: "3. Prototype (All Dishes)"
    },
    analysis: {
      masterMatrix: "Master Comparison Matrix",
      dimensions: ["Dimension", "Duolingo (Learning)", "Keep (Fitness)", "Animal Restaurant (Casual Game)"],
      rows: [
        {
          title: "System Depth",
          c1: <><b>Two-layer system:</b> Achievements (long-term) + Monthly/Quest Badges (recurring challenges).<br/>Covers many learning behaviors; some achievements have tiers/levels/progression.<br/>Badges refresh by cycle, creating “collectible closure” over time.</>,
          c2: <><b>Core:</b> Challenge Badges/Medals.<br/>Time-bound challenges + Themed Series (Collabs/IP).<br/>Badges often presented as collectible sets with locked/grey placeholders (Collection Book structure).</>,
          c3: <><b>Massive Collection Book</b><br/>Core is not levels/challenges, but a massive catalog (Guests + Mementos). "???" silhouettes create natural long-term goals.<br/>Focus is on "Collection Management" experience.</>
        },
        {
          title: "Mechanics",
          c1: <><b>Achievements:</b> unlocked via specific behaviors/milestones (volume, repeated patterns, specific actions); some are tiered.<br/><b>Monthly/Quest Badges:</b> earned by completing cycle-based quests/tasks (task load may vary by user).<br/><b>Hearts:</b> mistakes consume hearts, acting as a quality gate that encourages careful learning.</>,
          c2: <><b>Unlock:</b> Clear rules (workouts/km) within time window.<br/><b>Scarcity:</b> "Miss it and it's gone."<br/><b>Physical:</b> Optional completion proof (redeem/buy medal after earning).</>,
          c3: <><b>"Blind Box" Reveal</b><br/>Unlocks via specific triggers (guests, events). Silhouettes make unlocks feel like opening a blind box (e.g., quirky guests like "Rich Kid").<br/><b>Low-friction loop:</b> Easy repetition shifts motivation to "just one more try".</>
        },
        {
          title: "User Motivation",
          c1: <><b>Behavior shaping + growth:</b> breaks learning into smaller goals with instant feedback and visible progress.<br/><b>Rarity/tiering</b> supports long-term pursuit and collection motivation.<br/><b>Leagues</b> create lightweight social tension via visibility/comparison (but can also create pressure/grinding).</>,
          c2: <><b>Collection Pull:</b> Collab themes feel like assets/peripherals.<br/><b>Ritual:</b> Completion → Trophy.<br/><b>Social:</b> Cohesive visuals for UGC.<br/><b>Tension:</b> Empty slots nudge completion without heavy pressure.</>,
          c3: <><b>Completionism & Curiosity</b><br/>Scale (e.g., 341/741) drives "I'm missing so much."<br/><b>Curiosity Gap:</b> "???" silhouettes create suspense.<br/><b>Low-burden:</b> Stays sticky via low barrier + small surprises even if "boring".</>
        },
        {
          title: "UX Integration",
          c1: <><b>Reward feedback</b> appears right after lesson completion (pop-ups/progress updates), strengthening the completion moment.<br/><b>Challenge entry points</b> show cycle goals and progress, nudging return behavior.<br/><b>Profile/achievement pages</b> allow review and display (cross-device inconsistency can weaken continuity).</>,
          c2: <><b>Hub:</b> Challenge pages show series, rules, and tracking.<br/><b>Feedback:</b> Strong unlock moment + share card.<br/><b>Display:</b> "Medal Wall/Cabinet" for earned vs locked badges.</>,
          c3: <><b>Collection Board</b><br/>The Book IS the goal dashboard. Visual grey slots/silhouettes constantly remind user of gaps.</>
        },
        {
          title: "Impact",
          c1: <><b>Recurring challenges</b> provide cycle-based reasons to return → supports retention and activity.<br/><b>Achievements</b> offer long-term goals → extends lifecycle.<br/><b>Leagues</b> boost engagement/DAU (risk: motivation shifts toward “learning for rank” rather than authentic learning).</>,
          c2: <><b>Retention:</b> Cycles drive return.<br/><b>Viral:</b> Visuals + Physical trophies drive strong UGC.<br/><b>Conversion:</b> Challenges drive plan participation + controlled monetization (collectibles).</>,
          c3: <><b>Retention & Activity</b><br/>Long-term collection + random surprises drive return.<br/>Low-friction loops encourage fragmented play.<br/><b>Sharing:</b> Rare unlocks are natural social currency.</>
        },
        {
          title: "Key Learnings",
          c1: <ul className="list-disc pl-4 space-y-1"><li><b>Cadence:</b> Weekly/Short cycles &gt; Monthly.</li><li><b>Avoid Fatigue:</b> Long progress bars (2/10) feel unattainable.</li><li><b>Safe Social:</b> Visibility without high-pressure grinding.</li></ul>,
          c2: <ul className="list-disc pl-4 space-y-1"><li><b>Collabs &gt; Levels:</b> Collectible sets drive engagement better than numeric leveling.</li><li><b>Empty Slots:</b> Low-pressure motivation if rules are clear.</li><li><b>Ethical Physical:</b> Tie to completion proof, keep optional.</li></ul>,
          c3: <ul className="list-disc pl-4 space-y-1"><li><b>Collection + Silhouette:</b> Drives retention even with low challenge.</li><li><b>Surprise:</b> Must balance "delight" vs "frustration".</li><li><b>Categories:</b> Break massive goals into manageable chunks.</li></ul>
        },
        {
          title: "My Unique Insights",
          c1: <><b>Cadence & Semantics</b><br/>Prefer weekly goals for better closure. Dislike long progress bars (2/10).<br/><br/><b>Identity:</b> "Persona" titles (e.g., <em>Early Riser</em>) engage me more than numeric levels or XP.</>,
          c2: <><b>Aesthetic Collection</b><br/>I love Keep's collab series—they turn functional rewards into emotional objects I <em>want</em> to own.<br/><br/><b>Gemmy Application:</b> "Menu Stamp" series driven by taste/story, unlocking via authentic notes.</>,
          c3: <><b>Collection & Reveal</b><br/>"Boring" gameplay but sticky due to "??? Silhouettes" and quirky characters (e.g. "Rich Kid").<br/><b>Gemmy Application:</b> Use "Taste Catalog" + lightweight surprises instead of streaks.</>
        },
        {
          title: "AI-Assisted Insights",
          c1: <><b>Fatigue Mitigation:</b> Capped stages and "trophy-per-step" to avoid perpetual chasing.<br/><br/><b>Quality Signals:</b> Tie unlocks to verifiable signals (notes/tags) vs grinding.<br/><br/><b>Naming:</b> Use Context/State-based names (<em>Brunch Believer</em>).</>,
          c2: <><b>Iterative Refinement</b><br/>Refined "Digital &to; Physical" concept:<br/>1. <b>Completion Proof:</b> Unlock digital first, then buy physical.<br/>2. <b>Anti-Frustration:</b> Duplicate conversion/pity mechanics.<br/>3. <b>Feasibility:</b> Batch shipping/Region limits.</>,
          c3: <><b>Distilled Mechanics</b><br/>1. <b>Collection Book:</b> Visible gaps as goals.<br/>2. <b>Mystery Reveal:</b> Curiosity gap.<br/>3. <b>Low-friction Loop:</b> Easy repetition.<br/><b>Advice:</b> Non-gambling design (authentic signals) with anti-frustration.</>
        },
        {
          title: "Tools & Prompts (ChatGPT)",
          c1: <div className="text-xs space-y-2">
            <p><b>Prompt 2 (Fatigue):</b> "Explain why long progress bars (e.g., 2/10) and ‘moving goalpost’ leveling can reduce motivation and completion satisfaction. Propose UX patterns that preserve closure (e.g., capped stages, trophy-per-step, ‘completed’ traces) while still enabling progression."</p>
            <p><b>Prompt 3 (Naming):</b> "Generate a naming system for a food app’s badges inspired by persona-style achievements (e.g., ‘Early Riser’, ‘Sleepwalker’). Create 3 naming categories (context-based, state-based, taste-signature) with examples, and pair each name with unlock conditions based on verifiable quality signals (specific taste notes, original tags + rationale, revisit comparisons, saves/trust signals)."</p>
            <div className="bg-[#FFF0E5] p-2 rounded border border-[#E6D0C3] mt-2">
              <p><b>AI Output (Naming Examples):</b></p>
              <ul className="list-disc pl-4 space-y-1 mt-1">
                <li><b>Context-based:</b> Brunch Believer (早午餐信徒), Midnight Noodles (深夜面条党)</li>
                <li><b>State-based:</b> Half-asleep Snack Hunter (半梦半醒觅食者), Rainy-day Comfort Seeker (雨天治愈系)</li>
                <li><b>Taste-signature:</b> Sour & Spicy Crew (酸辣派), Light-bite Guardian (清淡守护者)</li>
              </ul>
            </div>
          </div>,
          c2: <div className="text-xs space-y-2">
            <p><b>Prompt 1 (Physical Strategy):</b> "Refine my idea: ‘digital badge → optional fridge magnet/physical collectible’ for a fitness app. Make it ethical (no pay-to-win, no paid gacha). Propose user messaging and eligibility rules."</p>
            <p><b>Prompt 2 (Series System):</b> "Design a collectible series system with empty slots and anti-frustration mechanics (duplicate conversion, guarantee/pity, final ‘series complete’ trophy). Explain trade-offs and risks."</p>
            <p><b>Prompt 3 (Fulfillment):</b> "Propose a lightweight fulfillment plan for physical collectibles (print-on-demand, monthly batch shipping, region limitation). List constraints and how to communicate them in-product."</p>
          </div>,
          c3: <div className="text-xs space-y-2">
            <p><b>Prompt 1 (UX Analysis):</b> "Analyze Animal Restaurant’s collection book UX (silhouettes/unknown slots, categories, progress counts). Explain why it retains users even with low challenge."</p>
            <p><b>Prompt 2 (Mystery Reveal):</b> "Design a ‘mystery reveal’ collectible system that feels like a blind box but is non-gambling: define unlock rules, anti-frustration (duplicate conversion, guarantee), and ethical UX constraints."</p>
            <p><b>Prompt 3 (Translation):</b> "Translate the collection + reveal mechanics into a dish-first food logging app (Gemmy) that rewards authentic taste-building (no streaks/points). Propose 8 badge/sticker concepts and unlock signals."</p>
          </div>
        }
      ]
    },
    flows: {
      hybridStrategy: "The Hybrid Strategy",
      hybridSubtitle: "Moving beyond streaks and points to build a \"Dish-First Collection System\".",
      cards: [
        { title: "Structure", subtitle: "Inspired by Animal Restaurant", content: "The 'Collection Book'. Transform All Dishes into a visual catalog with silhouettes and empty slots to create a Curiosity Gap." },
        { title: "Visuals", subtitle: "Inspired by Keep", content: "Sticker Series. Themed sets (e.g., 'Street Food Series') that users want to display, functioning like a digital stamp album." },
        { title: "Semantics", subtitle: "Inspired by Duolingo", content: "Persona Titles. Shifting from numeric levels to Identity Narratives (e.g., 'Brunch Believer'). Rewards reflect who you are." }
      ],
      scenarios: "Design Scenarios",
      lite: {
        title: "The Authenticity Loop",
        desc: "Focus: Instant gratification for high-quality logging.",
        review: "/Review/Success",
        reviewItems: [
            <><strong>Action:</strong> Immediate pop-up upon submission.</>,
            <><strong>Reward:</strong> Unlocks a "Persona Title" or single "Sticker".</>,
            <><strong>Share:</strong> Generates a card with Sticker + Dish Name + Taste Quote.</>
        ],
        home: "Home Screen",
        homeItems: [
            <><strong>Widget:</strong> "Next Sticker: 1 more authentic review."</>,
            <><strong>Why:</strong> Avoids long progress bars (2/10) to reduce pressure.</>
        ]
      },
      heavy: {
        title: "The Ecosystem",
        desc: "Focus: Long-term retention, collection, and safe social comparison.",
        items: [
            <><strong>Categorized Books:</strong> Pages for Brunch, Late-night, Comfort Food.</>,
            <><strong>Series Sets:</strong> Seasonal themes (8-12 stickers) with "Series Complete" final reward.</>,
            <><strong>Persona Wall:</strong> Users display titles like "Spice Hunter" on profile.</>,
            <><strong>Anti-Frustration:</strong> Duplicates convert to shiny borders; Capped goals.</>
        ]
      },
      exp: {
        title: "The Phygital Bridge (Taste Tokens)",
        desc: "Focus: Tangible value and delight.",
        text: <>Authentic behaviors earn "Taste Tokens" which open "Sticker Capsules" (Blind Box with guarantees). Once unlocked, users qualify to purchase a physical <strong>Fridge Magnet</strong> of that dish.</>,
        note: "Ethical Design: No pay-to-win. Payment only for physical goods after earning."
      },
      annotations: "Figma Annotations (Ready to Copy)",
      annotationCards: [
        { title: "/Review/Success", decision: "Instant Reward for Authenticity", content: "Trigger a 'Persona Unlock' immediately after a log. Only triggered by meaningful data (notes/tags) to reinforce quality." },
        { title: "Home Screen", decision: "Low-Pressure Nudge", content: "A simple 'Next Reward' indicator. Prevents progress bar fatigue by showing only the immediate next step." },
        { title: "/Collection/AllDishes", decision: "The Sticker Book Metaphor", content: "Transforms list view into a visual catalog with silhouettes. Utilizes Curiosity Gap to drive logs without push notifications." }
      ]
    },
    prototype: {
      emptyState: "Empty State",
      errorState: "Error State",
      note: <>This prototype demonstrates the <strong>Lite Version</strong> integration.<br/>Note the "Stickerbook" teaser card designed to convert friction into anticipation.</>,
      mobile: {
        title: "All dishes",
        emptyTitle: "No dishes yet",
        recentLogs: "Recent logs",
        emptyDesc: "Start your map with one dish and one honest note.",
        logButton: "Log your first dish",
        logButtonAnother: "Log another dish",
        errorTitle: "Kitchen's taking a moment",
        errorDesc: "We couldn't load your dishes right now. Try again – your dish map will be back in a bit.",
        tryAgain: "Try again",
        stickerTitle: "Milestone",
        stickerDescEmpty: "Unlock your first stamp with your first log.",
        stickerDescError: "Your stickerbook is waiting – stamp it with your next dish.",
        browse: "Browse community picks",
        drafts: "View drafts",
        offline: "Offline logs"
      }
    },
    badges: {
      miniFoodChronicler: { name: "Food Logger", desc: "Milestone: Recorded your first dish" },
      dishCollector: { name: "Dish Collector", desc: "Milestone: Recorded 5 dishes" },
      tastingWanderer: { name: "Taste Explorer", desc: "Milestone: Recorded 10 dishes" },
      flavorMaster: { name: "Flavor Master", desc: "Milestone: Recorded 20 dishes" },
      spicyWarrior: { name: "Spicy Warrior", desc: "Persona: Can handle the heat!", descProfile: "Taste Profile: >40% Spicy dishes recently", unlock: "Logged 4+ spicy dishes in last 10 logs" },
      sugarHunter: { name: "Sugar Hunter", desc: "Persona: Sweet tooth detected", descProfile: "Taste Profile: Sweet tooth detected", unlock: "Logged 4+ sweet dishes in last 10 logs" },
      noodleFaction: { name: "Noodle Faction", desc: "Persona: Comfort food is your vibe.", unlock: "Logged 3+ noodle dishes" },
      afterDarkDiner: { name: "After-Dark Diner", desc: "Ritual: 3+ late night logs recently", unlock: "Logged 3+ dishes between 10PM-3AM" },
      hiddenGemHunter: { name: "Hidden Gem Hunter", desc: "Explorer: Visited 6+ new places recently", unlock: "Visited 6+ new places in last 10 logs" },
      comfortBowl: { name: "Comfort Bowl", desc: "Mood: Seeking comfort food", unlock: "Logged 3+ comfort meals recently" },
      brunchBeliever: { name: "Brunch Believer", desc: "Logs often between 10am-2pm" },
      midnightNoodles: { name: "Midnight Noodles", desc: "Late night cravings satisfied" },
      rainyDayComfort: { name: "Rainy-day Comfort", desc: "Comfort food on rainy days" },
      sourSpicyCrew: { title: "Sour & Spicy Crew", subtitle: "You love the kick of heat!" },
      lightBiteGuardian: { title: "Light-bite Guardian", subtitle: "You prefer delicate, balanced flavors." },
      chiliChaser: { name: "Chili Chaser", desc: "Taste Profile: >40% Spicy dishes recently", unlock: "Logged 4+ spicy dishes in last 10 logs" },
      dessertPie: { name: "Dessert Pie", desc: "Taste Profile: Sweet tooth detected", unlock: "Logged 4+ sweet dishes in last 10 logs" }
    },
    ui: {
      milestones: "Milestones",
      records: "Records",
      forYou: "Persona System",
      tasteProfile: "Taste Profile",
      tasteProfileDesc: "Explore your flavor story",
      habits: "Habits",
      habitsDesc: "Discover your dining patterns",
      habitsLocked: "Log 7 dishes to unlock",
      exploration: "Exploration",
      explorationDesc: "Track your culinary adventures",
      explorationLocked: "Visit 5 new places to unlock",
      mood: "Mood",
      moodDesc: "Connect food with feelings",
      moodLocked: "Record 3 special moments to unlock",
      explorer: "Explorer",
      unlockCondition: "Unlock Condition"
    }
  },
  zh: {
    headerTitle: "Gemmy 设计挑战赛",
    headerSubtitle: "徽章与成就体系分析及原型",
    /*
    headerSubtitle: "徽章与就体系分析及原型",
    */
    tabs: {
      analysis: "1. 竞品分析",
      flows: "2. 设计流程",
      prototype: "3. 原型 (所有菜品)"
    },
    analysis: {
      masterMatrix: "竞对比矩",
      dimensions: ["维度", "Duolingo (语言学习)", "Keep (运动健身)", "动物餐厅 (休闲游戏)"],
      rows: [
        {
          title: "系统深度",
          c1: <><b>双层体系：</b> 成就（长期）+ 月度/任务徽章（周期性挑战）。<br/>覆盖多种学习行为；部分成就有层级/进阶。<br/>徽章按周期刷新，随时间创造“收集闭环”。</>,
          c2: <><b>核心：</b> 挑战徽章/勋章。<br/>限时挑战 + 主题系列（联名/IP/节日）。<br/>徽章往往成套呈现，有“未获得灰色位”形成收藏册结构。</>,
          c3: <><b>超大规模图鉴</b><br/>核心不是关卡，是超大规模图鉴（客人+纪念物）。“???”剪影天然形成长期目标。<br/>强化“图鉴管理”体验。</>
        },
        {
          title: "核心机制",
          c1: <><b>成就：</b> 通过特定行为/里程碑解锁（数量、重复模式、特定动作）；部分分层级。<br/><b>月度/任务徽章：</b> 通过完成周期性任务获得（任务量因人而异）。</>,
          c2: <><b>解锁：</b> 指定周期内完成训练/里程碑（规则清晰）。<br/><b>限时：</b> “错过就没了”的紧迫感。<br/><b>实体化：</b> 达成后可兑换/购买实体奖牌（完成证明）。</>,
          c3: <><b>“盲盒式”揭晓</b><br/>通过持续经营与触发条件（客人、事件）解锁。剪影让解锁像开盲盒（如“富二代”是惊喜内容）。<br/><b>低摩擦循环：</b> 轻量、重复成本低，动力转移到“再试一次”。</>
        },
        {
          title: "用户动机",
          c1: <><b>行为塑造 + 成长：</b> 将学习分解为带有即时反馈和可见进度的小目标。<br/><b>稀有度/层级</b> 支持长期追求和收集动力。<br/><b>联赛</b> 通过可见性/比较制造轻量级社交张力（但也可能产生压力/刷分）。</>,
          c2: <><b>收藏欲：</b> 联名主题让徽章像“可收藏资产”。<br/><b>仪式感：</b> 完成挑战→获得“证明/战利品”。<br/><b>社交货币：</b> 视觉统一，易于 UGC 晒图。<br/><b>张力：</b> 空位驱动补齐，但不强迫。</>,
          c3: <><b>收藏癖与好奇心</b><br/>341/741 的规模产生“还差很多”的动力。<br/><b>好奇心缺口：</b> “???”剪影制造悬念。<br/><b>轻负担：</b> 低门槛 + 小惊喜维持留存。</>
        },
        {
          title: "UX 整合",
          c1: <><b>奖励反馈</b> 在课程完成后立即出现（弹窗/进度更新），强化完成时刻。<br/><b>挑战入口</b> 显示周期目标和进度，助推回归行为。<br/><b>个人资料/成就页</b> 允许回顾和展示（跨设备不一致可能会削弱连续性）。</>,
          c2: <><b>挑战入口：</b> 集中展示系列、规则与进度。<br/><b>强反馈：</b> 达成后点亮徽章 + 生成分享卡。<br/><b>陈列：</b> “勋章墙”展示已获得与灰色未获得。</>,
          c3: <><b>图鉴入口</b><br/>即“目标看板”。灰位/剪影在视觉上持续提醒“还有很多没拿到”。</>
        },
        {
          title: "影响",
          c1: <><b>周期性挑战</b> 提供基于周期的回归理由 → 支持留存和活跃度。<br/><b>成就</b> 提供长期目标 → 延长生命周期。<br/><b>联赛</b> 提升参与度/DAU（风险：动机转向“为排名而学”而非真实学习）。</>,
          c2: <><b>留存/活跃：</b> 周期性系列循环提供回访理由。<br/><b>分享增长：</b> 视觉统一 + 实体奖牌驱动强 UGC。<br/><b>转化：</b> 挑战带动训练计划；联名周边形成温和商业化。</>,
          c3: <><b>留存与活跃</b><br/>长期收集目标 + 惊喜提供回访理由。<br/>低摩擦循环形成“碎片时间”习惯。<br/><b>分享：</b> 晒稀有解锁是天然素材。</>
        },
        {
          title: "Gemmy 的关键启示",
          c1: <ul className="list-disc pl-4 space-y-1"><li><b>节奏：</b> 周/短周期 &gt; 月度。</li><li><b>避免疲劳：</b> 漫长的进度条 (2/10) 令人沮丧。</li><li><b>安全社交：</b> 可见性有效，但拒绝高压刷分。</li></ul>,
          c2: <ul className="list-disc pl-4 space-y-1"><li><b>联名 &gt; 数字：</b> 系列收藏比单纯数字等级更能驱动长期参与。</li><li><b>低压空位：</b> “未获得灰色位”制造张力但不强迫。</li><li><b>克制体化：</b> 绑定“完成证明”并保持可选，避免变成卖周边。</li></ul>,
          c3: <ul className="list-disc pl-4 space-y-1"><li><b>图鉴+剪影：</b> 强驱动，无需高难度挑战。</li><li><b>盲盒感：</b> “惊喜但不挫败”。</li><li><b>分类：</b> 把大目标拆成小分类降低压力。</li></ul>
        },
        {
          title: "我的独特洞察",
          c1: <><b>节奏与语义</b><br/>更喜欢周目标（闭环感）。讨厌长进度条（2/10）。<br/><br/><b>身份：</b> “人设”称号（如：<em>早起鸟</em>）比数字等级或 XP 更有共鸣。</>,
          c2: <><b>美学收藏</b><br/>我最喜欢 Keep 的联名系列——它把功能奖励变成了审美一致的、我<em>愿意</em>拥有和展示的收藏品。<br/><br/><b>Gemmy 启发：</b> 用审美与故事驱动分享的“菜单印章”系列。</>,
          c3: <><b>收集与揭晓</b><br/>游戏虽“无聊”，但靠“收集与揭晓”留人。最吸引点是永远有“???”剪影和有梗客人（如“富二代”）。<br/><b>Gemmy 启发：</b> 用“口味图鉴”+轻量惊喜替代连胜。</>
        },
        {
          title: "AI 辅助洞察",
          c1: <><b>缓解疲劳：</b> 封顶阶段和“每步一奖杯”避免追逐感。<br/><br/><b>质量信号：</b> 奖励绑定可验证的信号（笔记/标签）而非刷分。<br/><br/><b>命名：</b> 使用场景/状态命名（<em>早午餐信徒</em>）。</>,
          c2: <><b>虚实结合迭代</b><br/>AI 完善了“数字→实体”路径：<br/>1. <b>完成证明：</b> 先解锁数字，再有资格买实体。<br/>2. <b>防挫败：</b> 重复转化与保底机制。<br/>3. <b>可行性：</b> 按需生产或批量发货。</>,
          c3: <><b>收敛机制</b><br/>1. <b>图鉴驱动：</b> 剪影作为看板。<br/>2. <b>未知揭晓：</b> 好奇心缺口。<br/>3. <b>低摩擦循环：</b> 小成本换惊喜。<br/><b>建议：</b> 非赌博化设计（真实信号触发），防挫败。</>
        },
        {
          title: "工具与提示词 (ChatGPT)",
          c1: <div className="text-xs space-y-2">
            <p><b>提示词 2 (疲劳):</b> "Explain why long progress bars (e.g., 2/10) and ‘moving goalpost’ leveling can reduce motivation and completion satisfaction. Propose UX patterns that preserve closure (e.g., capped stages, trophy-per-step, ‘completed’ traces) while still enabling progression."</p>
            <p><b>提示词 3 (命名):</b> "Generate a naming system for a food app’s badges inspired by persona-style achievements (e.g., ‘Early Riser’, ‘Sleepwalker’). Create 3 naming categories (context-based, state-based, taste-signature) with examples, and pair each name with unlock conditions based on verifiable quality signals (specific taste notes, original tags + rationale, revisit comparisons, saves/trust signals)."</p>
            <div className="bg-[#FFF0E5] p-2 rounded border border-[#E6D0C3] mt-2">
              <p><b>AI 输出 (命名示例):</b></p>
              <ul className="list-disc pl-4 space-y-1 mt-1">
                <li><b>情境型:</b> Brunch Believer (早午餐信徒), Midnight Noodles (深夜面条党)</li>
                <li><b>状态型:</b> Half-asleep Snack Hunter (半梦半醒觅食者), Rainy-day Comfort Seeker (雨天治愈系)</li>
                <li><b>风格/口味签名型:</b> Sour & Spicy Crew (酸辣派), Light-bite Guardian (清淡守护者)</li>
              </ul>
            </div>
          </div>,
          c2: <div className="text-xs space-y-2">
            <p><b>提示词 1 (实体策略):</b> "Refine my idea: ‘digital badge → optional fridge magnet/physical collectible’ for a fitness app. Make it ethical (no pay-to-win, no paid gacha). Propose user messaging and eligibility rules."</p>
            <p><b>提示词 2 (系列体系):</b> "Design a collectible series system with empty slots and anti-frustration mechanics (duplicate conversion, guarantee/pity, final ‘series complete’ trophy). Explain trade-offs and risks."</p>
            <p><b>提示词 3 (履约方案):</b> "Propose a lightweight fulfillment plan for physical collectibles (print-on-demand, monthly batch shipping, region limitation). List constraints and how to communicate them in-product."</p>
          </div>,
          c3: <div className="text-xs space-y-2">
            <p><b>提示词 1 (UX 分析):</b> "Analyze Animal Restaurant’s collection book UX (silhouettes/unknown slots, categories, progress counts). Explain why it retains users even with low challenge."</p>
            <p><b>提示词 2 (揭晓机制):</b> "Design a ‘mystery reveal’ collectible system that feels like a blind box but is non-gambling: define unlock rules, anti-frustration (duplicate conversion, guarantee), and ethical UX constraints."</p>
            <p><b>提示词 3 (迁移翻译):</b> "Translate the collection + reveal mechanics into a dish-first food logging app (Gemmy) that rewards authentic taste-building (no streaks/points). Propose 8 badge/sticker concepts and unlock signals."</p>
          </div>
        }
      ]
    },
    flows: {
      hybridStrategy: "混合策略",
      hybridSubtitle: "超越连胜与积分，构建“以菜品为核心的收集体系”。",
      cards: [
        { title: "结构", subtitle: "灵感来源：动物餐厅", content: "“图鉴目录”。将“所有菜品”转化为带有剪影和空槽的视觉目录，创造“好奇心缺口”。" },
        { title: "视觉", subtitle: "灵感来源：Keep", content: "贴纸系列。用户想要展示的主题套组 (如：“街头美食系列”)，功能类似于数字集邮册。" },
        { title: "语义", subtitle: "灵感来源：Duolingo", content: "人设称号。从数字等级转向身份叙事 (如：“早午餐信徒”)。奖励反映你是谁。" }
      ],
      scenarios: "设计场景",
      lite: {
        title: "真实性闭环",
        desc: "核心：针对高质量记录的即时满足。",
        review: "/评价/成功",
        reviewItems: [
            <><strong>动作:</strong> 提交后立即弹窗。</>,
            <><strong>奖励:</strong> 解锁“人设称号”或单个“贴纸”。</>,
            <><strong>分享:</strong> 生成包含 贴纸 + 菜名 + 味道金句 的卡片。</>
        ],
        home: "主屏幕",
        homeItems: [
            <><strong>小组件:</strong> “下一张贴纸：再来 1 条真实评价。”</>,
            <><strong>原因:</strong> 避免长进度条 (2/10) 带来的压力。</>
        ]
      },
      heavy: {
        title: "生态系统",
        desc: "核心：长期留存、收集与安全的社交比较。",
        items: [
            <><strong>分类图鉴:</strong> 早午餐、深夜食堂、治愈系美食专属页。</>,
            <><strong>系列套组:</strong> 季节性主题 (8-12 张贴纸)，集齐获得“系列完成”终极奖励。</>,
            <><strong>人设墙:</strong> 用户在个人资料页展示如“寻味猎人”等称号。</>,
            <><strong>防挫败:</strong> 重复获������转化���闪亮边框；��定目标上限。</>
        ]
      },
      exp: {
        title: "虚实结合 (味觉代币)",
        desc: "核心：有形价值与惊喜。",
        text: <>真实行为赚取“味觉代币”，用于开启“贴纸胶囊” (有保底的盲盒)。一旦解锁，用户即有资格购买该菜品的实体<strong>冰箱贴</strong>。</>,
        note: "道德设计：拒绝付费致胜。仅在通过努力获得资格后才涉及实体商品付费。"
      },
      annotations: "Figma 标注 (可复制)",
      annotationCards: [
        { title: "/评价/成功", decision: "真实性的即时奖励", content: "记录后立即触发“人设解锁”。仅由有意义的数据 (记/标) 触，以强�������量��������" },
        { title: "主屏", decision: "低压力助推", content: "简单的“下一项奖励”指示器。通过只显示紧接的下一步来防止进度条疲劳。" },
        { title: "/收集/所有菜品", decision: "贴纸簿隐喻", content: "将列表视图转化为带有剪影的觉目录。利用好奇心缺口驱动记录，而非推送通知。" }
      ]
    },
    prototype: {
      emptyState: "空状态",
      errorState: "错误状态",
      note: <>此原型展示了 <strong>Lite 版</strong> 的集成。<br/>注意“纸簿”预告卡，旨在将阻力转化为期待。</>,
      mobile: {
        title: "所有菜品",
        emptyTitle: "暂无菜品",
        recentLogs: "近期记录",
        emptyDesc: "用一道菜和一条真实笔记开启你的地图。",
        logButton: "记录第一道菜",
        logButtonAnother: "再记一道",
        errorTitle: "厨房正忙",
        errorDesc: "暂时无法加载菜品。请稍后再试，你的美食地图很快回来。",
        tryAgain: "重试",
        stickerTitle: "Milestone",
        stickerDescEmpty: "记录第一道菜以解锁首枚印章。",
        stickerDescError: "你的贴纸簿在等你——下一道菜就能盖章。",
        browse: "浏览社区精选",
        drafts: "查看草稿",
        offline: "离线记录"
      }
    },
    badges: {
      miniFoodChronicler: { name: "Food Logger", desc: "里程碑：记录了你的第一道��" },
      dishCollector: { name: "Dish Collector", desc: "里程碑：记录了5道菜" },
      tastingWanderer: { name: "Taste Explorer", desc: "里程碑：记录了10道菜" },
      flavorMaster: { name: "风味大师", desc: "里程碑：记录了20道菜" },
      spicyWarrior: { name: "嗜辣追味者", desc: "人设：无辣不欢！", descProfile: "口味画像：近期 >40% 是辣味菜肴", unlock: "最近10条记录中有4+道辣菜" },
      sugarHunter: { name: "寻糖猎人", desc: "人设：发现甜食爱好者", descProfile: "口味画像：甜食爱好者", unlock: "最近10条记录中有4+道甜品" },
      noodleFaction: { name: "面条帮", desc: "人设：你是碳水星人。", unlock: "记录了3+碗面条" },
      afterDarkDiner: { name: "深夜食记官", desc: "仪式感：近期常在深夜记录", unlock: "22:00-03:00 间记录了3+道菜" },
      hiddenGemHunter: { name: "宝藏探店家", desc: "探索：近期打卡了6+新店", unlock: "最近10条记录中访问了6+新地点" },
      comfortBowl: { name: "治愈系食客", desc: "心情：寻求治愈食物", unlock: "近期记录了3+次治愈系用餐" },
      brunchBeliever: { name: "早午餐信徒", desc: "常在 10am-2pm 间记录" },
      midnightNoodles: { name: "深夜面条党", desc: "满足深夜的口腹之欲" },
      rainyDayComfort: { name: "雨天治愈系", desc: "雨天偏爱舒适食物" },
      sourSpicyCrew: { title: "���辣派", subtitle: "你喜欢味蕾的刺激！" },
      lightBiteGuardian: { title: "清淡守护者", subtitle: "你偏爱细腻平衡的风味。" },
      chiliChaser: { name: "嗜辣追味者", desc: "口味画像：近期 >40% 是辣味菜肴", unlock: "最近10条记录中有4+道辣菜" },
      dessertPie: { name: "甜点派", desc: "口味画像：发现甜食爱好者", unlock: "最近10条记录中有4+道甜品" }
    },
    ui: {
      milestones: "里程碑",
      records: "条记录",
      forYou: "Persona System",
      tasteProfile: "口味画像",
      tasteProfileDesc: "探索你的风味故事",
      habits: "用餐习惯",
      habitsDesc: "发现你的饮食模式",
      habitsLocked: "记录 7 道菜解锁",
      exploration: "探索足迹",
      explorationDesc: "追踪你的美食冒险",
      explorationLocked: "访问 5 个新地方解锁",
      mood: "心情记录",
      moodDesc: "连接美食与情感",
      moodLocked: "记录 3 次特殊时刻解锁",
      explorer: "探索足迹",
      unlockCondition: "解锁条件"
    }
  }
};

type Language = 'en' | 'zh';

// --- Main App Component ---
export default function App() {
  const [lang, setLang] = useState<Language>('zh'); 
  const t = TRANSLATIONS[lang];

  const toggleLang = () => setLang(prev => prev === 'en' ? 'zh' : 'en');

  return (
    <div className="min-h-screen bg-neutral-50 p-4 md:p-8 font-sans text-slate-800">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col gap-4">
             <h1 className="text-3xl font-serif font-bold text-[#5D4037]">{lang === 'en' ? 'Prototype Gallery' : '原型展示'}</h1>
          </div>
          <Button variant="outline" onClick={toggleLang} className="flex gap-2 items-center border-[#E6D0C3] text-[#5D4037] hover:bg-[#FDF6F0]">
            <Globe size={16} />
            {lang === 'en' ? '中文' : 'English'}
          </Button>
        </header>

        <PrototypePage t={t.prototype} badges={t.badges} ui={t.ui} />
      </div>
    </div>
  );
}

// --- Page Components ---





// --- Types ---

type BadgeType = 'milestone' | 'persona';

interface Badge {
  id: string;
  name: string;
  type: BadgeType;
  icon: React.ReactNode;
  description: string; // "First Log" or "Logged 3 spicy dishes"
  color: string;
  category?: 'taste' | 'habit' | 'explorer' | 'mood';
  unlockCondition?: string;
}

// Simulated Log Entry Type
interface LogEntry {
  tags: string[];
  date: Date; // For time-based habits
  isNewPlace: boolean; // For explorer
  mood?: 'comfort' | 'celebration' | 'neutral'; // For mood
}

function PrototypePage({ t, badges, ui }: { t: any, badges: any, ui: any }) {
    const [viewState, setViewState] = useState<'empty' | 'error' | 'upload' | 'badges' | 'unlock_detail'>('empty');
    const [activeTab, setActiveTab] = useState<'collection' | 'profile'>('collection');
    const [showUnlockModal, setShowUnlockModal] = useState(false);
    const [unlockModalStyle, setUnlockModalStyle] = useState<'style1' | 'style2'>('style1');
    const [unlockPopupNote, setUnlockPopupNote] = useState<string | undefined>(undefined);
    const [showToast, setShowToast] = useState(false);
    const [showSheet, setShowSheet] = useState(false);
    
    // Simulation State
    // Default to 10 logs to show the "Unlocked" Taste Profile immediately as requested
    const [logCount, setLogCount] = useState(0);
    const [hasEverLogged, setHasEverLogged] = useState(false);
    const [unlockedBadge, setUnlockedBadge] = useState<Badge | null>(null);
    const [lastLogTags, setLastLogTags] = useState<string[]>([]);
    
    // Store full log history for personalized logic
    const [logs, setLogs] = useState<LogEntry[]>([]);
    
    // New State: Claimed Badges (Array of badge IDs)
    // Pre-claim some badges so the profile isn't empty
    const [claimedBadges, setClaimedBadges] = useState<string[]>([]);
    
    // New State: Taste Profile Detail View
    const [showTasteProfileDetail, setShowTasteProfileDetail] = useState(false);
    
    // New State: Track statistics for unlocking map regions
    const [mapStats, setMapStats] = useState({
        totalLogs: 0,
        newPlacesVisited: 0,
        specialMoodsRecorded: 0
    });

    // Handle claiming a badge
    const handleClaimBadge = (id: string) => {
        if (!claimedBadges.includes(id)) {
            setClaimedBadges([...claimedBadges, id]);
            // Optional: Show celebration here
        }
    };

    // Initial click on "Log Dish" (Empty State -> Upload Page)
    const handleStartLog = () => {
       setViewState('upload');
    };

    // Click "Save" on Upload Page
    const handleFinishLog = (tags: string[], extraData: { isNewPlace: boolean; timeType: 'now' | 'late' | 'brunch'; mood: 'neutral' | 'comfort' | 'celebration' } = { isNewPlace: false, timeType: 'now', mood: 'neutral' }) => {
        setViewState('empty'); // Go back to empty (or populated list in real app)
        setLastLogTags(tags);
        
        // --- Create Log Entry ---
        const newLog: LogEntry = {
            tags,
            isNewPlace: extraData.isNewPlace,
            mood: extraData.mood,
            date: new Date() // In a real app this would be actual time
        };
        
        // Simulate time based on user selection for prototype
        if (extraData.timeType === 'late') {
            newLog.date.setHours(23, 0, 0, 0);
        } else if (extraData.timeType === 'brunch') {
            newLog.date.setHours(11, 0, 0, 0); // Sunday Brunch
            // Force it to be Sunday for simulation
             const d = new Date();
             const day = d.getDay();
             const diff = d.getDate() - day; // adjust when day is sunday
             newLog.date.setDate(diff); // Set to prev sunday
        }

        const newLogs = [...logs, newLog];
        setLogs(newLogs);
        
        // --- Update Map Stats ---
        const updatedMapStats = {
            totalLogs: newLogs.length,
            newPlacesVisited: mapStats.newPlacesVisited + (extraData.isNewPlace ? 1 : 0),
            specialMoodsRecorded: mapStats.specialMoodsRecorded + (extraData.mood !== 'neutral' ? 1 : 0)
        };
        setMapStats(updatedMapStats);
        
        // --- Badge Logic Simulation ---
        let newBadge: Badge | null = null;
        const currentCount = logCount + 1; // Count after this save
        setLogCount(currentCount);
        setHasEverLogged(true);

        // Logic 1: First Log (Milestone - Type B)
        if (currentCount === 1) {
            newBadge = {
                id: 'badge_1',
                name: badges?.miniFoodChronicler?.name || 'Food Logger', 
                type: 'milestone',
                icon: (
                    <div className="w-full h-full relative overflow-hidden rounded-lg">
                        <ImageWithFallback 
                            src={foodLoggerImage} 
                            alt="Food Logger"
                            className="w-full h-full object-cover"
                        />
                    </div>
                ),
                description: badges?.miniFoodChronicler?.desc || 'Milestone: Recorded your first dish',
                color: '#D96D49'
            };
        }
        // Logic 2: Milestone 5
        else if (currentCount === 5) {
             newBadge = {
                id: 'badge_5',
                name: badges?.dishCollector?.name || 'Dish Collector', 
                type: 'milestone',
                icon: (
                    <div className="w-full h-full relative overflow-hidden rounded-lg">
                        <ImageWithFallback 
                            src={dishCollectorImage} 
                            alt="Dish Collector"
                            className="w-full h-full object-cover"
                        />
                    </div>
                ),
                description: badges?.dishCollector?.desc || 'Milestone: Recorded 5 dishes',
                color: '#F9A825'
            };
        }
        // Logic 3: Milestone 10 (Tasting Wanderer)
        else if (currentCount === 10) {
             newBadge = {
                id: 'badge_10',
                name: badges?.tastingWanderer?.name || 'Taste Explorer', 
                type: 'milestone',
                icon: (
                    <div className="w-full h-full relative overflow-hidden rounded-lg">
                        <ImageWithFallback 
                            src={tasteExplorerImage} 
                            alt="Taste Explorer"
                            className="w-full h-full object-cover"
                        />
                    </div>
                ),
                description: badges?.tastingWanderer?.desc || 'Milestone: Recorded 10 dishes',
                color: '#43A047'
            };
        }
        // Logic 4: Personalized Badges (Starts at 12, then every 3 logs: 15, 18, 21...)
        else if (currentCount >= 12 && (currentCount - 12) % 3 === 0) {
             // Analyze last 10 logs for patterns
             const recentLogs = newLogs.slice(-10);
             
             // 1. TASTE ANALYSIS
             const spicyCount = recentLogs.filter(l => l.tags.includes('Spicy')).length;
             const sweetCount = recentLogs.filter(l => l.tags.includes('Sweet') || l.tags.includes('Dessert')).length;
             
             // 2. HABIT ANALYSIS
             const lateNightCount = recentLogs.filter(l => {
                 const h = l.date.getHours();
                 return h >= 22 || h <= 3;
             }).length;
             
             // 3. EXPLORER ANALYSIS
             const newPlaceCount = recentLogs.filter(l => l.isNewPlace).length;

             // Prioritize unlocking based on counts (Simple greedy approach for prototype)
             
             if (spicyCount >= 4 && !claimedBadges.includes('taste_spicy')) {
                 newBadge = {
                     id: 'taste_spicy',
                     name: badges?.chiliChaser?.name || 'Chili Chaser',
                     type: 'persona',
                     category: 'taste',
                     icon: (
                         <div className="w-full h-full relative overflow-hidden rounded-lg">
                             <ImageWithFallback 
                                 src={chiliChaserImage} 
                                 alt="Chili Chaser"
                                 className="w-full h-full object-cover"
                             />
                         </div>
                     ),
                     description: badges?.chiliChaser?.desc || 'Taste Profile: >40% Spicy dishes recently',
                     color: '#E53935',
                     unlockCondition: badges?.chiliChaser?.unlock || 'Logged 4+ spicy dishes in last 10 logs'
                 };
             } else if (sweetCount >= 4 && !claimedBadges.includes('taste_sweet')) {
                 newBadge = {
                     id: 'taste_sweet',
                     name: badges?.sugarHunter?.name || 'Sugar Hunter',
                     type: 'persona',
                     category: 'taste',
                     icon: <span className="text-2xl">🍬</span>,
                     description: badges?.sugarHunter?.desc || 'Taste Profile: Sweet tooth detected',
                     color: '#EC407A',
                     unlockCondition: badges?.sugarHunter?.unlock || 'Logged 4+ sweet dishes in last 10 logs'
                 };
             } else if (lateNightCount >= 3 && !claimedBadges.includes('habit_latenight')) {
                 newBadge = {
                     id: 'habit_latenight',
                     name: badges?.afterDarkDiner?.name || 'After-Dark Diner',
                     type: 'persona',
                     category: 'habit',
                     icon: <span className="text-2xl">🌙</span>,
                     description: badges?.afterDarkDiner?.desc || 'Ritual: 3+ late night logs recently',
                     color: '#3F51B5',
                     unlockCondition: badges?.afterDarkDiner?.unlock || 'Logged 3+ dishes between 10PM-3AM'
                 };
             } else if (newPlaceCount >= 6 && !claimedBadges.includes('explorer_new')) {
                 newBadge = {
                     id: 'explorer_new',
                     name: badges?.hiddenGemHunter?.name || 'Hidden Gem Hunter',
                     type: 'persona',
                     category: 'explorer',
                     icon: <span className="text-2xl">💎</span>,
                     description: badges?.hiddenGemHunter?.desc || 'Explorer: Visited 6+ new places recently',
                     color: '#00BCD4',
                     unlockCondition: badges?.hiddenGemHunter?.unlock || 'Visited 6+ new places in last 10 logs'
                 };
             } else if (extraData.mood === 'comfort' && !claimedBadges.includes('mood_comfort')) {
                  // Instant unlock for mood if triggered often? Or use count.
                  // Let's use count >= 3
                  const comfortCount = recentLogs.filter(l => l.mood === 'comfort').length;
                  if (comfortCount >= 3) {
                      newBadge = {
                         id: 'mood_comfort',
                         name: badges?.comfortBowl?.name || 'Comfort Bowl',
                         type: 'persona',
                         category: 'mood',
                         icon: <span className="text-2xl">🍲</span>,
                         description: badges?.comfortBowl?.desc || 'Mood: Seeking comfort food',
                         color: '#FF7043',
                         unlockCondition: badges?.comfortBowl?.unlock || 'Logged 3+ comfort meals recently'
                      };
                  }
             }
        }

        if (newBadge) {
            setUnlockedBadge(newBadge);
            setShowSheet(true);
            setShowToast(true);
            setTimeout(() => setShowToast(false), 3000);
        }
    };

    return (
      <div className="flex flex-col items-center justify-center py-8 animate-in fade-in duration-500">
            <div className="mb-6 flex flex-wrap justify-center gap-2 bg-white p-2 rounded-2xl shadow-sm border border-[#E6D0C3] max-w-4xl mx-auto">
               <button 
                  onClick={() => setViewState('error')}
                  className={`px-4 py-2 text-xs rounded-full font-medium transition-all ${viewState === 'error' ? 'bg-[#5D4037] text-white shadow-md' : 'text-[#8D6E63] hover:bg-[#FDF6F0]'}`}
               >
                  Error State
               </button>
               <button 
                  onClick={() => { setViewState('empty'); setLogCount(0); setHasEverLogged(true); }}
                  className={`px-4 py-2 text-xs rounded-full font-medium transition-all ${viewState === 'empty' && logCount === 0 ? 'bg-[#5D4037] text-white shadow-md' : 'text-[#8D6E63] hover:bg-[#FDF6F0]'}`}
               >
                  Reset (0)
               </button>
               <button 
                  onClick={() => { setViewState('empty'); setLogCount(1); setHasEverLogged(true); }}
                  className={`px-4 py-2 text-xs rounded-full font-medium transition-all ${viewState === 'empty' && logCount === 1 ? 'bg-[#5D4037] text-white shadow-md' : 'text-[#8D6E63] hover:bg-[#FDF6F0]'}`}
               >
                  Page 1
               </button>
               <button 
                  onClick={() => { setViewState('empty'); setLogCount(4); setHasEverLogged(true); }}
                  className="px-4 py-2 text-xs rounded-full font-medium transition-all text-[#8D6E63] hover:bg-[#FDF6F0]"
               >
                  Skip to 4
               </button>
               <button 
                  onClick={() => { setViewState('empty'); setLogCount(5); setHasEverLogged(true); }}
                  className={`px-4 py-2 text-xs rounded-full font-medium transition-all ${viewState === 'empty' && logCount === 5 ? 'bg-[#5D4037] text-white shadow-md' : 'text-[#8D6E63] hover:bg-[#FDF6F0]'}`}
               >
                  Page 5
               </button>
               <button 
                  onClick={() => { setViewState('empty'); setLogCount(9); setHasEverLogged(true); }}
                  className="px-4 py-2 text-xs rounded-full font-medium transition-all text-[#8D6E63] hover:bg-[#FDF6F0]"
               >
                  Skip to 9
               </button>

               <div className="basis-full h-0"></div>

               <button 
                  onClick={() => { setViewState('badges'); setActiveTab('collection'); }}
                  className={`px-4 py-2 text-xs rounded-full font-medium transition-all ${viewState === 'badges' && activeTab === 'collection' ? 'bg-[#5D4037] text-white shadow-md' : 'text-[#8D6E63] hover:bg-[#FDF6F0]'}`}
               >
                  Milestones
               </button>
               <button 
                  onClick={() => { setViewState('badges'); setActiveTab('profile'); if (logCount >= 10) setLogCount(5); }}
                  className={`px-4 py-2 text-xs rounded-full font-medium transition-all ${viewState === 'badges' && activeTab === 'profile' && logCount < 10 ? 'bg-[#5D4037] text-white shadow-md' : 'text-[#8D6E63] hover:bg-[#FDF6F0]'}`}
               >
                  Persona System (Locked)
               </button>
               <button 
                  onClick={() => { setViewState('badges'); setActiveTab('profile'); setLogCount(9); setHasEverLogged(true); setUnlockModalStyle('style1'); setUnlockPopupNote(undefined); setShowUnlockModal(true); }}
                  className={`px-4 py-2 text-xs rounded-full font-medium transition-all ${showUnlockModal && unlockModalStyle === 'style1' ? 'bg-[#5D4037] text-white shadow-md' : 'text-[#8D6E63] hover:bg-[#FDF6F0]'}`}
               >
                  Unlock Modal 1
               </button>
               <button 
                  onClick={() => { setViewState('badges'); setActiveTab('profile'); setLogCount(9); setHasEverLogged(true); setUnlockModalStyle('style2'); setUnlockPopupNote(""); setShowUnlockModal(true); }}
                  className={`px-4 py-2 text-xs rounded-full font-medium transition-all ${showUnlockModal && unlockModalStyle === 'style2' ? 'bg-[#5D4037] text-white shadow-md' : 'text-[#8D6E63] hover:bg-[#FDF6F0]'}`}
               >
                  Unlock Modal 2
               </button>
               <button 
                  onClick={() => { setViewState('badges'); setActiveTab('profile'); if (logCount < 10) { setLogCount(12); setHasEverLogged(true); } }}
                  className={`px-4 py-2 text-xs rounded-full font-medium transition-all ${viewState === 'badges' && activeTab === 'profile' && logCount >= 10 ? 'bg-[#5D4037] text-white shadow-md' : 'text-[#8D6E63] hover:bg-[#FDF6F0]'}`}
               >
                  Persona System (Unlocked)
               </button>
               
               <div className="w-full text-center mt-2 text-[10px] text-[#8D6E63] italic">
                   备注：Modal 1 和 2 为同一个效果的不同风格展示
               </div>

               <div className="px-3 flex items-center text-xs text-[#8D6E63] font-mono border-l border-[#E6D0C3]">
                  Logs: {logCount}
               </div>
            </div>
            
            <MobileFrame>
               {/* Hide Header in Upload view because it has its own nav bar */}
              {viewState !== 'upload' && <PrototypeHeader t={t.mobile} />}
              
              <div className="flex-1 overflow-y-auto bg-white relative">
                <PrototypeSuccessToast show={showToast} badge={unlockedBadge} onHide={() => setShowToast(false)} />
                <PrototypeUnlockModal 
                    show={showUnlockModal} 
                    onClose={() => setShowUnlockModal(false)} 
                    imageSrc={unlockModalStyle === 'style1' ? unlockPopupImage3 : unlockPopupStyle2}
                    showCloseButton={unlockModalStyle === 'style2'}
                    note={unlockPopupNote}
                />
                <PrototypeBottomSheet show={showSheet} badge={unlockedBadge} onClose={() => setShowSheet(false)} setViewState={setViewState} logCount={logCount} ui={ui} />

                {viewState === 'empty' && (
                    <PrototypeEmptyState t={t.mobile} onLog={handleStartLog} logCount={logCount} hasEverLogged={hasEverLogged} onBadgeClick={() => (logCount > 0 || hasEverLogged) && setViewState('badges')} badges={badges} />
                )}
                {viewState === 'upload' && <PrototypeUploadPage t={t.mobile} onBack={() => setViewState('empty')} onSave={handleFinishLog} />}
                {viewState === 'error' && <PrototypeErrorState t={t.mobile} onBadgeClick={() => setViewState('badges')} />}
                {viewState === 'badges' && <PrototypeBadgeWall logCount={logCount} onBack={() => setViewState('empty')} lastLogTags={lastLogTags} claimedBadges={claimedBadges} onClaimBadge={handleClaimBadge} badges={badges} ui={ui} activeTab={activeTab} onTabChange={setActiveTab} onViewDetail={() => setViewState('unlock_detail')} showTasteProfileDetail={showTasteProfileDetail} setShowTasteProfileDetail={setShowTasteProfileDetail} />}
                {viewState === 'unlock_detail' && <PrototypeUnlockDetailPage onBack={() => setViewState('badges')} t={t} />}
              </div>
            </MobileFrame>

            <div className="mt-8 text-center max-w-md text-[#8D6E63] text-sm">
                <p>Current Logs: {logCount}</p>
                <p className="text-xs mt-1 text-[#D96D49]">Try logging a "Spicy" dish to see a Persona badge!</p>
            </div>
      </div>
    );
}

// --- Helper Components ---

const TableRow = ({ title, c1, c2, c3, bg = "bg-white" }: { title: string, c1: React.ReactNode, c2: React.ReactNode, c3: React.ReactNode, bg?: string }) => (
    <tr className={bg}>
        <td className="p-4 font-bold text-[#5D4037] align-top border-r border-[#E6D0C3]">{title}</td>
        <td className="p-4 align-top border-r border-[#E6D0C3] text-[#5D4037] leading-relaxed">{c1}</td>
        <td className="p-4 align-top border-r border-[#E6D0C3] text-[#5D4037] leading-relaxed">{c2}</td>
        <td className="p-4 align-top text-[#5D4037] leading-relaxed">{c3}</td>
    </tr>
);

const StrategyCard = ({ icon, title, subtitle, content }: any) => (
    <Card className="border-[#E6D0C3] bg-white h-full hover:shadow-md transition-shadow">
        <CardHeader>
            <CardTitle className="flex items-center gap-3 text-lg font-bold text-[#5D4037]">
                <div className="p-2 bg-[#FFF0E5] rounded-full">{icon}</div>
                {title}
            </CardTitle>
            <CardDescription className="text-[#D96D49] font-medium">{subtitle}</CardDescription>
        </CardHeader>
        <CardContent>
            <p className="text-[#8D6E63] text-sm leading-relaxed">{content}</p>
        </CardContent>
    </Card>
);

const AnnotationCard = ({ title, decision, content }: any) => (
    <div className="bg-white p-5 rounded-xl border border-[#E6D0C3] shadow-sm relative">
        <div className="absolute top-4 right-4 text-[#E6D0C3]"><LayoutTemplate size={20}/></div>
        <h4 className="font-bold text-[#D96D49] text-xs uppercase tracking-wider mb-2">{title}</h4>
        <h5 className="font-bold text-[#5D4037] mb-2">{decision}</h5>
        <p className="text-[#8D6E63] text-xs leading-relaxed border-l-2 border-[#D96D49] pl-3">
            {content}
        </p>
    </div>
);

// --- Prototype Sub-Components ---

const MobileFrame = ({ children }: { children: React.ReactNode }) => (
    <div className={`w-[375px] h-[812px] bg-white shadow-2xl rounded-[40px] border-[8px] border-[#2A2A2A] overflow-hidden flex flex-col relative`}>
      <div className="absolute top-0 left-0 right-0 h-7 z-50 flex justify-between px-6 items-center pt-2">
         <span className="text-[10px] font-bold text-black">9:41</span>
         <div className="flex gap-1">
            <div className="w-4 h-2.5 bg-black rounded-[1px]"></div>
         </div>
      </div> 
      {children}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-black/20 rounded-full"></div> 
    </div>
  );
  
  const PrototypeHeader = ({ t }: { t: any }) => (
    <div className={`px-6 pt-12 pb-4 flex items-center justify-between ${THEME.textPrimary} bg-[#FDF6F0]`}>
      <button className="p-2 -ml-2 rounded-full hover:bg-black/5 transition-colors">
        <ArrowLeft size={24} />
      </button>
      <h1 className="text-lg font-medium font-serif">{t.title}</h1>
      <button className="p-2 -mr-2 rounded-full hover:bg-black/5 transition-colors">
        <Home size={24} />
      </button>
    </div>
  );
  
  const PrototypeEmptyState = ({ t, onLog, logCount = 0, hasEverLogged = false, onBadgeClick, badges }: { t: any, onLog?: () => void, logCount?: number, hasEverLogged?: boolean, onBadgeClick?: () => void, badges?: any }) => {
    let description = t.stickerDescEmpty;
    let title = t.stickerTitle;
    let stickerbookContent = null;
    let nextBadge = "Food Logger";
    let remaining = 1 - logCount;
    
    if (logCount >= 10) {
        title = badges?.tastingWanderer?.name || "Taste Explorer";
    } else if (logCount >= 5) {
        title = badges?.dishCollector?.name || "Dish Collector";
    } else if (logCount > 0) {
        title = badges?.miniFoodChronicler?.name || "Food Logger";
    }

    if (logCount >= 0) {
       
       if (logCount >= 1 && logCount < 5) {
           nextBadge = badges?.dishCollector?.name || "Dish Collector";
           remaining = 5 - logCount;
       } else if (logCount >= 5 && logCount < 10) {
           nextBadge = badges?.tastingWanderer?.name || "Taste Explorer";
           remaining = 10 - logCount;
       } else if (logCount >= 10) {
           // Stage 4: Taste Profile Unlocked (Dual Track)
           stickerbookContent = (
               <div className="space-y-3 pt-1">
                   {/* Track 1: Milestones */}
                   <div className="flex items-center justify-between">
                       <span className="text-xs font-bold text-[#8D6E63] uppercase tracking-wider">Milestone Track</span>
                       <span className="text-xs font-mono text-[#5D4037]">{logCount} Logs</span>
                   </div>
                   <div className="h-1.5 bg-[#E6D0C3]/50 rounded-full overflow-hidden">
                       <div className="h-full bg-[#D96D49]" style={{ width: `${Math.min(100, (logCount / 10) * 100)}%` }}></div>
                   </div>
                   
                   {/* Track 2: Taste Profile */}
                   <div className="flex items-center gap-3 pt-2 border-t border-[#E6D0C3]/50">
                       <div className="w-8 h-8 rounded-full bg-[#3E2723] flex items-center justify-center text-white text-xs">
                           <Sparkles size={14} />
                       </div>
                       <div>
                           <div className="text-xs font-bold text-[#5D4037]">Taste Profile Unlocked</div>
                           <div className="text-[10px] text-[#8D6E63]">Your signature is ready. Tap to view.</div>
                       </div>
                       <ArrowRight size={14} className="ml-auto text-[#D96D49]" />
                   </div>
               </div>
           );
       }

       if (remaining > 0) {
           description = `Next badge: ${nextBadge} — log ${remaining} more ${remaining === 1 ? 'dish' : 'dishes'}`;
       }
    }

    return (
    <div className="px-6 flex flex-col items-center text-center pt-8 h-full bg-[#FDF6F0] relative">
      {/* Top Pill Hint */}
      {logCount > 0 && logCount < 10 && (
          <div className="absolute top-6 left-1/2 -translate-x-1/2 animate-in fade-in slide-in-from-top-4 z-10">
             <div className="bg-[#FDF6F0]/95 backdrop-blur border border-[#E6D0C3] shadow-[0_2px_8px_rgba(217,109,73,0.08)] rounded-full pl-1.5 pr-4 py-1.5 flex items-center gap-3">
                 <div className="w-6 h-6 rounded-full bg-[#D96D49] text-white flex items-center justify-center text-xs font-bold shadow-inner">
                    {remaining}
                 </div>
                 <div className="flex flex-col">
                    <span className="text-[9px] uppercase tracking-wider text-[#8D6E63] font-semibold leading-tight">Next Goal</span>
                    <span className="text-xs font-bold text-[#5D4037] leading-tight">{nextBadge}</span>
                 </div>
             </div>
          </div>
      )}
      
      <div className="w-full max-w-[360px] h-80 mb-6 relative mt-6">
         <ImageWithFallback 
           src={logCount >= 10 ? tasteExplorerImage : logCount >= 5 ? dishCollectorImage : logCount >= 1 ? foodLoggerImage : emptyStateImage}
           alt="Status Image"
           className="w-full h-full object-contain"
         />
      </div>
      {/* Show "No dishes yet" when it's a reset state (hasEverLogged is true but logCount is 0) */}
      {/* Show "Recent logs" when logCount > 0 */}
      {hasEverLogged && logCount === 0 && (
        <h2 className={`text-2xl font-serif ${THEME.textPrimary} mb-2`}>{t.emptyTitle}</h2>
      )}
      {logCount > 0 && (
        <h2 className={`text-2xl font-serif ${THEME.textPrimary} mb-2`}>{t.recentLogs}</h2>
      )}
      <p className={`${THEME.textSecondary} text-sm px-4 mb-8 leading-relaxed`}>
        {t.emptyDesc}
      </p>
      <Button 
        onClick={onLog}
        className={`${THEME.accent} text-white rounded-full px-8 py-6 text-base font-medium shadow-lg hover:shadow-xl transition-all w-full max-w-[240px] mb-8`}
      >
        {logCount > 0 ? t.logButtonAnother : t.logButton}
      </Button>
      
      {/* Stickerbook Teaser - Clickable if Log > 0 or in Reset State */}
      <div onClick={onBadgeClick} className={(logCount > 0 || (hasEverLogged && logCount === 0)) ? "cursor-pointer active:scale-95 transition-transform w-full" : "w-full opacity-60 pointer-events-none grayscale"}>
          {stickerbookContent ? (
              // Enhanced Dual Track Card for Stage 4
              <div className={`w-full ${THEME.cardBg} border ${THEME.border} rounded-xl p-5 relative overflow-hidden group text-left shadow-sm`}>
                   {stickerbookContent}
              </div>
          ) : (
              // Standard Teaser
              <StickerbookTeaser 
                title={title}
                description={description}
              />
          )}
      </div>

      <div className="mt-auto mb-8">
        <button className={`text-sm font-medium underline underline-offset-4 ${THEME.textPrimary} opacity-60 hover:opacity-100 transition-opacity`}>
          {t.browse}
        </button>
      </div>
    </div>
  );};
  
  const PrototypeErrorState = ({ t, onBadgeClick }: { t: any, onBadgeClick?: () => void }) => (
    <div className="px-6 flex flex-col items-center text-center pt-8 h-full bg-[#FDF6F0]">
      <div className="w-full max-w-[280px] h-56 mb-6 relative">
        <ImageWithFallback 
           src={errorStateImage}
           alt="Kitchen Busy"
           className="w-full h-full object-contain"
         />
      </div>
      <h2 className={`text-2xl font-serif ${THEME.textPrimary} mb-2`}>{t.errorTitle}</h2>
      <p className={`${THEME.textSecondary} text-sm px-4 mb-8 leading-relaxed`}>
        {t.errorDesc}
      </p>
      <Button className={`${THEME.accent} text-white rounded-full px-8 py-6 text-base font-medium shadow-lg hover:shadow-xl transition-all w-full max-w-[240px] mb-8`}>
        {t.tryAgain}
      </Button>
      <div onClick={onBadgeClick} className="cursor-pointer active:scale-95 transition-transform w-full">
        <StickerbookTeaser 
          title={t.stickerTitle}
          description={t.stickerDescError}
        />
      </div>
      <div className="mt-auto mb-8 flex space-x-4">
        <button className={`text-sm font-medium ${THEME.textPrimary} opacity-60 hover:opacity-100 transition-opacity`}>{t.drafts}</button>
        <span className="opacity-30">|</span>
        <button className={`text-sm font-medium ${THEME.textPrimary} opacity-60 hover:opacity-100 transition-opacity`}>{t.offline}</button>
      </div>
    </div>
  );
  
  const PrototypeBadgeWall = ({ logCount, onBack, lastLogTags = [], claimedBadges, onClaimBadge, badges, ui, isHome = false, onLog, activeTab, onTabChange, onViewDetail, showTasteProfileDetail, setShowTasteProfileDetail }: { logCount: number, onBack: () => void, lastLogTags?: string[], claimedBadges: string[], onClaimBadge: (id: string) => void, badges: any, ui: any, isHome?: boolean, onLog?: () => void, activeTab: 'collection' | 'profile', onTabChange: (tab: 'collection' | 'profile') => void, onViewDetail?: () => void, showTasteProfileDetail?: boolean, setShowTasteProfileDetail?: (show: boolean) => void }) => {
    // Determine Stage
    // Stage 1: 1-4
    // Stage 2: 5-9
    // Stage 3: 10+
    
    const isStage3 = logCount >= 10;
    const isStage2 = logCount >= 5;

    // Mock Data
    const milestones = [
        { count: 1, id: 'badge_1', name: badges?.miniFoodChronicler?.name || 'Food Logger', image: foodLoggerImage, color: '#D96D49' },
        { count: 5, id: 'badge_5', name: badges?.dishCollector?.name || 'Dish Collector', image: dishCollectorImage, color: '#F9A825' },
        { count: 10, id: 'badge_10', name: badges?.tastingWanderer?.name || 'Taste Explorer', image: tasteExplorerImage, color: '#43A047' },
        // Future/Unknown Milestones
        { count: 20, id: 'badge_20', name: '???', desc: 'Keep logging to unlock', image: null, color: '#A1887F', isUnknown: true },
        { count: 50, id: 'badge_50', name: '???', desc: 'Keep logging to unlock', image: null, color: '#A1887F', isUnknown: true },
        { count: 100, id: 'badge_100', name: '???', desc: 'Keep logging to unlock', image: null, color: '#A1887F', isUnknown: true },
    ];

    const hasSpicy = lastLogTags.includes('Spicy');

    const flavors = [
        { id: 'spicy', name: badges?.spicyWarrior?.name || 'Spicy Warrior', icon: '🌶️', unlocked: isStage3 && hasSpicy }, 
        { id: 'sweet', name: badges?.sugarHunter?.name || 'Sugar Hunter', icon: '🍬', unlocked: false },
        { id: 'noodle', name: badges?.noodleFaction?.name || 'Noodle Faction', icon: '🍜', unlocked: false },
    ];

    // Profile Data Mock logic
    const personas = [
        // 0. Food Logger (New Request)
        { 
            id: 'milestone_1', 
            name: badges?.miniFoodChronicler?.name || 'Food Logger', 
            desc: '', 
            image: foodLoggerImage,
            isUnlocked: true,
            progress: '1/1',
            category: 'Milestone'
        },
        // 1. Spicy (Unlocked Example)
        { 
            id: 'taste_spicy', 
            name: badges?.chiliChaser?.name || 'Chili Chaser', 
            desc: '', 
            image: chiliChaserImage,
            isUnlocked: true,
            progress: '4/4',
            category: 'Flavor',
            // isLarge removed as requested
        },
        // 2. Dessert Pie (New)
        { 
            id: 'taste_dessert', 
            name: badges?.dessertPie?.name || 'Dessert Pie', 
            desc: '', 
            image: dessertPieImage,
            isUnlocked: true, // Let's unlock it for demo
            progress: '4/4',
            category: 'Flavor'
        },
        // 3. Late Night (Locked)
        { 
            id: 'habit_latenight', 
            name: badges?.afterDarkDiner?.name || 'After-Dark Diner', 
            desc: 'Late Night 1/3',
            icon: '🌙',
            isUnlocked: false,
            progress: 'Late Night 1/10',
            category: 'Habit'
        },
        // 4. Explorer (Locked)
        { 
            id: 'explorer_new', 
            name: badges?.hiddenGemHunter?.name || 'Hidden Gem Hunter', 
            desc: 'New Places 2/6',
            icon: '💎',
            isUnlocked: false,
            progress: 'New Places 2/10',
            category: 'Habit'
        },
        // 5. Noodle (Locked)
         { 
            id: 'habit_noodle', 
            name: badges?.noodleFaction?.name || 'Noodle Faction', 
            desc: 'Noodles 1/3',
            icon: '🍜',
            isUnlocked: false,
            progress: 'Noodles 1/5',
            category: 'Habit'
        },
        // 6. Rainy Day (Locked)
         { 
            id: 'habit_rain', 
            name: badges?.rainyDayComfort?.name || 'Rainy Day', 
            desc: 'Rainy 0/3',
            icon: '🌧️',
            isUnlocked: false,
            progress: 'Rainy 0/3',
            category: 'Mood'
        }
    ];

    return (
        <div className="flex flex-col h-full bg-[#FDF6F0] relative">
            {/* Header */}
            <div className="px-6 py-4 flex items-center justify-between bg-[#FDF6F0] sticky top-0 z-10 border-b border-[#E6D0C3]/50">
                {!isHome ? (
                    <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-black/5 transition-colors">
                        <ArrowLeft size={24} className="text-[#5D4037]" />
                    </button>
                ) : (
                    <div className="w-10"></div> /* Spacer */
                )}
                
                <div className="flex items-center gap-2">
                    <div className="flex bg-[#E6D0C3]/30 rounded-full p-1">
                        <button 
                            onClick={() => onTabChange('collection')}
                            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${activeTab === 'collection' ? 'bg-[#5D4037] text-white shadow-sm' : 'text-[#8D6E63]'}`}
                        >
                            {ui?.milestones || "Milestones"}
                        </button>
                        <button 
                            onClick={() => onTabChange('profile')}
                            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${activeTab === 'profile' ? 'bg-[#5D4037] text-white shadow-sm' : 'text-[#8D6E63]'}`}
                        >
                            {ui?.forYou || "Persona System"}
                        </button>
                    </div>
                </div>
                <div className="w-10"></div>
            </div>

            <div className="flex-1 overflow-y-auto pb-24">
                
                {activeTab === 'collection' && (
                    <>
                    <div className="px-6 pb-8 space-y-8 mt-6">
                        {/* Section 1: Milestones (Frequency) */}
                        <section>
                            <div className="grid grid-cols-2 gap-4">
                                {milestones.map((m) => {
                                    const isUnlocked = logCount >= m.count;
                                    const isClaimed = claimedBadges.includes(m.id);
                                    // if (!isStage2 && m.count > 5) return null; // Removed to show future milestones
                                    
                                    return (
                                    <div 
                                        key={m.id} 
                                        onClick={() => {
                                            if (isUnlocked && !isClaimed) {
                                                onClaimBadge(m.id);
                                            }
                                        }}
                                        className={`aspect-[3/4] rounded-2xl border flex flex-col items-center justify-center p-4 text-center transition-all relative overflow-hidden
                                        ${isUnlocked ? 'cursor-pointer active:scale-95' : ''}
                                        ${isClaimed ? 'bg-white border-[#D96D49] shadow-md ring-2 ring-[#D96D49]/10' : 
                                          isUnlocked ? 'bg-white border-[#E6D0C3] shadow-sm animate-pulse-subtle border-2' : 
                                          'bg-[#FDF6F0] border-[#E6D0C3] border-dashed opacity-70'}`}
                                    >
                                        {/* Status Indicators */}
                                        {!isUnlocked && (
                                            <div className="absolute top-3 right-3 text-[#8D6E63] opacity-50">
                                                <Lock size={16} />
                                            </div>
                                        )}
                                        {isClaimed && (
                                            <div className="absolute top-3 right-3 bg-[#D96D49] text-white rounded-full p-0.5 shadow-sm animate-in zoom-in spin-in-12">
                                                <CheckCircle2 size={14} />
                                            </div>
                                        )}

                                        {/* Icon */}
                                        <div className={`w-36 h-36 flex items-center justify-center mb-4 transition-all relative
                                            ${isClaimed ? 'scale-100' : isUnlocked ? 'scale-100' : 'scale-100 grayscale opacity-50'}`} 
                                            style={{ 
                                                color: isUnlocked ? m.color : '#9E9E9E'
                                            }}>
                                            {m.image ? (
                                                <div className="w-full h-full relative overflow-hidden rounded-lg">
                                                    <ImageWithFallback 
                                                        src={m.image} 
                                                        alt={m.name}
                                                        className={`w-full h-full object-cover`}
                                                    />
                                                </div>
                                            ) : (
                                                <div className="w-full h-full relative overflow-hidden rounded-lg bg-[#E6D0C3]/30 flex items-center justify-center">
                                                    {m.isUnknown ? (
                                                        <span className="text-4xl text-[#8D6E63]/30 font-serif font-bold">?</span>
                                                    ) : (
                                                         <div className="scale-150 transform">
                                                            {m.icon}
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                        
                                        <h3 className={`font-serif font-bold text-sm mb-1 ${isUnlocked ? 'text-[#5D4037]' : 'text-[#8D6E63]'}`}>
                                            {m.name}
                                        </h3>
                                        
                                        {/* CTA or State Text */}
                                        {isClaimed ? (
                                            <div className="text-[10px] font-bold text-[#D96D49] bg-[#D96D49]/10 px-2 py-0.5 rounded-full mt-1">
                                                COLLECTED
                                            </div>
                                        ) : isUnlocked ? (
                                            <div className="text-[10px] font-bold text-white bg-[#D96D49] px-3 py-1 rounded-full mt-1 shadow-sm animate-bounce-subtle">
                                                TAP TO CLAIM
                                            </div>
                                        ) : m.isUnknown ? (
                                            <div className="h-4"></div> // Spacer for alignment
                                        ) : (
                                            <p className="text-[10px] text-[#8D6E63] leading-tight">
                                                 {ui?.records === '条记录' ? `还需 ${m.count - logCount} 条` : `Log ${m.count - logCount} more`}
                                            </p>
                                        )}
                                    </div>
                                )})}
                            </div>
                        </section>
                    </div>
                    </>
                )}

                {/* Profile View - New in Stage 4 */}
                {activeTab === 'profile' && (
                    <div className="px-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pt-6">
                        
                        {!isStage3 ? (
                             // Locked State for Profile (< 10 Logs)
                             <div className="flex flex-col items-center justify-center py-12 text-center opacity-60">
                                 <div className="w-20 h-20 bg-[#E6D0C3] rounded-full flex items-center justify-center mb-6">
                                     <Lock size={32} className="text-[#8D6E63]" />
                                 </div>
                                 <h3 className="text-lg font-serif font-bold text-[#5D4037] mb-2">{ui?.records === '条记录' ? "口味画像未解锁" : "Taste Profile Locked"}</h3>
                                 <p className="text-[#8D6E63] text-sm max-w-[200px]">
                                     {ui?.records === '条记录' ? "记录10道菜以解锁你的专属口味签名习惯。" : "Log 10 dishes to unlock your personalized taste signature and habits."}
                                 </p>
                                 <div className="mt-6 w-full max-w-[160px]">
                                      <div className="h-1.5 bg-[#E6D0C3] rounded-full overflow-hidden">
                                          <div className="h-full bg-[#8D6E63]" style={{ width: `${(logCount/10)*100}%` }}></div>
                                      </div>
                                      <p className="text-[10px] text-[#8D6E63] mt-2 font-mono">{logCount} / 10 {ui?.records || "logs"}</p>
                                 </div>
                             </div>
                        ) : (
                             // Unlocked State (>= 10 Logs)
                             !showTasteProfileDetail ? (
                                 // Main Map View
                                 <div className="pb-8 space-y-6">
                                     {/* Dish Map Image - Main Interface */}
                                     <div className="w-full rounded-2xl overflow-hidden shadow-lg border-2 border-[#5D4037]/20 bg-[#F5E6D3]">
                                         <ImageWithFallback 
                                             src={dishMapImage}
                                             alt="Dish Map"
                                             className="w-full h-auto"
                                         />
                                     </div>

                                     {/* Current Status & Encouragement */}
                                     <div className="space-y-4 px-4 py-4 bg-white/60 backdrop-blur-sm rounded-xl border border-[#5D4037]/10">
                                         <div className="flex items-center justify-center gap-2">
                                             <MapPin size={16} className="text-[#D96D49]" />
                                             <h4 className="text-[#5D4037] text-sm font-bold">
                                                 {ui?.records === '条记录' 
                                                     ? "你的风味旅程已启程" 
                                                     : "Your Flavor Journey Has Begun"}
                                             </h4>
                                         </div>
                                         
                                         <p className="text-[#5D4037] text-sm leading-relaxed text-center">
                                             {ui?.records === '条记录' 
                                                 ? "我们将从每一条记录中编织你的风味故事——融合口味、时刻、地点，以及那些赋予食物灵魂的心情。" 
                                                 : "We weave your flavor story from every log — blending tastes, moments, places, and the emotions that give food its soul."}
                                         </p>
                                         
                                         <div className="pt-2 border-t border-[#5D4037]/10">
                                             <p className="text-[#8D6E63] text-xs text-center italic">
                                                 {ui?.records === '条记录' 
                                                     ? `已记录 ${logCount} 道菜 • 更多秘密等待解锁...` 
                                                     : `${logCount} dishes logged • More secrets await...`}
                                             </p>
                                         </div>
                                     </div>

                                     {/* Map Regions - 4 Interactive Areas */}
                                     <DishMapRegions 
                                         logCount={logCount}
                                         mapStats={{
                                             totalLogs: logCount,
                                             newPlacesVisited: Math.min(logCount, 3), // Mock: increases with logs
                                             specialMoodsRecorded: Math.min(Math.floor(logCount / 5), 3) // Mock: 1 per 5 logs
                                         }}
                                         ui={ui}
                                         onTasteProfileClick={() => setShowTasteProfileDetail(true)}
                                     />
                                 </div>
                             ) : (
                                 // Taste Profile Detail View
                                 <div className="pb-8 space-y-6">
                                     {/* Back Button */}
                                     <button 
                                         onClick={() => setShowTasteProfileDetail(false)}
                                         className="flex items-center gap-2 text-[#D96D49] hover:text-[#5D4037] transition-colors px-2"
                                     >
                                         <ChevronLeft size={20} />
                                         <span className="text-sm font-medium">
                                             {ui?.records === '条记录' ? "返回地图" : "Back to Map"}
                                         </span>
                                     </button>

                                     {/* Dishbook Image */}
                                     <div className="w-full rounded-2xl overflow-hidden shadow-lg border-2 border-[#5D4037]/20 bg-[#F5E6D3]">
                                         <ImageWithFallback 
                                             src={chiliChaserImage}
                                             alt="Dishbook"
                                             className="w-full h-auto"
                                         />
                                     </div>

                                     {/* Achievement Card */}
                                     <div className="space-y-4 px-4 py-5 bg-gradient-to-br from-white via-[#FFF8F0] to-[#FFE6D5] rounded-xl border-2 border-[#D96D49] shadow-lg">
                                         <div className="flex items-center gap-2 justify-center">
                                             <span className="text-2xl">🌶️</span>
                                             <h3 className="text-lg font-bold text-[#5D4037]">
                                                 {ui?.records === '条记录' ? "成就解锁！" : "Achievement Unlocked!"}
                                             </h3>
                                         </div>
                                         
                                         <div className="space-y-2 text-center">
                                             <p className="text-[#5D4037] font-medium">
                                                 {ui?.records === '条记录' 
                                                     ? "你已获得 「Chili Chaser」 称号" 
                                                     : "You've earned the \"Chili Chaser\" title"}
                                             </p>
                                             <p className="text-sm text-[#8D6E63] leading-relaxed">
                                                 {ui?.records === '条记录' 
                                                     ? "辣度 ≥ 7 的勇者！继续在 Gemmy 探索你独一无二的口味画像，发现更多关于自己的美味秘密。" 
                                                     : "A brave soul who conquers spice ≥ 7! Keep exploring your unique taste profile in Gemmy and discover more delicious secrets about yourself."}
                                             </p>
                                         </div>

                                         <div className="pt-3 border-t border-[#D96D49]/20 flex justify-center gap-2 items-center">
                                             <Trophy size={14} className="text-[#D96D49]" />
                                             <span className="text-xs text-[#8D6E63] italic">
                                                 {ui?.records === '条记录' 
                                                     ? "更多风味故事等你编织..." 
                                                     : "More flavor stories await to be woven..."}
                                             </span>
                                         </div>
                                     </div>
                                 </div>
                             )
                        )}
                    </div>
                )}

            </div>

            {/* Floating Log Button - Only if isHome (replacement for Empty State) */}
            {isHome && onLog && (
                <div className="absolute bottom-8 left-0 right-0 px-6 flex justify-center z-20 pointer-events-none">
                     <Button 
                        onClick={onLog}
                        className={`${THEME.accent} text-white rounded-full px-6 py-4 text-sm font-medium shadow-lg hover:shadow-xl transition-all flex items-center gap-2 pointer-events-auto`}
                     >
                        <Camera size={18} />
                        {ui?.records === '条记录' ? "记录下一道菜" : "Log Next Dish"}
                     </Button>
                </div>
            )}
        </div>
    );
  };

  const PrototypeUploadPage = ({ t, onBack, onSave }: { t: any, onBack: () => void, onSave: (tags: string[], extraData: { isNewPlace: boolean; timeType: 'now' | 'late' | 'brunch'; mood: 'neutral' | 'comfort' | 'celebration' }) => void }) => {
    const [rating, setRating] = useState(0);
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    
    // New Fields for Personalization
    const [isNewPlace, setIsNewPlace] = useState(false);
    const [timeType, setTimeType] = useState<'now' | 'late' | 'brunch'>('now');
    const [mood, setMood] = useState<'neutral' | 'comfort' | 'celebration'>('neutral');

    const tags = ["Spicy", "Sweet", "Noodles", "Dessert", "Savory", "Healthy", "Comfort", "Breakfast"];

    const toggleTag = (tag: string) => {
        if (selectedTags.includes(tag)) {
            setSelectedTags(selectedTags.filter(t => t !== tag));
        } else {
            setSelectedTags([...selectedTags, tag]);
        }
    };

    return (
    <div className="flex flex-col h-full bg-[#FDF6F0]">
      <div className="px-6 py-4 flex items-center justify-between border-b border-[#E6D0C3]/30">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-black/5 transition-colors">
          <ArrowLeft size={24} className="text-[#5D4037]" />
        </button>
        <h1 className="text-lg font-medium font-serif text-[#5D4037]">Log Dish</h1>
        <div className="w-10"></div>
      </div>
      
      <div className="flex-1 overflow-y-auto px-6 py-6">
         {/* Photo Upload Area */}
         <div className="w-full aspect-square bg-white border-2 border-dashed border-[#E6D0C3] rounded-2xl flex flex-col items-center justify-center mb-8 relative group cursor-pointer hover:border-[#D96D49]/50 transition-colors">
            <div className="w-16 h-16 bg-[#FDF6F0] rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
               <Camera size={28} className="text-[#D96D49]" />
            </div>
            <span className="text-[#8D6E63] font-medium text-sm">Add Photo</span>
            <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-sm">
               <ImagePlus size={20} className="text-[#5D4037]" />
            </div>
         </div>

         {/* Form Fields */}
         <div className="space-y-6">
            <div className="space-y-2">
               <label className="text-xs font-bold uppercase tracking-wider text-[#8D6E63]">Dish Name</label>
               <Input 
                  placeholder="What did you eat?" 
                  className="bg-white border-[#E6D0C3] text-[#5D4037] placeholder:text-[#E6D0C3] h-12 text-lg font-serif" 
                />
            </div>

            <div className="space-y-2">
               <label className="text-xs font-bold uppercase tracking-wider text-[#8D6E63]">Location / Restaurant</label>
               <div className="flex gap-2">
                   <Input 
                      placeholder="Where was it?" 
                      className="bg-white border-[#E6D0C3] text-[#5D4037] placeholder:text-[#E6D0C3] h-12 flex-1" 
                    />
                    <button 
                        onClick={() => setIsNewPlace(!isNewPlace)}
                        className={`px-3 py-2 rounded-lg border flex flex-col items-center justify-center gap-1 text-[10px] font-bold uppercase transition-all
                        ${isNewPlace ? 'bg-[#D96D49] text-white border-[#D96D49]' : 'bg-white text-[#8D6E63] border-[#E6D0C3]'}`}
                    >
                        {isNewPlace ? <Star size={14} fill="currentColor"/> : <MapPin size={14} />}
                        {isNewPlace ? 'New!' : 'Visit'}
                    </button>
               </div>
            </div>
            
            {/* New: Context Simulators for Prototype */}
            <div className="space-y-2 bg-white/50 p-4 rounded-xl border border-[#E6D0C3]/50">
               <label className="text-[10px] font-bold uppercase tracking-wider text-[#D96D49]">Prototype Context Simulators</label>
               
               {/* Time Simulator */}
               <div className="flex gap-2 mb-3">
                   {['now', 'late', 'brunch'].map((t) => (
                       <button
                           key={t}
                           onClick={() => setTimeType(t as any)}
                           className={`flex-1 py-1.5 rounded-md text-xs font-medium border transition-colors
                           ${timeType === t ? 'bg-[#5D4037] text-white border-[#5D4037]' : 'bg-white text-[#8D6E63] border-[#E6D0C3]'}`}
                       >
                           {t === 'now' ? 'Now' : t === 'late' ? 'Late Night' : 'Wknd Brunch'}
                       </button>
                   ))}
               </div>

               {/* Mood Simulator */}
               <div className="flex gap-2">
                   {['neutral', 'comfort', 'celebration'].map((m) => (
                       <button
                           key={m}
                           onClick={() => setMood(m as any)}
                           className={`flex-1 py-1.5 rounded-md text-xs font-medium border transition-colors
                           ${mood === m ? 'bg-[#5D4037] text-white border-[#5D4037]' : 'bg-white text-[#8D6E63] border-[#E6D0C3]'}`}
                       >
                           {m === 'neutral' ? 'Normal' : m === 'comfort' ? 'Comfort' : 'Party'}
                       </button>
                   ))}
               </div>
            </div>

            <div className="space-y-3">
               <label className="text-xs font-bold uppercase tracking-wider text-[#8D6E63]">Rating (Optional)</label>
               <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button 
                        key={star}
                        onClick={() => setRating(star)}
                        className="focus:outline-none transition-transform active:scale-90"
                    >
                        <Star 
                            size={32} 
                            className={star <= rating ? "fill-[#D96D49] text-[#D96D49]" : "text-[#E6D0C3]"} 
                            strokeWidth={1.5}
                        />
                    </button>
                  ))}
               </div>
            </div>

            <div className="space-y-3">
               <label className="text-xs font-bold uppercase tracking-wider text-[#8D6E63]">Tags</label>
               <div className="flex flex-wrap gap-2">
                  {tags.map(tag => (
                      <button
                        key={tag}
                        onClick={() => toggleTag(tag)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                            selectedTags.includes(tag)
                            ? "bg-[#5D4037] text-white border-[#5D4037]"
                            : "bg-white text-[#8D6E63] border-[#E6D0C3] hover:border-[#D96D49]"
                        }`}
                      >
                        {tag}
                      </button>
                  ))}
               </div>
            </div>
            
            <div className="space-y-2">
               <label className="text-xs font-bold uppercase tracking-wider text-[#8D6E63]">Notes</label>
               <Textarea 
                  placeholder="How was it? Sweet, savory, spicy?" 
                  className="bg-white border-[#E6D0C3] text-[#5D4037] placeholder:text-[#E6D0C3] min-h-[100px] resize-none" 
                />
            </div>
         </div>
      </div>

      <div className="p-6 border-t border-[#E6D0C3]/30 bg-white/50 backdrop-blur-sm">
         <Button 
            onClick={() => onSave(selectedTags, { isNewPlace, timeType, mood })}
            className="w-full bg-[#D96D49] hover:bg-[#BF5A38] text-white rounded-full py-6 text-lg font-medium shadow-lg hover:shadow-xl transition-all"
         >
            Save to Dish Map
         </Button>
      </div>
    </div>
  );};

  const PrototypeSuccessToast = ({ show, badge, onHide }: { show: boolean, badge: Badge | null, onHide: () => void }) => (
    <AnimatePresence>
      {show && (
        <motion.div 
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.95 }}
          className="absolute top-24 left-1/2 -translate-x-1/2 z-50 w-auto whitespace-nowrap"
        >
          <div className="bg-[#FDF6F0]/95 backdrop-blur-sm border border-[#E6D0C3] rounded-full pl-4 pr-6 py-3 shadow-xl flex items-center gap-3">
             <div className="bg-[#D96D49] rounded-full p-1">
                <CheckCircle2 size={14} className="text-white" />
             </div>
             <div className="text-sm text-[#5D4037] font-bold">
                {badge ? "New badge served!" : "Recorded"}
             </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  const StampVisual = ({ badge }: { badge: Badge | null }) => {
    // Default fallback if no badge is passed
    const displayBadge = badge || {
        name: 'Little Food Critic',
        icon: <Utensils size={28} strokeWidth={1.5} />,
        color: '#D96D49'
    };

    return (
        <div className="w-24 h-24 rounded-full border-2 border-dashed flex items-center justify-center relative bg-[#FDF6F0] shadow-inner rotate-[-6deg]" 
             style={{ borderColor: displayBadge.color, color: displayBadge.color }}>
        <div className="absolute inset-1 rounded-full border opacity-20" style={{ borderColor: displayBadge.color }}></div>
        <div className="flex flex-col items-center justify-center w-16 h-16">
            <div className="w-full h-full opacity-90 flex items-center justify-center">{displayBadge.icon}</div>
        </div>
        </div>
    );
  };

  const PrototypeBottomSheet = ({ show, badge, onClose, setViewState, logCount, ui }: { show: boolean, badge: Badge | null, onClose: () => void, setViewState: (state: string) => void, logCount: number, ui: any }) => (
    <AnimatePresence>
      {show && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/20 z-40 backdrop-blur-[1px]"
          />
          <motion.div 
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[32px] p-6 pb-10 z-50 shadow-[0_-8px_30px_rgba(0,0,0,0.12)]"
          >
             <div className="w-12 h-1.5 bg-[#E6D0C3]/50 rounded-full mx-auto mb-8"></div>
             
             <div className="flex items-center gap-6 mb-8 px-2">
                <div className="shrink-0">
                   <StampVisual badge={badge} />
                </div>
                <div>
                   <h3 className="text-2xl font-serif font-bold text-[#5D4037] mb-2">
                      {badge?.name || 'Dish Badge'}
                   </h3>
                   <p className="text-[#8D6E63] text-sm leading-relaxed pr-4">
                      {ui?.records === '条记录' ? "继续记录以解锁更多美食徽章。" : "Keep logging to unlock more Dish Badges."}
                   </p>
                </div>
             </div>

             {/* Personalization Teaser (>= 10 Logs) */}
             {logCount >= 10 && (
                 <div className="mb-8 p-4 bg-[#FFF8E1] rounded-xl border border-[#FFE0B2] flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-[#FFB74D] flex items-center justify-center text-white shrink-0 animate-pulse">
                         <Sparkles size={16} fill="currentColor" />
                     </div>
                     <div>
                         <h4 className="font-bold text-[#5D4037] text-xs uppercase tracking-wide mb-1">
                            {ui?.records === '条记录' ? "发现新的个性徽章 ✨" : "New personal badge spotted ✨"}
                         </h4>
                         <p className="text-xs text-[#8D6E63] leading-tight">
                            {ui?.records === '条记录' ? "我们正在学习你的口味。继续记录来解锁。" : "We’re learning your taste. Keep logging to unlock it."}
                         </p>
                     </div>
                 </div>
             )}

             <div className="space-y-3">
                <Button 
                   onClick={() => { onClose(); setTimeout(() => setViewState('badges'), 200); }}
                   className="w-full bg-[#D96D49] hover:bg-[#BF5A38] text-white rounded-full py-6 text-base font-medium flex items-center justify-center gap-2 group shadow-lg shadow-[#D96D49]/20">
                   {ui?.records === '条记录' ? "查看 Milestone" : "View Milestones"}
                   <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Button>
                <button 
                  onClick={onClose}
                  className="w-full py-3 text-[#8D6E63] text-sm font-medium hover:text-[#5D4037] transition-colors"
                >
                   {ui?.records === '条记录' ? "继续记录" : "Keep Logging"}
                </button>
             </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  const PrototypeUnlockModal = ({ show, onClose, imageSrc, showCloseButton, note }: { show: boolean, onClose: () => void, imageSrc: string, showCloseButton?: boolean, note?: string }) => (
    <AnimatePresence>
        {show && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-6"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, y: 20, opacity: 0 }}
                    animate={{ scale: 1, y: 0, opacity: 1 }}
                    exit={{ scale: 0.9, y: 20, opacity: 0 }}
                    transition={{ type: "spring", bounce: 0.4 }}
                    className="relative bg-transparent"
                    onClick={(e) => e.stopPropagation()}
                >
                     {/* Transparent Close Hotspot - Overlays the baked-in X in the image */}
                     {showCloseButton && (
                         <button 
                            onClick={onClose}
                            className="absolute top-2 right-2 w-16 h-16 z-50 cursor-pointer bg-transparent outline-none"
                            aria-label="Close"
                         />
                     )}

                    <ImageWithFallback 
                        src={imageSrc} 
                        alt="Unlock Badge"
                        className={`w-full h-auto ${showCloseButton ? 'shadow-none' : 'drop-shadow-2xl rounded-2xl'}`}
                    />

                    {/* Note - Only text, no background container */}
                    {note && (
                        <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="mt-6 text-center z-10"
                        >
                            <p className="text-white/90 text-lg font-medium tracking-wide drop-shadow-md">
                                {note}
                            </p>
                        </motion.div>
                    )}
                </motion.div>
            </motion.div>
        )}
    </AnimatePresence>
  );

  const StickerbookTeaser = ({ title, description }: { title: string, description: string }) => (
    <div className={`w-full ${THEME.cardBg} border ${THEME.border} rounded-xl p-5 relative overflow-hidden group text-left shadow-sm`}>
      <div className="flex items-center justify-between relative z-10">
        <div className="text-left pr-4">
          <h3 className={`font-serif ${THEME.textPrimary} text-lg mb-1`}>{title}</h3>
          <p className={`${THEME.textSecondary} text-xs leading-relaxed max-w-[180px]`}>{description}</p>
        </div>
        <div className="shrink-0 w-16 h-16 border-2 border-dashed border-[#D96D49]/40 bg-white/50 rounded-full flex items-center justify-center rotate-3 group-hover:rotate-6 transition-transform duration-300">
          <span className="text-[#D96D49]/60 font-serif font-bold text-lg tracking-widest">???</span>
        </div>
      </div>
      <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#D96D49]/5 rounded-full blur-xl"></div>
    </div>
  );

  const PrototypeUnlockDetailPage = ({ onBack, t }: { onBack: () => void, t: any }) => (
    <div className="flex flex-col h-full bg-[#FDF6F0] relative animate-in slide-in-from-right duration-300">
        <div className="px-6 py-4 flex items-center justify-between border-b border-[#E6D0C3]/30 bg-[#FDF6F0] sticky top-0 z-10">
            <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-black/5 transition-colors">
                <ArrowLeft size={24} className="text-[#5D4037]" />
            </button>
            <h1 className="text-lg font-medium font-serif text-[#5D4037]">Unlock State</h1>
            <div className="w-10"></div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-8">
            <div className="flex flex-col items-center mb-8">
                 <div className="w-32 h-32 relative mb-6">
                     <div className="absolute inset-0 bg-[#D96D49]/20 rounded-full animate-ping"></div>
                     <div className="relative w-full h-full bg-white rounded-full border-4 border-[#D96D49] flex items-center justify-center shadow-xl overflow-hidden">
                        <ImageWithFallback 
                            src={chiliChaserImage} 
                            alt="Spicy Warrior"
                            className="w-full h-full object-cover"
                        />
                     </div>
                     <div className="absolute -bottom-2 -right-2 bg-[#F9A825] text-white p-2 rounded-full shadow-lg border-2 border-white">
                        <Sparkles size={20} fill="currentColor" />
                     </div>
                 </div>
                 
                 <h2 className="text-2xl font-serif font-bold text-[#5D4037] mb-2 text-center">Spicy Warrior</h2>
                 <p className="text-[#D96D49] font-bold text-sm uppercase tracking-wider mb-4">Persona Unlocked</p>
                 
                 <p className="text-[#8D6E63] text-center leading-relaxed text-sm max-w-xs">
                    You've logged <strong>4 spicy dishes</strong> recently. Your taste profile is evolving!
                 </p>
            </div>

            <div className="space-y-4">
                <div className="bg-white p-5 rounded-xl border border-[#E6D0C3] shadow-sm">
                    <h3 className="font-bold text-[#5D4037] text-sm mb-3 flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-[#43A047]" />
                        Unlock Conditions Met
                    </h3>
                    <div className="space-y-3">
                         <div className="flex items-center justify-between text-xs">
                             <span className="text-[#8D6E63]">Spicy Dish Frequency</span>
                             <span className="font-mono font-bold text-[#5D4037]">4 / 4</span>
                         </div>
                         <div className="h-1.5 bg-[#E6D0C3]/30 rounded-full overflow-hidden">
                             <div className="h-full bg-[#43A047] w-full"></div>
                         </div>
                         
                         <div className="flex items-center justify-between text-xs pt-1">
                             <span className="text-[#8D6E63]">Recent Log Consistency</span>
                             <span className="font-mono font-bold text-[#5D4037]">100%</span>
                         </div>
                         <div className="h-1.5 bg-[#E6D0C3]/30 rounded-full overflow-hidden">
                             <div className="h-full bg-[#43A047] w-full"></div>
                         </div>
                    </div>
                </div>

                <div className="bg-[#FFF8E1] p-5 rounded-xl border border-[#FFE0B2]">
                    <h3 className="font-bold text-[#F57C00] text-sm mb-2">Rewards</h3>
                    <ul className="space-y-2 text-sm text-[#5D4037]">
                        <li className="flex items-center gap-2">
                            <span className="text-lg">🎨</span>
                            <span>Theme Color: <span className="font-bold">Spicy Red</span></span>
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="text-lg">🏷️</span>
                            <span>Title: <span className="font-bold">Chili Chaser</span></span>
                        </li>
                    </ul>
                </div>
            </div>
            
            <div className="mt-8 text-center">
                 <p className="text-xs text-[#8D6E63]/60">This is a demonstration of the detailed unlock view.</p>
            </div>
        </div>
    </div>
  );