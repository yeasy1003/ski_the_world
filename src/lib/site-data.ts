import type { Locale } from "@/src/lib/locale";

export type NavigationItem = {
  href: string;
  label: string;
};

export type ProductPillar = {
  title: string;
  description: string;
  accent: string;
};

export type ResortCard = {
  slug?: string;
  name: string;
  region: string;
  terrain: string;
  seasonWindow: string;
  access: string;
  highlight: string;
  goodFor: string;
};

export type RecordField = {
  name: string;
  type: string;
  required: boolean;
  description: string;
};

export type SeasonSummary = {
  season: string;
  skiDays: number;
  duration: string;
  distance: string;
  effective: string;
  favorite: string;
};

export type ComparisonMetric = {
  label: string;
  current: number;
  previous: number;
  unit: string;
  summary: string;
};

export type ResortDetailProfile = {
  cluster: string;
  headline: string;
  summary: string;
  strengths: string[];
  tripDesign: string[];
  watchouts: string[];
};

type ResortTranslation = Pick<ResortCard, "name" | "region" | "terrain" | "seasonWindow" | "access" | "highlight" | "goodFor">;

const resortTranslations: Record<string, ResortTranslation> = {
  wanlong: {
    name: "万龙",
    region: "河北崇礼",
    terrain: "速度型压雪道、竞技氛围强、适合整天刷圈",
    seasonWindow: "11 月至 3 月",
    access: "北京高铁 + 崇礼接驳",
    highlight: "造雪和整备都很强，是崇礼最偏运动型、最容易滑出节奏的山之一。",
    goodFor: "中高级滑手、刻滑周末、训练型出行"
  },
  "genting-secret-garden": {
    name: "云顶",
    region: "河北崇礼",
    terrain: "混合压雪道、公园流线、赛事基础设施成熟",
    seasonWindow: "11 月下旬至 4 月初",
    access: "北京高铁 + 太子城接驳",
    highlight: "在崇礼里属于比较均衡的目的地，既能进步，也更容易安排完整度假节奏。",
    goodFor: "混合水平同行、进阶型旅行、目的地周末"
  },
  "snow-ruyi": {
    name: "雪如意",
    region: "河北崇礼",
    terrain: "奥运场馆景观滑行、巡航型压雪道",
    seasonWindow: "12 月至 3 月",
    access: "太子城高铁 + 奥运核心区接驳",
    highlight: "地标感很强，适合把滑雪、观景和社交体验放在同一趟行程里。",
    goodFor: "短途出发、奥运场馆打卡、社交型雪日"
  },
  thaiwoo: {
    name: "太舞",
    region: "河北崇礼",
    terrain: "度假区型混合地形、村落配套完整、节奏轻松",
    seasonWindow: "11 月至 3 月",
    access: "北京高铁 + 雪场接驳",
    highlight: "如果你在意住、吃、滑形成一个完整闭环，太舞依然是崇礼最完整的选择之一。",
    goodFor: "目的地周末、混合水平、度假型停留"
  },
  fulong: {
    name: "富龙",
    region: "河北崇礼",
    terrain: "城镇近场压雪道、夜场、低摩擦日常刷雪",
    seasonWindow: "11 月至 3 月",
    access: "崇礼站 + 短距离城市接驳",
    highlight: "对周末党最友好，进出山和吃住安排都更轻，适合高频滑雪。",
    goodFor: "周末滑手、首次崇礼、夜场需求"
  },
  "cuiyunshan-galaxy": {
    name: "翠云山",
    region: "河北崇礼",
    terrain: "更安静的雪道组合、家庭坡和轻松节奏",
    seasonWindow: "12 月至 3 月",
    access: "北京高铁 + 崇礼接驳",
    highlight: "比最热门的山头更松弛，适合想避开高峰、慢慢滑的一天。",
    goodFor: "家庭出行、低压力周末、恢复型雪日"
  },
  dolomiti: {
    name: "多乐美地",
    region: "河北崇礼",
    terrain: "紧凑雪道、教学友好、适合专项练习",
    seasonWindow: "12 月至 3 月",
    access: "北京自驾 + 雪场接驳",
    highlight: "规模不大，但节奏高效，特别适合教学、练基本功和短时高质量训练。",
    goodFor: "初学者、教练课、目标型进步"
  },
  shixuechuan: {
    name: "拾雪川",
    region: "河北崇礼",
    terrain: "新一些的初中级覆盖、巡航空间更宽",
    seasonWindow: "12 月至 3 月",
    access: "北京高铁 + 崇礼接驳",
    highlight: "适合补足崇礼目的地组合，在不想去最拥挤雪场时提供一个更轻松的选择。",
    goodFor: "新手、探索型周末、慢节奏同行"
  },
  koktokay: {
    name: "可可托海",
    region: "新疆阿勒泰",
    terrain: "长落差、干雪、目的地级的大山节奏",
    seasonWindow: "11 月至 4 月",
    access: "富蕴机场 + 雪场接驳",
    highlight: "国内最有大山感的目的地之一，垂直落差和节奏都明显更严肃。",
    goodFor: "进阶滑手、追雪旅行、垂直落差偏好者"
  },
  jikepulin: {
    name: "吉克普林",
    region: "新疆阿勒泰",
    terrain: "天然雪、林线、禾木周边的大地形",
    seasonWindow: "12 月初至 4 月中",
    access: "阿勒泰机场 + 禾木接驳",
    highlight: "自然雪质量和目的地感都很强，是国内最值得专门飞过去的雪区之一。",
    goodFor: "粉雪爱好者、目的地旅行、冒险型同伴"
  },
  jiangjunshan: {
    name: "将军山",
    region: "新疆阿勒泰",
    terrain: "城市近场压雪道、日常刷圈效率高",
    seasonWindow: "12 月至 3 月",
    access: "阿勒泰市区 + 短驳",
    highlight: "新疆里非常适合高频日滑，物流简单，滑雪和城市住宿可以分离安排。",
    goodFor: "日常滑行、混合水平、短期阿勒泰停留"
  },
  "silk-road": {
    name: "丝绸之路",
    region: "新疆乌鲁木齐",
    terrain: "林线压雪道、初中级友好、城市近郊度假区",
    seasonWindow: "12 月至 3 月",
    access: "乌鲁木齐 + 公路接驳",
    highlight: "是新疆里最适合低摩擦亲子和短假期出行的雪场之一。",
    goodFor: "家庭、短假期、热身型旅行"
  },
  "songhua-lake": {
    name: "松花湖",
    region: "东北吉林",
    terrain: "长压雪道、湖景、度假区循环顺畅",
    seasonWindow: "11 月至 3 月",
    access: "吉林/长春接驳",
    highlight: "东北里整体完成度很高，滑行体验和度假区流线都比较成熟。",
    goodFor: "中级滑手、高频周末、度假型滑雪"
  },
  beidahu: {
    name: "北大湖",
    region: "东北吉林",
    terrain: "竞技型雪道、落差更强、训练友好",
    seasonWindow: "11 月至 3 月",
    access: "吉林/长春接驳",
    highlight: "国内标志性的运动型雪场之一，线条更硬朗，也更适合认真滑。",
    goodFor: "高阶滑手、刻滑、竞速训练"
  },
  changbaishan: {
    name: "长白山",
    region: "东北长白山",
    terrain: "度假区一体化压雪道、家庭友好",
    seasonWindow: "11 月至 3 月",
    access: "长白山机场 + 雪场接驳",
    highlight: "更像完整假期目的地，适合把滑雪、酒店和非滑雪成员体验放在一起。",
    goodFor: "家庭、节假日旅行、混合非滑雪人群"
  },
  "niseko-united": {
    name: "二世谷",
    region: "日本北海道",
    terrain: "粉雪资源稳定，适合混合水平滑手",
    seasonWindow: "12 月至 3 月",
    access: "札幌新千岁机场 + 巴士接驳",
    highlight: "粉雪稳定，目的地型基础设施成熟，适合多日停留。",
    goodFor: "回访型旅行、多人同行、混合水平"
  },
  "nozawa-onsen": {
    name: "野泽温泉",
    region: "日本长野",
    terrain: "长距离压雪道、林间路线和顺手的中级流线",
    seasonWindow: "12 月至 4 月",
    access: "东京铁路 + 雪场接驳",
    highlight: "传统村落氛围强，滑完之后的步行体验也完整。",
    goodFor: "中级滑手、文化体验型行程"
  },
  "whistler-blackcomb": {
    name: "惠斯勒黑梳山",
    region: "加拿大不列颠哥伦比亚",
    terrain: "大规模高山地形与显著垂直落差",
    seasonWindow: "11 月至 5 月",
    access: "温哥华机场 + 公路接驳",
    highlight: "大山地进阶空间充足，也适合较长的目的地型旅行。",
    goodFor: "进阶滑手、长住型旅行"
  },
  verbier: {
    name: "韦尔比耶",
    region: "瑞士瓦莱州",
    terrain: "高海拔陡坡地形和成熟的野雪文化",
    seasonWindow: "12 月至 4 月",
    access: "日内瓦铁路 + 山地接驳",
    highlight: "高端滑雪目的地，地形严肃，国际化程度高。",
    goodFor: "高阶滑手、高预算目的地旅行"
  }
};

