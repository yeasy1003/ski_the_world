import type { Locale } from "@/src/lib/locale";

const dictionaries = {
  zh: {
    site: {
      prototype: "滑雪目的地与雪季档案",
      footer: "聚焦雪场发现、滑雪记录与雪季回顾，帮助用户在一个雪季里形成连续、可回看的滑雪档案。",
      nav: {
        overview: "概览",
        resorts: "雪场",
        plan: "计划",
        records: "记录",
        review: "回顾"
      },
      language: {
        label: "语言",
        chinese: "中文",
        english: "EN"
      }
    },
    common: {
      open: "打开",
      heuristic: "方法",
      required: "必填",
      optional: "选填",
      current: "当前雪季",
      previous: "上一雪季",
      insight: "洞察",
      save: "保存",
      cancel: "取消",
      edit: "编辑",
      delete: "删除",
      manual: "手动记录",
      feishuImport: "飞书导入",
      feishuBitable: "飞书多维表格",
      stubbed: "待执行",
      allSeasons: "全部雪季",
      allSources: "全部来源",
      allResorts: "全部雪场",
      noMatchingRecords: "当前筛选条件下没有匹配的记录。",
      unknown: "未知"
    },
    home: {
      eyebrow: "产品概览",
      title: "把雪场判断、滑雪记录与雪季回顾收成一套连续产品。",
      lede:
        "`ski_the_world` 面向高频滑雪用户，整合雪场浏览、飞书多维表格导入、个人滑雪日志与跨雪季回顾，让滑雪数据成为可持续沉淀的个人档案。",
      openLogbook: "打开日志",
      seeReview: "查看回顾",
      snapshotTitle: "当前雪季快照",
      snapshotDays: (season: string) => `已记录 ${season} 雪季的滑雪天数`,
      snapshotDistance: "已累计的总滑行里程，包含导入和手动记录",
      snapshotEffective: "可用于回顾和对比的有效雪时",
      pillarsTitle: "围绕三个关键场景展开。",
      pillarsBody:
        "产品同时服务出发前、雪季中和雪季后这三个阶段，所以界面和数据都围绕完整使用闭环来组织。",
      surfacesTitle: "核心产品界面",
      surfacesBody:
        "从雪场浏览到日志与回顾，页面既承担展示，也承担真实使用，所以结构需要清晰、稳定、可扩展。",
      importTitle: "飞书导入",
      importBody:
        "导入方式保持克制：一个稳定的多维表格视图、手动触发，以及明确可解释的去重规则。",
      buildOrderTitle: "完整使用路径",
      buildOrderBody: "从出发前选山，到雪季中记录，再到雪季后复盘，让一个雪季具备连续性。",
      buildSteps: [
        {
          step: "阶段 01",
          title: "出发前看懂目的地",
          detail: "用户先比较地区、地形风格和旅行摩擦，再决定哪座山值得安排进这个雪季。"
        },
        {
          step: "阶段 02",
          title: "滑完之后及时记录",
          detail: "手动记录和飞书导入汇入同一条日志流，让每个雪日都能沉淀成连续数据。"
        },
        {
          step: "阶段 03",
          title: "把雪季读成一个故事",
          detail: "回顾页不只是汇总总量，而是帮助用户快速看出变化、偏好和整个雪季的节奏。"
        }
      ],
      comparisonTitle: "雪季对比必须一眼看懂。",
      comparisonBody: "用户应该能在几秒内判断这个雪季是否真的进步了，这个要求从一开始就在塑造回顾页面。 ",
      comparisonEmpty: "至少有两个雪季的数据后，这里才会出现对比图。"
    },
    resorts: {
      eyebrow: "雪场发现",
      title: "先把中国热门雪场整理成一个真正可比较的雪场库。",
      lede:
        "这一版先覆盖崇礼、新疆、东北，再保留少量海外参照雪场。目标不是做大全，而是先让用户能快速比较旅行摩擦、地形风格和适配度。",
      filtersTitle: "筛选维度",
      filtersBody: "只用少数几个维度，就已经足够帮助用户快速缩小范围。",
      filters: [
        {
          title: "地区",
          detail: "帮助用户按地理位置和出行复杂度快速缩小范围。"
        },
        {
          title: "地形风格",
          detail: "区分粉雪偏好、压雪道偏好、混合地形或进阶陡坡。"
        },
        {
          title: "旅行适配",
          detail: "短途出发、目的地周、混合水平同行或进阶型旅程。"
        }
      ],
      seedTitle: "种子数据假设",
      seedBody: "在决定是否值得接入实时雪场数据或合作方数据之前，一小批人工策展的数据就足够验证体验。",
      seedItems: [
        {
          title: "先人工策展",
          detail: "随着产品语言演进，描述文案可以快速修正。"
        },
        {
          title: "先保证可比性",
          detail: "即使雪场列表不大，每个雪场也应该暴露相同的决策字段。"
        }
      ],
      initialTitle: "首批策展雪场",
      initialBody: "先用一批高频目的地把比较逻辑和浏览体验做扎实，再决定是否扩展到更大的雪场目录。",
      goodFor: "适合谁"
    },
    plan: {
      eyebrow: "行程规划",
      title: "规划应该产出可执行的滑雪旅程，而不是想象中的完美行程。",
      lede:
        "未来规划层会接收时间、预算、水平和历史滑雪记录。当前页面先把决策逻辑和输出形态定下来，再接数据和接口。",
      principlesTitle: "规划原则",
      principlesBody: "比起自动化，更先要的是合理、能解释的规划逻辑。",
      inputsTitle: "规划器需要的输入",
      inputsBody: "这些是让雪场推荐变得可信的最小输入集。",
      inputs: [
        {
          title: "时间窗口",
          detail: "包括行程长度和偏好的出发月份。"
        },
        {
          title: "预算舒适区间",
          detail: "只要一个大致预算带，就足够显著缩小目的地选择。"
        },
        {
          title: "水平与风格",
          detail: "中级巡航滑手和追粉玩家不应该看到同一套答案。"
        },
        {
          title: "历史偏好",
          detail: "既往日志能暴露真实的一天滑多久、偏爱什么地形。"
        }
      ],
      outputTitle: "输出形态",
      outputBody: "规划器应该给出一份简洁的四天行程，而不是长篇大论。"
    },
    records: {
      eyebrow: "滑雪日志",
      title: "把一个雪季记录下来，不再只靠记忆。",
      lede:
        "手动记录和飞书导入应该汇入同一条记录流。这里既要保证字段结构正确，也要保留足够的上下文，方便之后做雪季回顾。",
      seasonTitle: "当前雪季",
      skiDays: "滑雪天数",
      distance: "里程",
      totalTime: "总时长",
      effective: "有效雪时",
      importRulesTitle: "导入规则",
      importRulesBody: "飞书导入已经接入真实鉴权和分页读取，同时保持固定字段模板和手动触发。",
      importRules: [
        {
          title: "只做单向导入",
          detail: "导入后的记录仍然可以在产品里继续编辑。"
        },
        {
          title: "固定字段结构",
          detail: "当前不自动适配用户任意命名的多维表格列。"
        },
        {
          title: "身份 + 上下文去重",
          detail: "使用 `external_record_id`、`date` 和 `resort_name` 做去重。"
        }
      ],
      usefulTitle: "一条有用记录应该包含什么",
      usefulBody: "产品不只是统计天数。每条记录都应该足以支撑跨雪季对比和回忆复盘。",
      useful: [
        {
          title: "单次指标",
          detail: "时长、里程和有效雪时是最小闭环。"
        },
        {
          title: "地点记忆",
          detail: "每次滑行都应该能稳定映射回一个雪场或山域。"
        },
        {
          title: "上下文碎片",
          detail: "一个简短备注会让雪季回顾从冰冷数据变成真实经历。"
        }
      ],
      manualTitle: "新增一条手动滑雪记录",
      manualBody: "表单会直接写入本地数据库，自动计算雪季，并在保存后刷新回顾指标。",
      importJobsTitle: "最近导入任务",
      importJobsBody: "每次飞书导入都会写入 `import_jobs`，记录导入数量、去重数量和失败摘要。",
      noImportJobsTitle: "还没有导入任务",
      noImportJobsBody: "完成一次飞书导入后，最近任务会出现在这里。",
      fieldTitle: "手动录入与飞书导入共用的字段模板",
      fieldBody: "字段契约先稳定下来，之后再加派生指标，不会破坏导入逻辑。",
      logbookTitle: "日志记录",
      logbookBody: "可以按雪季和来源筛选，校正导入数据，或者删除错误记录。",
      search: "搜索",
      searchPlaceholder: "雪场、备注或日期",
      season: "雪季",
      source: "来源",
      resort: "雪场",
      showCount: (filtered: number, total: number) => `显示 ${filtered} / ${total} 条记录`,
      editSaved: "记录已更新。",
      editFailed: "更新记录失败。",
      deleteFailed: "删除记录失败。",
      deleteSuccess: "记录已删除。",
      selectResortBeforeSave: "保存前请先选择雪场。",
      deleteConfirm: "要删除这条滑雪记录吗？此操作无法撤销。",
      saveChanges: "保存修改",
      saving: "保存中...",
      noNote: "这条记录还没有备注。",
      durationLabel: "时长",
      distanceLabel: "里程",
      effectiveLabel: "有效雪时",
      sessionLabel: "时间段",
      sessionRange: (start: string, end: string) => `${start} 至 ${end}`,
      createButton: "开始导入",
      queueing: "导入中...",
      importJobCreated: "飞书导入已启动。",
      importForm: {
        helper: "粘贴飞书多维表格链接即可开始，必要时也可以手动填写 app token、table id 和 view id。",
        bitableUrl: "多维表格链接",
        bitableUrlPlaceholder: "粘贴飞书多维表格链接，优先从链接解析参数",
        appToken: "App token",
        appTokenPlaceholder: "可选，未填写时尝试从链接或环境变量读取",
        tableId: "Table id",
        tableIdPlaceholder: "可选，未填写时尝试从链接或环境变量读取",
        viewId: "View id",
        viewIdPlaceholder: "可选，只导入某个视图的记录",
        useDefaults: "已检测到飞书应用凭证；如果已经配置默认表格信息，可以直接发起导入。",
        missingCredentials: "还没有检测到 FEISHU_APP_ID / FEISHU_APP_SECRET，请先在 `.env.local` 配置。",
        missingTarget: "如果没有默认表格目标，请粘贴多维表格链接，或手动填写 app token 和 table id。",
        submit: "开始导入",
        submitting: "导入中..."
      },
      form: {
        date: "日期",
        resort: "雪场",
        selectResort: "选择雪场",
        durationMinutes: "运动时长（分钟）",
        distanceKm: "滑行里程（公里）",
        effectiveMinutes: "有效雪时（分钟）",
        startTime: "开始时间",
        endTime: "结束时间",
        notes: "备注",
        notesPlaceholder: "记录当天的雪况、身体状态、练习重点，或者任何之后想回看的内容。",
        saveRecord: "保存滑雪记录",
        savingRecord: "保存中...",
        saveSuccess: "记录已保存，雪季统计已刷新。",
        saveFailed: "创建滑雪记录失败。",
        selectResortBeforeCreate: "保存前请先选择雪场。"
      },
      sourceLabels: {
        manual: "手动记录",
        feishu_import: "飞书导入"
      },
      importStatusLabels: {
        running: "导入中",
        succeeded: "已完成",
        failed: "失败",
        stubbed: "待执行"
      },
      importJobLine: (status: string, importedCount: number, deduplicatedCount: number) =>
        `${status} · 导入 ${importedCount} 条 · 去重 ${deduplicatedCount} 条`
    },
    review: {
      eyebrow: "雪季回顾",
      title: "雪季回顾应该像一个故事，而不是表格转储。",
      lede:
        "回顾页就是准确记录存在的意义。它先回答最核心的问题：滑了多少、常去哪里、这个雪季相对上个雪季有什么变化。",
      seasonCardsTitle: "雪季卡片",
      seasonCardsBody: "每个雪季卡片都应该能单独成立，之后跨雪季对比才有意义。",
      comparisonTitle: "直接对比相邻雪季",
      comparisonBody: "用户不应该自己在脑内做归一化，界面应该直接把增长和回落展示出来。",
      comparisonEmpty: "至少记录两个雪季后，这里才会出现直接对比。",
      machineTitle: "可读的分析输出",
      machineBody: "分析层以后可以更复杂，但现在就需要证明：日志数据确实能产出有价值的洞察。",
      metrics: {
        skiDays: "滑雪天数",
        totalTime: "总时长",
        distance: "里程",
        effective: "有效雪时"
      }
    },
    comparison: {
      summary: (current: number, unit: string, previous: number) =>
        `当前雪季 ${current} ${unit}，上一雪季 ${previous} ${unit}`
    },
    notFound: {
      eyebrow: "页面不存在",
      title: "这个页面暂时还没有开放。",
      body: "当前版本主要覆盖概览、雪场、计划、记录和回顾。",
      home: "返回首页"
    },
    api: {
      recordRequired: "`date` 和 `resortName` 为必填项。",
      recordNumberInvalid: "`durationMinutes`、`distanceKm` 和 `effectiveSkiMinutes` 必须是有效数字。",
      recordNegative: "时长必须大于 0，里程和有效雪时不能为负数。",
      recordNotFound: "未找到这条记录。",
      importConfigMissing: "请先在 `.env.local` 配置 FEISHU_APP_ID 和 FEISHU_APP_SECRET。",
      importTargetMissing: "无法解析飞书多维表格的 app token 或 table id，请检查链接或手动填写参数。",
      importUrlInvalid: "飞书多维表格链接无效，请检查后重试。",
      importAuthFailed: "飞书鉴权失败，请检查 App ID、App Secret 以及应用权限。",
      importFetchFailed: (detail: string) => `读取飞书多维表格失败：${detail}`,
      importSucceeded: (imported: number, deduplicated: number, invalid: number) =>
        invalid > 0
          ? `导入完成：处理 ${imported} 条，去重 ${deduplicated} 条，跳过 ${invalid} 条无效记录。`
          : `导入完成：处理 ${imported} 条，去重 ${deduplicated} 条。`,
      importEmpty: "导入完成，但没有读取到任何记录。",
      importFailed: "飞书导入失败，请检查配置、权限和字段模板。"
    }
  },
  en: {
    site: {
      prototype: "Ski destination intelligence",
      footer:
        "Focused on resort discovery, ski logging, and season review so a skier can build one continuous season archive.",
      nav: {
        overview: "Overview",
        resorts: "Resorts",
        plan: "Plan",
        records: "Records",
        review: "Review"
      },
      language: {
        label: "Language",
        chinese: "中文",
        english: "EN"
      }
    },
    common: {
      open: "Open",
      heuristic: "Heuristic",
      required: "Required",
      optional: "Optional",
      current: "Current",
      previous: "Previous",
      insight: "Insight",
      save: "Save",
      cancel: "Cancel",
      edit: "Edit",
      delete: "Delete",
      manual: "Manual",
      feishuImport: "Feishu import",
      feishuBitable: "Feishu Bitable",
      stubbed: "Queued",
      allSeasons: "All seasons",
      allSources: "All sources",
      allResorts: "All resorts",
      noMatchingRecords: "No records match the current filters.",
      unknown: "Unknown"
    },
    home: {
      eyebrow: "Product overview",
      title: "Turn resort selection, ski logging, and season review into one connected product.",
      lede:
        "`ski_the_world` is built for frequent skiers, combining resort browsing, Feishu Bitable import, personal ski logs, and cross-season review into one durable season archive.",
      openLogbook: "Open the logbook",
      seeReview: "See the season review",
      snapshotTitle: "Current season snapshot",
      snapshotDays: (season: string) => `Ski days recorded in ${season}`,
      snapshotDistance: "Total tracked distance across imported and manual sessions",
      snapshotEffective: "Effective ski time ready for review and comparison",
      pillarsTitle: "Built around three core scenarios.",
      pillarsBody:
        "The product has to work before the trip, during the season, and after the season. That is why the structure centers on one coherent loop instead of disconnected tools.",
      surfacesTitle: "Core product surfaces.",
      surfacesBody:
        "From resort browsing to logging and review, each surface is meant for real use rather than static presentation, so the structure stays clear and extensible.",
      importTitle: "Feishu import flow.",
      importBody:
        "The import path stays intentionally controlled: one stable Bitable view, manual triggering, and deterministic deduplication.",
      buildOrderTitle: "Complete product loop.",
      buildOrderBody: "Choose the mountain before the trip, log the ski days during the season, and replay the season with clarity afterwards.",
      buildSteps: [
        {
          step: "Phase 01",
          title: "Compare destinations with confidence",
          detail: "Start with region, terrain feel, and trip friction before committing to a mountain."
        },
        {
          step: "Phase 02",
          title: "Keep the season log alive",
          detail: "Manual sessions and Feishu imports feed one stable logbook that can grow with the season."
        },
        {
          step: "Phase 03",
          title: "Replay the season as a narrative",
          detail: "The review layer should expose movement, preference, and volume without forcing the skier to decode raw tables."
        }
      ],
      comparisonTitle: "Season comparisons should be obvious, not hidden.",
      comparisonBody:
        "A skier should be able to understand whether a season improved in volume and quality in a few seconds. That requirement is shaping the review UI from the start.",
      comparisonEmpty: "Add more than one season of records to unlock comparison visuals."
    },
    resorts: {
      eyebrow: "Resort discovery",
      title: "Start with the domestic mountains a skier actually compares first.",
      lede:
        "This version expands around Chongli, Xinjiang, and the Northeast, then keeps a small set of overseas references. The goal is not total coverage yet. It is a more comparable destination set.",
      filtersTitle: "Filters",
      filtersBody: "A small number of dimensions is already enough to make the browse experience useful.",
      filters: [
        {
          title: "Region",
          detail: "Help a skier narrow options by geography and travel complexity."
        },
        {
          title: "Terrain feel",
          detail: "Powder bias, groomer bias, mixed terrain, or advanced steepness."
        },
        {
          title: "Trip fit",
          detail: "Short trip, destination week, mixed-ability group, or progression-focused journey."
        }
      ],
      seedTitle: "Seed data assumptions",
      seedBody:
        "A small curated set is enough to validate the experience before deciding whether live resort data or partner data is worth the operational cost.",
      seedItems: [
        {
          title: "Manual curation first",
          detail: "Descriptions can be edited quickly as product language sharpens."
        },
        {
          title: "Comparability over completeness",
          detail: "Every resort should expose the same decision fields even if the list stays small."
        }
      ],
      initialTitle: "First curated resort set",
      initialBody:
        "A tighter set of high-frequency destinations is enough to validate browsing, comparison, and trip-fit logic before the catalog becomes much larger.",
      goodFor: "Good for"
    },
    plan: {
      eyebrow: "Trip planning",
      title: "Planning should produce a realistic ski trip, not a fantasy itinerary.",
      lede:
        "The planning layer will eventually take time, budget, ability, and previous ski records as inputs. For now the page locks the logic and output shape before data entry and APIs are added.",
      principlesTitle: "Planning principles",
      principlesBody: "The trip builder needs defensible heuristics before it needs automation.",
      inputsTitle: "Inputs the planner will need",
      inputsBody: "These are the minimum inputs that make a resort recommendation credible.",
      inputs: [
        {
          title: "Time window",
          detail: "Trip length and preferred travel month."
        },
        {
          title: "Budget comfort",
          detail: "A rough cost band is enough to narrow destinations sharply."
        },
        {
          title: "Ability and style",
          detail: "Intermediate cruisers and powder hunters should not see the same answer."
        },
        {
          title: "Historical preferences",
          detail: "Past logbook data can reveal realistic day lengths and favorite terrain patterns."
        }
      ],
      outputTitle: "First output shape",
      outputBody: "The planner should respond with a concise four-day outline instead of verbose prose."
    },
    records: {
      eyebrow: "Ski logbook",
      title: "Capture a season that survives memory loss.",
      lede:
        "Manual notes and Feishu imports should produce one consistent record stream. The logging page is where a skier checks fields, validates imports, and keeps small memories next to hard metrics.",
      seasonTitle: "Current season",
      skiDays: "Ski days",
      distance: "Distance",
      totalTime: "Total time",
      effective: "Effective",
      importRulesTitle: "Import rules",
      importRulesBody:
        "Feishu import now uses real authentication and pagination, but the first version still keeps a fixed field template and manual triggering.",
      importRules: [
        {
          title: "One-way only",
          detail: "Imported sessions can be edited locally after they land in the product."
        },
        {
          title: "Stable schema",
          detail: "The current version avoids auto-mapping arbitrary columns from user-created tables."
        },
        {
          title: "Deduplicate by identity + context",
          detail: "Use `external_record_id`, `date`, and `resort_name`."
        }
      ],
      usefulTitle: "What makes a record useful",
      usefulBody:
        "The product is not just counting days. Each record needs enough structure to power cross-season comparisons and actual memory recall.",
      useful: [
        {
          title: "Session metrics",
          detail: "Duration, distance, and effective ski time are the minimum set."
        },
        {
          title: "Place memory",
          detail: "Every session should map cleanly back to a resort or mountain area."
        },
        {
          title: "Context fragment",
          detail: "A short note makes a season review feel personal instead of clinical."
        }
      ],
      manualTitle: "Create a manual ski record",
      manualBody:
        "This form writes directly into the local database, computes the season label automatically, and refreshes the review metrics after save.",
      importJobsTitle: "Recent import jobs",
      importJobsBody:
        "Every Feishu import writes a row into `import_jobs`, including imported totals, deduplication counts, and a failure summary when needed.",
      noImportJobsTitle: "No import jobs yet",
      noImportJobsBody: "Run a Feishu import and the latest jobs will appear here.",
      fieldTitle: "Field template for manual entry and Feishu import",
      fieldBody:
        "One stable field contract keeps manual logging and import parsing aligned. More derived fields can be added later without breaking the import path.",
      logbookTitle: "Logbook records",
      logbookBody:
        "Filter the season, inspect a specific resort, edit the numbers when imported data needs a correction, or remove bad records entirely.",
      search: "Search",
      searchPlaceholder: "Resort, note, or date",
      season: "Season",
      source: "Source",
      resort: "Resort",
      showCount: (filtered: number, total: number) => `Showing ${filtered} of ${total} records`,
      editSaved: "Record updated.",
      editFailed: "Failed to update the record.",
      deleteFailed: "Failed to delete the record.",
      deleteSuccess: "Record deleted.",
      selectResortBeforeSave: "Select a resort before saving changes.",
      deleteConfirm: "Delete this ski record? This cannot be undone.",
      saveChanges: "Save changes",
      saving: "Saving...",
      noNote: "No note captured for this session.",
      durationLabel: "Duration",
      distanceLabel: "Distance",
      effectiveLabel: "Effective",
      sessionLabel: "Session",
      sessionRange: (start: string, end: string) => `${start} to ${end}`,
      createButton: "Run import",
      queueing: "Importing...",
      importJobCreated: "Feishu import started.",
      importForm: {
        helper:
          "Paste a Feishu Bitable URL to import quickly, or fill the app token, table id, and view id directly.",
        bitableUrl: "Bitable URL",
        bitableUrlPlaceholder: "Paste the Feishu Bitable URL and let the server parse what it can",
        appToken: "App token",
        appTokenPlaceholder: "Optional. Falls back to the URL or environment default",
        tableId: "Table id",
        tableIdPlaceholder: "Optional. Falls back to the URL or environment default",
        viewId: "View id",
        viewIdPlaceholder: "Optional. Restrict the import to a single view",
        useDefaults: "Feishu app credentials are configured. If a default table target exists, you can import immediately.",
        missingCredentials:
          "FEISHU_APP_ID / FEISHU_APP_SECRET are not configured yet. Add them to `.env.local` first.",
        missingTarget:
          "If no default Bitable target is configured, paste the Bitable URL or fill in the app token and table id.",
        submit: "Run import",
        submitting: "Importing..."
      },
      form: {
        date: "Date",
        resort: "Resort",
        selectResort: "Select a resort",
        durationMinutes: "Duration minutes",
        distanceKm: "Distance km",
        effectiveMinutes: "Effective ski minutes",
        startTime: "Start time",
        endTime: "End time",
        notes: "Notes",
        notesPlaceholder: "Conditions, legs, terrain focus, or the kind of day it was.",
        saveRecord: "Save ski record",
        savingRecord: "Saving...",
        saveSuccess: "Record saved. The season summary has been refreshed.",
        saveFailed: "Failed to create the ski record.",
        selectResortBeforeCreate: "Select a resort before saving the record."
      },
      sourceLabels: {
        manual: "Manual",
        feishu_import: "Feishu import"
      },
      importStatusLabels: {
        running: "Running",
        succeeded: "Succeeded",
        failed: "Failed",
        stubbed: "Queued"
      },
      importJobLine: (status: string, importedCount: number, deduplicatedCount: number) =>
        `${status} · imported ${importedCount} · deduplicated ${deduplicatedCount}`
    },
    review: {
      eyebrow: "Season review",
      title: "The season should read like a story, not a spreadsheet dump.",
      lede:
        "Review is the reason accurate logging matters. It focuses on the fastest useful answers: how much a skier skied, where they skied most, and how this season moved relative to the last one.",
      seasonCardsTitle: "Season cards",
      seasonCardsBody:
        "Each season card needs to stand on its own before the comparison view becomes meaningful. Totals, favorite resort, and effective ski time are the baseline summary.",
      comparisonTitle: "Direct season-over-season comparison",
      comparisonBody:
        "A skier should not have to mentally normalize numbers. The UI should make growth and regression immediately visible.",
      comparisonEmpty: "A comparison view appears after at least two seasons are recorded.",
      machineTitle: "Machine-readable insight output",
      machineBody:
        "The analytics layer can become more advanced later, but the product already needs a clear insight surface to prove that the logbook creates real value.",
      metrics: {
        skiDays: "Ski days",
        totalTime: "Total time",
        distance: "Distance",
        effective: "Effective"
      }
    },
    comparison: {
      summary: (current: number, unit: string, previous: number) =>
        `${current} ${unit} now vs ${previous} ${unit} last season`
    },
    notFound: {
      eyebrow: "Missing page",
      title: "This page is not available yet.",
      body: "The current product surface covers overview, resorts, planning, records, and review.",
      home: "Return home"
    },
    api: {
      recordRequired: "`date` and `resortName` are required.",
      recordNumberInvalid: "`durationMinutes`, `distanceKm`, and `effectiveSkiMinutes` must be valid numbers.",
      recordNegative: "Duration must be greater than 0, and distance/effective time cannot be negative.",
      recordNotFound: "Record not found.",
      importConfigMissing: "Configure FEISHU_APP_ID and FEISHU_APP_SECRET in `.env.local` first.",
      importTargetMissing:
        "The Feishu Bitable app token or table id could not be resolved. Check the URL or fill the fields manually.",
      importUrlInvalid: "The Feishu Bitable URL is invalid.",
      importAuthFailed: "Feishu authentication failed. Check the App ID, App Secret, and app permissions.",
      importFetchFailed: (detail: string) => `Failed to read Feishu Bitable records: ${detail}`,
      importSucceeded: (imported: number, deduplicated: number, invalid: number) =>
        invalid > 0
          ? `Import finished: processed ${imported}, deduplicated ${deduplicated}, skipped ${invalid} invalid rows.`
          : `Import finished: processed ${imported}, deduplicated ${deduplicated}.`,
      importEmpty: "Import finished, but no records were returned.",
      importFailed: "Feishu import failed. Check configuration, permissions, and the fixed field template."
    }
  }
} as const;

export type Dictionary = (typeof dictionaries)[Locale];

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function getSourceLabel(locale: Locale, source: string): string {
  const dictionary = getDictionary(locale);

  if (source === "manual") {
    return dictionary.records.sourceLabels.manual;
  }

  if (source === "feishu_import") {
    return dictionary.records.sourceLabels.feishu_import;
  }

  if (source === "feishu_bitable") {
    return dictionary.common.feishuBitable;
  }

  return source;
}

export function getImportStatusLabel(locale: Locale, status: string): string {
  const dictionary = getDictionary(locale);

  if (status === "running") {
    return dictionary.records.importStatusLabels.running;
  }

  if (status === "succeeded") {
    return dictionary.records.importStatusLabels.succeeded;
  }

  if (status === "failed") {
    return dictionary.records.importStatusLabels.failed;
  }

  if (status === "stubbed") {
    return dictionary.records.importStatusLabels.stubbed;
  }

  return status;
}