const resortSlugByCanonicalName: Record<string, string> = {
  Wanlong: "wanlong",
  "Genting Secret Garden": "genting-secret-garden",
  "Snow Ruyi": "snow-ruyi",
  Thaiwoo: "thaiwoo",
  Fulong: "fulong",
  "Cuiyunshan Galaxy": "cuiyunshan-galaxy",
  Dolomiti: "dolomiti",
  Shixuechuan: "shixuechuan",
  Koktokay: "koktokay",
  Jikepulin: "jikepulin",
  Jiangjunshan: "jiangjunshan",
  "Silk Road": "silk-road",
  "Songhua Lake": "songhua-lake",
  Beidahu: "beidahu",
  Changbaishan: "changbaishan",
  "Niseko United": "niseko-united",
  "Nozawa Onsen": "nozawa-onsen",
  "Whistler Blackcomb": "whistler-blackcomb",
  Verbier: "verbier"
};

export function getNavigation(locale: Locale): NavigationItem[] {
  if (locale === "zh") {
    return [
      { href: "/", label: "概览" },
      { href: "/resorts", label: "雪场" },
      { href: "/plan", label: "计划" },
      { href: "/records", label: "记录" },
      { href: "/review", label: "回顾" }
    ];
  }

  return [
    { href: "/", label: "Overview" },
    { href: "/resorts", label: "Resorts" },
    { href: "/plan", label: "Plan" },
    { href: "/records", label: "Records" },
    { href: "/review", label: "Review" }
  ];
}

export function getProductPillars(locale: Locale): ProductPillar[] {
  if (locale === "zh") {
    return [
      {
        title: "雪场发现",
        description: "通过人工整理的雪场笔记，帮助用户在订票前比较地形气质、出行摩擦和旅行适配度。",
        accent: "松绿"
      },
      {
        title: "可持续的滑雪日志",
        description: "手动记录和飞书导入结合，能持续积累完整雪季数据，而不是散落的碎片。",
        accent: "陶土"
      },
      {
        title: "雪季回放",
        description: "每个雪季都应该变成一个叙事：总量、最佳单次、最常去的山，以及同比变化。",
        accent: "钴蓝"
      }
    ];
  }

  return [
    {
      title: "Resort discovery",
      description:
        "Curated resort notes help a skier compare terrain feel, access friction, and trip fit before booking.",
      accent: "Emerald"
    },
    {
      title: "Durable ski logbook",
      description:
        "Manual entry and Feishu imports make it easy to keep a complete season record with useful metrics.",
      accent: "Terracotta"
    },
    {
      title: "Season replay",
      description:
        "Each season becomes a narrative with totals, best sessions, favorite mountains, and year-over-year movement.",
      accent: "Cobalt"
    }
  ];
}

export function getFeatureTracks(locale: Locale) {
  if (locale === "zh") {
    return [
      {
        name: "发现",
        summary: "按地区、地形风格和旅行方式筛选首批雪场。",
        href: "/resorts"
      },
      {
        name: "计划",
        summary: "根据时间、预算和水平生成一份务实的滑雪行程。",
        href: "/plan"
      },
      {
        name: "记录",
        summary: "记录每次滑雪的时长、里程和有效雪时。",
        href: "/records"
      },
      {
        name: "回顾",
        summary: "按雪季做趋势对比，快速看出变化。",
        href: "/review"
      }
    ];
  }

  return [
    {
      name: "Discover",
      summary: "Filter seeded resorts by region, terrain profile, and trip style.",
      href: "/resorts"
    },
    {
      name: "Plan",
      summary: "Turn time, budget, and ability into a practical ski trip outline.",
      href: "/plan"
    },
    {
      name: "Log",
      summary: "Capture ski days with duration, distance, and effective ski time.",
      href: "/records"
    },
    {
      name: "Review",
      summary: "Compare seasons and understand progress at a glance.",
      href: "/review"
    }
  ];
}

export function getImportSteps(locale: Locale) {
  if (locale === "zh") {
    return [
      {
        step: "01",
        title: "准备一个稳定的多维表格视图",
        detail: "当前只接受一种稳定视图，这样字段解析和去重规则才能保持可控。"
      },
      {
        step: "02",
        title: "由用户手动触发导入",
        detail: "把导入时机交给用户自己决定，这样更容易建立信任，也更方便排查问题。"
      },
      {
        step: "03",
        title: "回看合并后的日志",
        detail: "导入记录会和手动记录并列出现，用户仍然可以在回顾生成前再做修正。"
      }
    ];
  }

  return [
      {
        step: "01",
        title: "Prepare a stable Bitable view",
        detail:
          "The current product expects one consistent view so column parsing and deduplication stay deterministic."
    },
      {
        step: "02",
        title: "Trigger import on demand",
        detail:
          "A skier decides when records should be pulled, which keeps trust and debugging simple."
    },
    {
      step: "03",
      title: "Review the merged logbook",
      detail:
        "Imported sessions land beside manual entries and can still be edited before the season recap is generated."
    }
  ];
}

export function getPlanningPrinciples(locale: Locale) {
  if (locale === "zh") {
    return [
      {
        title: "先匹配真实滑手，而不是幻想中的自己",
        description: "推荐结果应该反映真实水平、对不同地形的信心，以及对复杂行程的容忍度。"
      },
      {
        title: "优先保证完整的旅行日",
        description: "好的滑雪旅行不只看雪，也看接驳、租赁、住宿密度以及真正能滑的时间。"
      },
      {
        title: "把历史日志当成记忆层",
        description: "过去的滑雪记录应该影响未来规划，暴露用户偏好的雪场类型和真实日均强度。"
      }
    ];
  }

  return [
    {
      title: "Fit the skier, not the fantasy",
      description:
        "Trip recommendations should reflect real ability, confidence on different terrain, and appetite for logistics."
    },
    {
      title: "Favor complete travel days",
      description:
        "A good ski trip balances transfer time, rental flow, lodging density, and actual snow time."
    },
    {
      title: "Use the season logbook as memory",
      description:
        "Past ski days should shape future planning by exposing favorite resort types and realistic day lengths."
    }
  ];
}

export function getSampleItinerary(locale: Locale) {
  if (locale === "zh") {
    return [
      {
        day: "第 1 天",
        title: "出发与安顿",
        detail: "到达、进山、入住、领租赁设备，把第一晚做成低摩擦的落地日。"
      },
      {
        day: "第 2 天",
        title: "校准滑行日",
        detail: "先从熟悉地形开始，判断身体状态和天气条件，并把第一条记录记清楚。"
      },
      {
        day: "第 3 天",
        title: "优先地形日",
        detail: "把最好的天气窗口留给最重要的地形和目标体验。"
      },
      {
        day: "第 4 天",
        title: "留出退出缓冲",
        detail: "给打包和返程留足余量，而不是为了多滑几圈把最后一天压得过紧。"
      }
    ];
  }

  return [
    {
      day: "Day 1",
      title: "Travel and settle",
      detail:
        "Arrive, transfer to the resort, check in, collect rentals, and keep the first night low-friction."
    },
    {
      day: "Day 2",
      title: "Calibration ski day",
      detail:
        "Start on familiar terrain, gauge legs and conditions, and log the first session cleanly."
    },
    {
      day: "Day 3",
      title: "Priority terrain day",
      detail:
        "Use the strongest weather window for the terrain that matters most to the skier."
    },
    {
      day: "Day 4",
      title: "Exit with margin",
      detail:
        "Leave buffer for packing, return logistics, and a clean journey home instead of squeezing a risky final lap."
    }
  ];
}

export function getRecordFields(locale: Locale): RecordField[] {
  const descriptions =
    locale === "zh"
      ? [
          "滑雪日期，也是雪季归属的锚点。",
          "会显示在日志和回顾页里的雪场名称。",
          "用于还原一天滑雪节奏的开始时间。",
          "当导入数据不完整时，可用于校验总时长。",
          "本次运动或滑雪的总时长。",
          "用于跨单次、跨雪季比较的滑行里程。",
          "扣除无效等待时间后，更接近真实下滑量的有效雪时。",
          "记录天气、状态、同伴或训练重点的简短备注。"
        ]
      : [
          "The ski session date and the anchor for season grouping.",
          "Mountain or resort label shown in the logbook and review pages.",
          "Useful for reconstructing the shape of a ski day.",
          "Allows total duration checks when imported data is incomplete.",
          "Total moving or sport time for the session.",
          "Estimated or imported ski distance for comparison across sessions.",
          "Lift-adjusted ski time that better reflects real downhill volume.",
          "Short memory fragment for conditions, legs, friends, or experiments."
        ];

  return [
    { name: "date", type: "date", required: true, description: descriptions[0] },
    { name: "resort_name", type: "text", required: true, description: descriptions[1] },
    { name: "start_time", type: "time", required: false, description: descriptions[2] },
    { name: "end_time", type: "time", required: false, description: descriptions[3] },
    { name: "duration_minutes", type: "number", required: true, description: descriptions[4] },
    { name: "distance_km", type: "number", required: true, description: descriptions[5] },
    {
      name: "effective_ski_minutes",
      type: "number",
      required: true,
      description: descriptions[6]
    },
    { name: "notes", type: "text", required: false, description: descriptions[7] }
  ];
}

export function localizeResort<T extends ResortCard>(locale: Locale, resort: T): T {
  if (locale === "en" || !resort.slug) {
    return resort;
  }

  const translated = resortTranslations[resort.slug];

  if (!translated) {
    return resort;
  }

  return {
    ...resort,
    ...translated
  };
}

function getResortSlugFromId(resortId?: string | null) {
  if (!resortId) {
    return null;
  }

  return resortId.replace(/^resort_/, "").replaceAll("_", "-");
}

export function getLocalizedResortName(locale: Locale, resortName: string, resortId?: string | null) {
  if (locale === "en") {
    return resortName;
  }

  const slug = getResortSlugFromId(resortId) ?? resortSlugByCanonicalName[resortName];
  const translated = slug ? resortTranslations[slug] : undefined;

  return translated?.name ?? resortName;
}

export function getResortClusterLabel(locale: Locale, slug: string) {
  const clusters =
    locale === "zh"
      ? {
          chongli: "崇礼",
          xinjiang: "新疆",
          northeast: "东北",
          overseas: "海外参照"
        }
      : {
          chongli: "Chongli",
          xinjiang: "Xinjiang",
          northeast: "Northeast",
          overseas: "Overseas"
        };

  if (["wanlong", "genting-secret-garden", "snow-ruyi", "thaiwoo", "fulong", "cuiyunshan-galaxy", "dolomiti", "shixuechuan"].includes(slug)) {
    return clusters.chongli;
  }

  if (["koktokay", "jikepulin", "jiangjunshan", "silk-road"].includes(slug)) {
    return clusters.xinjiang;
  }

  if (["songhua-lake", "beidahu", "changbaishan"].includes(slug)) {
    return clusters.northeast;
  }

  return clusters.overseas;
}

export function getResortDetailProfile(locale: Locale, slug: string): ResortDetailProfile {
  const profiles =
    locale === "zh"
      ? {
          defaults: {
            chongli: {
              cluster: "崇礼",
              headline: "高频短途滑雪的核心目的地带。",
              summary: "适合高铁周末、双山联滑和不断回访的雪季节奏，重点在低摩擦、可重复和强可比性。",
              strengths: ["北京出发的时间成本低", "雪场之间组合灵活", "适合把高频记录沉淀进雪季档案"],
              tripDesign: ["适合 2 到 3 天周末滑行", "可以根据水平和同伴搭配不同雪场", "更适合用连续记录看出一整个雪季节奏"],
              watchouts: ["节假日和热门时段人流明显", "不同雪场气质差异大，适合先选目标再订住处", "更适合短频快，不一定适合纯目的地沉浸式长住"]
            },
            xinjiang: {
              cluster: "新疆",
              headline: "更像一次真正的目的地滑雪旅行。",
              summary: "雪质、自然地形和目的地感都更强，适合围绕几天完整旅行去安排，而不是单纯周末刷山。",
              strengths: ["自然雪条件更有吸引力", "地形和旅行记忆都更强", "适合高质量多日滑雪"],
              tripDesign: ["更适合 4 天以上的完整行程", "要提前考虑机场、地面接驳和天气窗口", "适合围绕一个核心雪区深度停留"],
              watchouts: ["出行链路更长", "天气波动对行程影响更明显", "更适合明确目标型滑手或目的地度假人群"]
            },
            northeast: {
              cluster: "东北",
              headline: "成熟度较高的度假与训练双重选择。",
              summary: "雪场整体完成度更高，既能承接家庭度假，也能覆盖更认真滑雪的人群，是国内冬季高频出行的重要带。",
              strengths: ["住宿与度假区流线更完整", "训练型和家庭型雪场都比较成熟", "适合把滑雪和假期安排结合起来"],
              tripDesign: ["适合 3 到 5 天短假期", "更容易在滑雪之外补充住宿和休闲体验", "适合多个水平混合同行"],
              watchouts: ["旺季价格波动明显", "热门度假区高峰期拥挤", "不同雪场在运动属性与度假属性上差别很大"]
            },
            overseas: {
              cluster: "海外参照",
              headline: "用成熟目的地当作体验上限的参照系。",
              summary: "这些雪场更多用来帮助产品建立对照和灵感，不只是目的地列表，也是国内雪场体验的参照系。",
              strengths: ["目的地成熟", "旅行体验完整", "有助于建立更高质量的雪场比较标准"],
              tripDesign: ["适合围绕一整趟目的地旅行设计", "更依赖提前订票和住宿组合", "可以作为国内雪场对比的参考样本"],
              watchouts: ["预算和计划成本更高", "跨国出行变量更多", "更适合提前很久规划"]
            }
          },
          overrides: {
            wanlong: {
              headline: "崇礼里偏运动型的一座山。",
              summary: "如果你优先考虑刷圈效率、压雪道节奏和认真滑雪的感觉，万龙通常比“度假感”更强。",
              strengths: ["更容易滑出训练节奏", "适合中高级滑手连续刷圈", "对刻滑和高速巡航更友好"],
              tripDesign: ["适合目标明确的 2 天周末", "更适合和同样认真滑的人同行", "适合连续记录单次强度变化"],
              watchouts: ["对初学者和纯休闲出行不一定最友好", "高峰时段热门缆车压力会更集中", "如果更看重度假配套，可以和其他崇礼雪场交替安排"]
            },
            "genting-secret-garden": {
              headline: "更均衡的崇礼目的地选择。",
              summary: "能兼顾滑行、度假区氛围和停留完整度，适合想要稳妥安排一次完整滑雪周末的人。",
              strengths: ["运动与停留体验更均衡", "对混合水平同行更友好", "更适合做一站式度假安排"],
              tripDesign: ["适合双人或小团体周末", "可作为崇礼首次目的地", "适合把滑行和住店体验打包安排"],
              watchouts: ["如果只追求最硬核滑行，可能不如更运动型雪场直接", "热门周末需要更早锁定住宿", "体验会更依赖整体度假区节奏"]
            },
            thaiwoo: {
              headline: "把滑雪和度假配套真正打通的一站式选择。",
              summary: "如果你需要住、吃、滑、社交都在一个目的地里完成，太舞的完整性会比单纯一座山更重要。",
              strengths: ["配套成熟", "适合多天停留", "适合多人和混合水平同行"],
              tripDesign: ["适合 2 到 4 天目的地周末", "适合家庭、朋友和团队混合同行", "更适合把滑雪当作完整度假体验的一部分"],
              watchouts: ["如果只看纯滑行效率，不一定是最锋利的选择", "热门时间段目的地感强但也更忙", "预算通常会随完整度一起上升"]
            },
            koktokay: {
              headline: "国内最接近大山目的地感的雪场之一。",
              summary: "可可托海的吸引力不只是雪场参数，而是明显更垂直、更严肃、更值得专程飞过去的整体体验。",
              strengths: ["垂直落差和大山感突出", "更适合明确目标型滑手", "目的地记忆点非常强"],
              tripDesign: ["适合 4 到 6 天深度停留", "行程要为天气窗口留出弹性", "适合把滑行强度和旅行内容一起安排"],
              watchouts: ["交通链路更长", "对身体状态和天气依赖更明显", "更适合认真规划而不是临时起意"]
            },
            jikepulin: {
              headline: "新疆自然雪与目的地氛围结合得最完整的选择之一。",
              summary: "吉克普林的魅力来自雪本身，也来自禾木一带的整体环境，是非常典型的“值得专门去一次”的雪区。",
              strengths: ["天然雪体验更强", "目的地气质独特", "更适合喜欢雪质和旅行感并重的人"],
              tripDesign: ["适合完整假期", "适合围绕一个雪区慢慢滑", "更适合小团队或志同道合的同伴组合"],
              watchouts: ["远程目的地对行程组织要求更高", "旺季热度和交通资源都需要前置安排", "更适合准备充分之后去体验"]
            },
            "songhua-lake": {
              headline: "东北里完成度很高、适合重复回访的度假型雪场。",
              summary: "松花湖的强项不是某一条单独指标，而是整体体验均衡，适合做稳定、舒服、可复用的滑雪假期。",
              strengths: ["度假区体验成熟", "中级滑手友好", "高频周末和短假期都比较稳"],
              tripDesign: ["适合 3 天左右短假期", "适合情侣和小家庭", "适合把滑雪和放松安排在一起"],
              watchouts: ["如果只追求竞技和训练属性，可能不是最极致的选择", "旺季热门时段会更偏度假区节奏", "更适合稳定舒适而非极限刺激"]
            },
            beidahu: {
              headline: "东北更偏运动型、训练型的代表雪场。",
              summary: "北大湖更容易让人联想到认真滑、认真练，以及更鲜明的竞技取向，而不仅仅是度假感。",
              strengths: ["线条更干净直接", "适合训练和专项提升", "对进阶滑手吸引力更强"],
              tripDesign: ["适合围绕训练目标安排 3 到 4 天行程", "适合和滑行水平接近的人同行", "适合对比单次强度和状态变化"],
              watchouts: ["休闲度假人群感受可能不如综合型雪场柔和", "更看重滑行本身而非配套氛围", "更适合明确目标而不是随性出发"]
            },
            changbaishan: {
              headline: "把滑雪假期做成完整家庭旅行的代表目的地。",
              summary: "长白山的核心吸引力在于它不只服务滑雪者，也能同时服务酒店度假、亲子和非滑雪成员。",
              strengths: ["假期感最完整", "家庭和混合人群适配度高", "适合节假日成套出行"],
              tripDesign: ["适合 3 到 5 天完整家庭行程", "可以把滑雪与温泉、酒店和休闲配套结合", "适合非滑雪人群一起参加"],
              watchouts: ["在纯运动维度上不一定最突出", "节假日预算和人流都会上升", "更适合度假优先而不是训练优先"]
            },
            "niseko-united": {
              headline: "目的地型粉雪体验的经典参照。",
              summary: "二世谷的价值不只是粉雪，更是成熟度极高的目的地基础设施和清晰的目的地节奏。",
              strengths: ["粉雪稳定", "多日停留体验成熟", "适合作为国际雪场体验参照"],
              tripDesign: ["适合围绕一个雪季假期完整规划", "适合多人同行和多日停留", "适合对比国内外目的地差异"],
              watchouts: ["热门时段价格和人流都会明显上升", "需要更早规划预算和住宿", "更适合目的地旅行而不是短途高频"]
            },
            "nozawa-onsen": {
              headline: "滑雪与山间村落生活结合得很好的经典目的地。",
              summary: "如果你要的不只是滑雪本身，而是滑完之后的步行村落、泡汤和完整节奏，野泽温泉会更有魅力。",
              strengths: ["村落氛围完整", "滑雪之外的体验很强", "适合更松弛的多日停留"],
              tripDesign: ["适合慢节奏 3 到 4 天停留", "适合情侣和朋友同行", "适合把雪场体验和目的地体验一起安排"],
              watchouts: ["如果只追求地形刺激，不一定是最优先的海外目的地", "体验更偏完整节奏而非单次爆发", "住宿选择和动线更需要提前安排"]
            },
            verbier: {
              headline: "高海拔、高难度、高预算的目的地样本。",
              summary: "韦尔比耶更像一个体验上限样本，它对技术、预算和旅行投入的要求都更高。",
              strengths: ["高海拔和严肃地形", "国际化目的地成熟", "是高阶滑雪体验的重要参照"],
              tripDesign: ["适合预算和能力都更明确的人群", "更适合完整目的地旅行", "适合和更严肃的滑雪目标绑定"],
              watchouts: ["预算门槛更高", "不适合作为普适型目的地样本", "更适合对高阶地形有明确需求的滑手"]
            }
          }
        }
      : {
          defaults: {
            chongli: {
              cluster: "Chongli",
              headline: "The core domestic zone for high-frequency weekend skiing.",
              summary: "Low-friction rail access, repeatable ski days, and clear mountain differences make Chongli the most practical season-long loop for Beijing-based skiers.",
              strengths: ["Short travel chain from Beijing", "Easy to compare multiple mountains in one season", "Works well for repeat logging and incremental progress"],
              tripDesign: ["Best for two- to three-day ski weekends", "Pick the mountain by skier intent first, lodging second", "Strong fit for building a repeatable season habit"],
              watchouts: ["Holiday traffic changes the experience sharply", "Mountain personalities vary more than the map suggests", "Best for frequent short trips rather than one immersive destination week"]
            },
            xinjiang: {
              cluster: "Xinjiang",
              headline: "More destination journey than quick-hit weekend.",
              summary: "Snow quality, terrain feel, and destination memory all become stronger here, which makes the trip design more deliberate and more rewarding.",
              strengths: ["Higher destination value", "Stronger natural snow appeal", "Better fit for multi-day ski travel"],
              tripDesign: ["Give the trip at least four days", "Leave room for flights, transfers, and weather", "Choose one zone and stay with it rather than rushing"],
              watchouts: ["Longer travel chain", "Weather matters more", "Best for skiers with a clear destination objective"]
            },
            northeast: {
              cluster: "Northeast",
              headline: "The most mature mix of resort comfort and serious domestic skiing.",
              summary: "The Northeast covers both family vacation flow and stronger sport-oriented mountains, which makes it one of the most versatile domestic winter regions.",
              strengths: ["More complete resort circulation", "Good mix of family and training-oriented mountains", "Strong fit for short winter holidays"],
              tripDesign: ["Works well for three- to five-day holidays", "Easy to combine skiing with lodging and leisure", "Good for mixed-ability groups"],
              watchouts: ["Peak-season pricing swings more", "Popular resorts get crowded fast", "Mountain personalities vary sharply between sport and vacation use"]
            },
            overseas: {
              cluster: "Overseas",
              headline: "Useful reference points for what a fully mature destination feels like.",
              summary: "These mountains are not just extra items in the catalog. They help define the quality bar and the comparison standard for the rest of the product.",
              strengths: ["Highly mature destination experience", "Useful benchmark for comparison", "Helpful for shaping what the product should explain clearly"],
              tripDesign: ["Best for fully planned destination trips", "Bundle flights, lodging, and ski flow together", "Useful as a quality reference against domestic trips"],
              watchouts: ["Higher budget and planning cost", "More travel variables", "Best when planned well in advance"]
            }
          },
          overrides: {
            wanlong: {
              headline: "One of Chongli's most sport-first mountains.",
              summary: "Wanlong feels sharper when the goal is real ski rhythm, cleaner carving laps, and a more training-oriented mountain day.",
              strengths: ["Easy to ski with intent", "Strong fit for intermediates and above", "Good mountain for tracking session quality over time"],
              tripDesign: ["Best for purposeful two-day weekends", "Works best with skiers who care about the skiing itself", "Good for comparing effort and pace across sessions"],
              watchouts: ["Less ideal for beginners or pure resort leisure", "Peak lift pressure can feel concentrated", "Not always the best fit if resort atmosphere matters more than the skiing"]
            },
            "genting-secret-garden": {
              headline: "A more balanced Chongli destination.",
              summary: "Genting Secret Garden balances skiing, resort flow, and destination completeness better than the most sport-only mountains.",
              strengths: ["Balanced ski and stay experience", "Good for mixed groups", "Comfortable as a first Chongli destination"],
              tripDesign: ["Best for full weekend trips", "Works for couples and small groups", "Easy to package as one-stop ski stay"],
              watchouts: ["Less direct if pure skiing intensity is the only goal", "Popular weekends require earlier booking", "Experience depends more on the total resort rhythm"]
            },
            thaiwoo: {
              headline: "A complete resort-style ski destination.",
              summary: "Thaiwoo is strongest when the trip needs lodging, dining, social space, and skiing to feel like one integrated destination.",
              strengths: ["Complete resort infrastructure", "Good for multi-day stays", "Works for mixed-ability and multi-person trips"],
              tripDesign: ["Best for two- to four-day destination weekends", "Useful for families and friend groups", "A strong fit when skiing is one part of a broader trip"],
              watchouts: ["Not always the sharpest option for ski-only efficiency", "Popular periods feel busy", "Budget usually rises with the higher destination completeness"]
            },
            koktokay: {
              headline: "One of the clearest domestic big-mountain references.",
              summary: "Koktokay stands out not just on paper, but in how much more vertical, serious, and destination-worthy it feels in practice.",
              strengths: ["Distinct big-mountain feel", "Clear fit for advanced skiers", "Very strong destination memory value"],
              tripDesign: ["Best for four to six days", "Leave space for weather and recovery", "Works best when skiing intensity is a core trip goal"],
              watchouts: ["Longer travel chain", "More dependent on conditions and fitness", "Best for deliberate planning rather than impulse trips"]
            },
            jikepulin: {
              headline: "One of the strongest natural-snow destination trips in China.",
              summary: "Jikepulin combines better snow texture, stronger destination atmosphere, and a sense that the whole trip is built around the mountain.",
              strengths: ["Natural snow appeal", "Stronger destination feeling", "Good fit for powder-minded skiers"],
              tripDesign: ["Best as a full holiday block", "Stay within one snow zone rather than rushing around", "Works for small groups with similar goals"],
              watchouts: ["Remote destination logistics are less forgiving", "Peak-season demand needs earlier planning", "Best with a prepared travel plan"]
            },
            "songhua-lake": {
              headline: "One of the most repeatable vacation-style mountains in the Northeast.",
              summary: "Songhua Lake is strong because the whole experience is balanced, not because one metric dominates everything else.",
              strengths: ["Mature resort loop", "Comfortable for intermediates", "Repeatable for short ski holidays"],
              tripDesign: ["Good for three-day trips", "Works well for couples and small families", "Best when skiing and rest both matter"],
              watchouts: ["Not the purest training-focused option", "Peak periods skew more toward resort rhythm", "Best for stable comfort rather than maximum intensity"]
            },
            beidahu: {
              headline: "A stronger sport-and-training reference in the Northeast.",
              summary: "Beidahu feels more direct and more serious when the goal is sharper skiing, more technical progress, and less resort softness.",
              strengths: ["Cleaner sport feel", "Good for training and progression", "Appeals more to advanced skiers"],
              tripDesign: ["Good for three- to four-day skill-focused trips", "Best with skiers of similar ability", "Useful when session quality matters more than total vacation atmosphere"],
              watchouts: ["Less gentle for pure leisure travelers", "Skews more toward skiing than resort lifestyle", "Best with a clear goal rather than casual drift"]
            },
            changbaishan: {
              headline: "A full family holiday destination that happens to include skiing.",
              summary: "Changbaishan is strongest when the trip has to serve skiers and non-skiers together, not when the mountain alone is the only decision factor.",
              strengths: ["Complete holiday feel", "Strong family fit", "Works well for mixed groups"],
              tripDesign: ["Best for three- to five-day holidays", "Easy to bundle skiing, hotel, and leisure together", "Useful when the group includes non-skiers"],
              watchouts: ["Less sharp on pure sport metrics", "Peak holiday crowding is more visible", "Better for vacation-first planning than training-first travel"]
            },
            "niseko-united": {
              headline: "A classic destination-powder benchmark.",
              summary: "Niseko is valuable not only for the snow itself, but for how complete and repeatable the destination experience has become.",
              strengths: ["Reliable powder appeal", "Mature multi-day destination flow", "Excellent benchmark against domestic trips"],
              tripDesign: ["Best as a fully planned destination trip", "Good for multi-day group travel", "Useful as an international quality reference"],
              watchouts: ["Peak dates change the budget fast", "Crowding becomes part of the equation", "Best when booked early and treated as a true destination trip"]
            },
            "nozawa-onsen": {
              headline: "A mountain-village destination with strong rhythm beyond skiing.",
              summary: "Nozawa Onsen matters because the village, walking rhythm, and after-ski life are all part of the trip, not because the skiing stands alone.",
              strengths: ["Strong village atmosphere", "Memorable after-ski experience", "Good for slower multi-day stays"],
              tripDesign: ["Best for three to four nights", "Works for couples and friends", "Useful when destination atmosphere matters as much as skiing"],
              watchouts: ["Less obvious for pure terrain intensity", "Best when the whole trip pace matters", "Needs earlier coordination for lodging and route flow"]
            },
            verbier: {
              headline: "A high-altitude, high-commitment reference destination.",
              summary: "Verbier is best understood as an upper-bound benchmark in both terrain seriousness and trip investment.",
              strengths: ["Serious high-alpine terrain", "Mature international destination", "Useful benchmark for advanced ski travel"],
              tripDesign: ["Best for skiers with clear ability and budget", "Works as a full destination trip", "Strong fit for technical or ambitious ski goals"],
              watchouts: ["Higher budget threshold", "Not a general-purpose destination example", "Best for skiers who know why they are going"]
            }
          }
        };

  const defaultKey =
    ["wanlong", "genting-secret-garden", "snow-ruyi", "thaiwoo", "fulong", "cuiyunshan-galaxy", "dolomiti", "shixuechuan"].includes(slug)
      ? "chongli"
      : ["koktokay", "jikepulin", "jiangjunshan", "silk-road"].includes(slug)
        ? "xinjiang"
        : ["songhua-lake", "beidahu", "changbaishan"].includes(slug)
          ? "northeast"
          : "overseas";

  const defaults = profiles.defaults[defaultKey];
  const override = profiles.overrides[slug as keyof typeof profiles.overrides];

  return override
    ? {
        ...defaults,
        ...override
      }
    : defaults;
}
