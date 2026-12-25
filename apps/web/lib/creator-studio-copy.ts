import type { Locale } from "./languages";

export function buildZaiDramaUrl(channel: string, locale: Locale): string {
  const params = new URLSearchParams({
    channel,
    lang: locale,
    utm_source: "velvet",
    utm_medium: "creator_studio",
  });
  return `https://create.velvetmovie.space/?${params.toString()}`;
}

export type CreatorStudioCopy = {
  studioBadge: string;
  studioTitle: string;
  studioSubtitle: string;
  aiToolBtn: string;
  newDramaBtn: string;
  backHome: string;
  gateEyebrow: string;
  gateHeadline: string;
  gateLead: string;
  gateSharePill: string;
  gateStepsTitle: string;
  gateSteps: ReadonlyArray<{ num: string; title: string; desc: string }>;
  promoEyebrow: string;
  promoTitle: string;
  promoDesc: string;
  promoHighlights: ReadonlyArray<string>;
  promoCta: string;
  promoSubNote: string;
  promoSideTitle: string;
  promoSideDesc: string;
  promoSideCta: string;
  overviewWelcome: string;
  overviewSub: string;
  kpiAvailableHint: string;
  kpiPendingHint: string;
  kpiTotalHint: string;
  kpiDramasHint: string;
  kpiGoWithdraw: string;
  checklistTitle: string;
  checklistSub: string;
  checklistSteps: ReadonlyArray<{ title: string; desc: string; cta: string }>;
  recentWorksTitle: string;
  viewAllWorks: string;
  noWorksYet: string;
  noWorksDesc: string;
  ordersLabel: string;
  chartEmptyDesc: string;
  worksSearchPlaceholder: string;
  filterAll: string;
  filterDraft: string;
  filterPending: string;
  filterPublished: string;
  filterRejected: string;
  filterOffline: string;
  createModalTitle: string;
  createModalDesc: string;
  primaryTitleLabel: string;
  primaryTitlePlaceholder: string;
  zhTitleLabel: string;
  zhTitlePlaceholder: string;
  editModalTitle: string;
  confirmModalCancel: string;
  confirmDeleteTitle: string;
  confirmDeleteDesc: string;
  confirmDeleteAction: string;
  confirmOfflineTitle: string;
  confirmOfflineDesc: string;
  confirmOfflineAction: string;
  confirmDeleteEpTitle: string;
  confirmDeleteEpDesc: string;
  episodesUnit: string;
  uploadAction: string;
  saveChanges: string;
  creating: string;
  statusLabels: Record<string, string>;
  transcodeLabels: Record<string, string>;
  detailNoEpisodesDesc: string;
  detailFreeTag: string;
  detailPaidTag: string;
  uploadSubtitle: string;
  uploadStep1Label: string;
  uploadNoDraftTitle: string;
  uploadNoDraftDesc: string;
  uploadGoCreate: string;
  uploadEpisodeNoLabel: string;
  uploadPricingFreeHint: string;
  uploadPricingPaidHint: string;
  uploadPriceLabel: string;
  uploadDropTitle: string;
  uploadDropHint: string;
  uploadUploadedReady: string;
  uploadAdvancedToggle: string;
  uploadSourceLabel: string;
  uploadSpecTitle: string;
  uploadSpecs: ReadonlyArray<string>;
  uploadSubmitting: string;
  uploadSuccess: string;
  walletHeroEyebrow: string;
  walletHeroAvailable: string;
  walletHeroPending: string;
  walletHeroTotal: string;
  walletWithdrawHint: string;
  kycIdLabel: string;
  kycTaxLabel: string;
  kycBankLabel: string;
  kycAccountLabel: string;
  kycHolderLabel: string;
  kycDocsLabel: string;
  kycFrontDone: string;
  kycBackDone: string;
  meCreatorBadge: string;
  meAiToolTitle: string;
  meAiToolBadge: string;
};

export const CREATOR_STUDIO_COPY: Record<Locale, CreatorStudioCopy> = {
  zh: {
    studioBadge: "Velvet 创作者工作室",
    studioTitle: "创作者工作室",
    studioSubtitle: "AI 制片 · 短剧上架 · 70% 票房分成",
    aiToolBtn: "AI 制片工具",
    newDramaBtn: "新建短剧",
    backHome: "返回观影首页",
    gateEyebrow: "Velvet Creator Studio",
    gateHeadline: "发布你的成人向短剧，拿走 70% 票房分成",
    gateLead:
      "零门槛一键开通创作者权限。自由上传作品并设定单集定价，观众解锁即时入账，支持 T+1 结算提现。",
    gateSharePill: "创作者 70% · 平台 30%",
    gateStepsTitle: "三步完成创作到变现",
    gateSteps: [
      {
        num: "01",
        title: "用 AI 工具产出成片",
        desc: "没有实拍团队也能开工：申请 ZaiDrama 无限制创作权限，稳定生成角色一致的电影级成人向短剧。",
      },
      {
        num: "02",
        title: "创建剧目并上传剧集",
        desc: "在工作台创建短剧、拖拽上传视频自动转码为防盗链 HLS，自由设置免费试看集与单集定价。",
      },
      {
        num: "03",
        title: "上架分成并随时提现",
        desc: "审核上线后面向全站观众分发，每一笔剧集解锁自动按 70% 计入你的创作者钱包。",
      },
    ],
    promoEyebrow: "官方推荐 AI 制片引擎 · ZaiDrama 无限制通道",
    promoTitle: "缺片源？用 ZaiDrama 无限制版直接产出成人向短剧",
    promoDesc:
      "告别常规 AI 工具的误杀拒单。解锁无限制图像生成、光影重绘与同主角跨场景视频模型，成片可直接上传 Velvet 赚取 70% 分成。",
    promoHighlights: ["通常 20 分钟内出审核结果", "同角色跨场景稳定连拍", "支持 Web 与桌面端创作"],
    promoCta: "申请 ZaiDrama 无限制权限",
    promoSubNote: "免费提交申请 · 审核通过邮件通知",
    promoSideTitle: "需要 AI 制作短剧素材？",
    promoSideDesc:
      "使用 ZaiDrama 无限制账号生成高清竖屏/横屏剧情片段，导出 MP4 后直接拖入左侧上传转码。",
    promoSideCta: "获取 ZaiDrama 创作权限",
    overviewWelcome: "工作台概览",
    overviewSub: "实时掌握你的短剧收益、作品进度与变现闭环。",
    kpiAvailableHint: "通过实名后随时可提现",
    kpiPendingHint: "结算周期内的待入账收益",
    kpiTotalHint: "历史累计分润总额（70%）",
    kpiDramasHint: "包含草稿、审核与已上线剧目",
    kpiGoWithdraw: "去提现",
    checklistTitle: "快速开启你的第一部变现短剧",
    checklistSub: "按下面 3 步完成从制片到上架的完整闭环：",
    checklistSteps: [
      {
        title: "准备短剧成片",
        desc: "已有成片可跳过；如需 AI 生成无限制剧情视频，可先申请 ZaiDrama 创作权限。",
        cta: "申请 ZaiDrama",
      },
      {
        title: "创建短剧草稿",
        desc: "填写剧名创建草稿，即可进入单集上传与定价配置。",
        cta: "去创建短剧",
      },
      {
        title: "上传剧集并提交审核",
        desc: "拖拽上传视频自动转码，确认集数后一键提审上线。",
        cta: "去上传剧集",
      },
    ],
    recentWorksTitle: "最近作品",
    viewAllWorks: "查看全部作品",
    noWorksYet: "还没有创建短剧作品",
    noWorksDesc: "创建第一部短剧草稿，上传剧集并通过审核后即可开始获得 70% 分成。",
    ordersLabel: "笔解锁",
    chartEmptyDesc: "作品上线并产生观众付费解锁后，这里会实时呈现你的每日收益曲线。",
    worksSearchPlaceholder: "搜索剧名或标识…",
    filterAll: "全部",
    filterDraft: "草稿",
    filterPending: "审核中",
    filterPublished: "已上线",
    filterRejected: "已驳回",
    filterOffline: "已下架",
    createModalTitle: "新建短剧草稿",
    createModalDesc: "先设置剧目名称创建草稿，随后即可上传剧集视频并提交审核。",
    primaryTitleLabel: "短剧主标题（英文 / 国际标题）",
    primaryTitlePlaceholder: "例如：Midnight Velvet",
    zhTitleLabel: "中文标题（选填）",
    zhTitlePlaceholder: "例如：午夜丝绒",
    editModalTitle: "修改短剧标题",
    confirmModalCancel: "取消",
    confirmDeleteTitle: "删除短剧草稿？",
    confirmDeleteDesc: "删除后该草稿及关联剧集将无法恢复，请确认是否继续。",
    confirmDeleteAction: "确认删除",
    confirmOfflineTitle: "下架该短剧？",
    confirmOfflineDesc: "下架后观众将无法在片库看到此剧，已解锁用户的历史记录不受影响。",
    confirmOfflineAction: "确认下架",
    confirmDeleteEpTitle: "删除该剧集？",
    confirmDeleteEpDesc: "仅草稿状态支持删除剧集，删除后需重新上传。",
    episodesUnit: "集",
    uploadAction: "上传剧集",
    saveChanges: "保存修改",
    creating: "创建中…",
    statusLabels: {
      DRAFT: "草稿",
      PENDING: "审核中",
      PUBLISHED: "已上线",
      REJECTED: "已驳回",
      OFFLINE: "已下架",
    },
    transcodeLabels: {
      READY: "转码完成",
      DONE: "转码完成",
      COMPLETED: "转码完成",
      PROCESSING: "转码中",
      QUEUED: "排队中",
      PENDING: "待转码",
      FAILED: "转码失败",
    },
    detailNoEpisodesDesc: "还没有上传剧集视频。点击上方「上传剧集」即可拖拽添加第一集。",
    detailFreeTag: "免费试看",
    detailPaidTag: "{credits} 积分",
    uploadSubtitle: "拖拽上传 MP4 / MOV 视频，系统自动转码为防盗链 HLS 清晰度流。",
    uploadStep1Label: "目标短剧（仅显示草稿与待修改剧目）",
    uploadNoDraftTitle: "暂无可上传的草稿短剧",
    uploadNoDraftDesc: "请先创建一部短剧草稿，再回到这里批量添加剧集视频。",
    uploadGoCreate: "去创建短剧",
    uploadEpisodeNoLabel: "第几集",
    uploadPricingFreeHint: "该短剧前 {free} 集默认设为免费试看，本集将自动免费开放。",
    uploadPricingPaidHint: "超出前 {free} 集免费试看范围，本集将按下方积分价格解锁。",
    uploadPriceLabel: "单集解锁积分",
    uploadDropTitle: "点击选择或拖拽视频文件到这里",
    uploadDropHint: "支持 MP4 / MOV / MKV / WebM，建议 9:16 竖屏或 16:9 高清成片",
    uploadUploadedReady: "已上传就绪，点击下方按钮添加到剧集",
    uploadAdvancedToggle: "高级选项：手动填写 HLS 或相对路径",
    uploadSourceLabel: "视频源地址 / 相对路径",
    uploadSpecTitle: "上传与过审小贴士",
    uploadSpecs: [
      "前 3 集通常作为免费试看钩子，建议把最抓眼球的剧情冲突放在开头。",
      "上传 MP4 源文件后会自动触发后台 HLS 转码，无需手动切片。",
      "所有剧集上传完毕后，在「我的作品」点击提交审核即可上线变现。",
    ],
    uploadSubmitting: "保存剧集中…",
    uploadSuccess: "剧集已添加并开始转码",
    walletHeroEyebrow: "创作者结算钱包 · 70% 票房分成",
    walletHeroAvailable: "可提现余额",
    walletHeroPending: "待结算 / 冻结中",
    walletHeroTotal: "历史累计收益",
    walletWithdrawHint: "T+1 结算到账，提现前需完成一次实名收款认证。",
    kycIdLabel: "证件号码（CCCD / 身份证）",
    kycTaxLabel: "税号（Tax Code）",
    kycBankLabel: "开户银行",
    kycAccountLabel: "收款银行账号",
    kycHolderLabel: "收款人姓名",
    kycDocsLabel: "身份证明照片（正面 / 背面）",
    kycFrontDone: "正面证件已上传",
    kycBackDone: "背面证件已上传",
    meCreatorBadge: "70% 分成",
    meAiToolTitle: "ZaiDrama AI 短剧制片工具",
    meAiToolBadge: "无限制版",
  },
  en: {
    studioBadge: "Velvet Creator Studio",
    studioTitle: "Creator Studio",
    studioSubtitle: "Create with AI · Publish Dramas · Keep 70% Revenue",
    aiToolBtn: "AI Studio Tool",
    newDramaBtn: "New Drama",
    backHome: "Back to Velvet",
    gateEyebrow: "Velvet Creator Studio",
    gateHeadline: "Publish spicy short dramas and keep 70% of every unlock",
    gateLead:
      "Activate your creator studio in one click. Upload episodes, set per-episode pricing, and withdraw your earnings with T+1 settlement.",
    gateSharePill: "70% Creator · 30% Platform",
    gateStepsTitle: "From AI production to payout in 3 steps",
    gateSteps: [
      {
        num: "01",
        title: "Produce with AI Studio",
        desc: "No film crew needed: apply for ZaiDrama Unrestricted to generate character-consistent, cinema-grade adult short dramas.",
      },
      {
        num: "02",
        title: "Upload & price episodes",
        desc: "Create a series, drag-and-drop MP4 files for automatic protected HLS transcoding, and configure free preview episodes.",
      },
      {
        num: "03",
        title: "Earn 70% & withdraw",
        desc: "Once approved, every viewer unlock credits 70% directly to your creator wallet.",
      },
    ],
    promoEyebrow: "Recommended AI Production Engine · ZaiDrama Unrestricted",
    promoTitle: "Need episodes? Create spicy short dramas with ZaiDrama Unrestricted",
    promoDesc:
      "Skip overzealous AI refusals. Unlock unrestricted image, relighting, and character-consistent video models — then upload straight to Velvet for 70% revenue share.",
    promoHighlights: [
      "Usually reviewed within 20 mins",
      "Same face across every scene",
      "Web, Windows & macOS apps",
    ],
    promoCta: "Apply for ZaiDrama Unrestricted",
    promoSubNote: "Free to apply · Instant email alert on approval",
    promoSideTitle: "Need AI-generated drama scenes?",
    promoSideDesc:
      "Generate vertical or widescreen episodes with ZaiDrama Unrestricted, export MP4, and drop them right here to publish.",
    promoSideCta: "Get ZaiDrama Access",
    overviewWelcome: "Studio Overview",
    overviewSub: "Track your revenue, drafts, and publishing workflow at a glance.",
    kpiAvailableHint: "Ready to withdraw once KYC is approved",
    kpiPendingHint: "Pending settlement clearance",
    kpiTotalHint: "Lifetime creator share (70%)",
    kpiDramasHint: "Drafts, pending, and live titles",
    kpiGoWithdraw: "Withdraw",
    checklistTitle: "Launch your first monetized drama",
    checklistSub: "Follow these 3 steps from production to revenue:",
    checklistSteps: [
      {
        title: "Prepare drama episodes",
        desc: "Already have footage? Skip ahead. Otherwise apply for ZaiDrama Unrestricted to generate scenes.",
        cta: "Apply for ZaiDrama",
      },
      {
        title: "Create a drama draft",
        desc: "Set your title to open episode uploads and pricing.",
        cta: "Create Drama",
      },
      {
        title: "Upload & submit for review",
        desc: "Drop MP4 files for auto HLS transcoding and submit once ready.",
        cta: "Upload Episodes",
      },
    ],
    recentWorksTitle: "Recent Dramas",
    viewAllWorks: "View all works",
    noWorksYet: "No dramas created yet",
    noWorksDesc: "Create your first draft, upload episodes, and start earning 70% revenue share.",
    ordersLabel: "unlocks",
    chartEmptyDesc: "Once viewers unlock your episodes, daily earnings will appear here automatically.",
    worksSearchPlaceholder: "Search by title or slug…",
    filterAll: "All",
    filterDraft: "Draft",
    filterPending: "In Review",
    filterPublished: "Published",
    filterRejected: "Rejected",
    filterOffline: "Offline",
    createModalTitle: "Create Drama Draft",
    createModalDesc: "Enter your series title to create a draft, then upload episodes and submit for review.",
    primaryTitleLabel: "Primary title (English / International)",
    primaryTitlePlaceholder: "e.g. Midnight Velvet",
    zhTitleLabel: "Chinese title (optional)",
    zhTitlePlaceholder: "e.g. 午夜丝绒",
    editModalTitle: "Rename Drama",
    confirmModalCancel: "Cancel",
    confirmDeleteTitle: "Delete draft drama?",
    confirmDeleteDesc: "This permanently removes the draft and its uploaded episodes.",
    confirmDeleteAction: "Delete draft",
    confirmOfflineTitle: "Take drama offline?",
    confirmOfflineDesc: "Viewers will no longer discover this title. Existing unlock records remain intact.",
    confirmOfflineAction: "Take offline",
    confirmDeleteEpTitle: "Delete episode?",
    confirmDeleteEpDesc: "You can only delete episodes while the drama is in draft status.",
    episodesUnit: "eps",
    uploadAction: "Upload",
    saveChanges: "Save changes",
    creating: "Creating…",
    statusLabels: {
      DRAFT: "Draft",
      PENDING: "In Review",
      PUBLISHED: "Published",
      REJECTED: "Rejected",
      OFFLINE: "Offline",
    },
    transcodeLabels: {
      READY: "Ready",
      DONE: "Ready",
      COMPLETED: "Ready",
      PROCESSING: "Transcoding",
      QUEUED: "Queued",
      PENDING: "Pending",
      FAILED: "Failed",
    },
    detailNoEpisodesDesc: "No episodes uploaded yet. Click Upload above to drag and drop Episode 1.",
    detailFreeTag: "Free preview",
    detailPaidTag: "{credits} credits",
    uploadSubtitle: "Drag and drop MP4 / MOV files — Velvet automatically transcodes them into protected HLS streams.",
    uploadStep1Label: "Target drama (drafts & editable titles only)",
    uploadNoDraftTitle: "No editable draft dramas yet",
    uploadNoDraftDesc: "Create a drama draft first, then come back here to upload episodes.",
    uploadGoCreate: "Create a Drama",
    uploadEpisodeNoLabel: "Episode number",
    uploadPricingFreeHint: "The first {free} episodes are free previews — this episode will be free automatically.",
    uploadPricingPaidHint: "Beyond the first {free} free episodes — viewers unlock this episode with the credit price below.",
    uploadPriceLabel: "Episode price (credits)",
    uploadDropTitle: "Click or drop a video file here",
    uploadDropHint: "MP4 / MOV / MKV / WebM · 9:16 vertical or 16:9 HD recommended",
    uploadUploadedReady: "Uploaded and ready — click Add Episode below to attach it",
    uploadAdvancedToggle: "Advanced: enter HLS URL or relative path manually",
    uploadSourceLabel: "Video source URL / path",
    uploadSpecTitle: "Publishing tips",
    uploadSpecs: [
      "The first 3 episodes serve as your free hook — lead with your strongest dramatic tension.",
      "MP4 uploads trigger automatic background HLS transcoding with signed anti-leech playback.",
      "Once your episodes are attached, head to Works and click Submit for Review.",
    ],
    uploadSubmitting: "Adding episode…",
    uploadSuccess: "Episode added and queued for transcoding",
    walletHeroEyebrow: "Creator Wallet · 70% Revenue Share",
    walletHeroAvailable: "Available to withdraw",
    walletHeroPending: "Pending settlement",
    walletHeroTotal: "Total earned",
    walletWithdrawHint: "T+1 payout processing. One-time KYC verification is required before your first withdrawal.",
    kycIdLabel: "ID number (CCCD / National ID)",
    kycTaxLabel: "Tax code",
    kycBankLabel: "Bank name",
    kycAccountLabel: "Bank account number",
    kycHolderLabel: "Account holder name",
    kycDocsLabel: "Identity document photos (Front / Back)",
    kycFrontDone: "Front ID uploaded",
    kycBackDone: "Back ID uploaded",
    meCreatorBadge: "70% Share",
    meAiToolTitle: "ZaiDrama AI Drama Studio",
    meAiToolBadge: "Unrestricted",
  },
  fr: {
    studioBadge: "Velvet Creator Studio",
    studioTitle: "Studio Créateur",
    studioSubtitle: "Créer avec l'IA · Publier · 70 % de revenus",
    aiToolBtn: "Outil IA",
    newDramaBtn: "Nouvelle série",
    backHome: "Retour à Velvet",
    gateEyebrow: "Velvet Creator Studio",
    gateHeadline: "Publiez vos séries courtes adultes et gardez 70 % des recettes",
    gateLead:
      "Activez votre studio en un clic. Téléversez vos épisodes, fixez vos tarifs et retirez vos gains en T+1.",
    gateSharePill: "70 % Créateur · 30 % Plateforme",
    gateStepsTitle: "De la création IA aux revenus en 3 étapes",
    gateSteps: [
      {
        num: "01",
        title: "Produisez avec l'IA",
        desc: "Sans équipe de tournage : demandez ZaiDrama sans restriction pour générer des séries cinématographiques cohérentes.",
      },
      {
        num: "02",
        title: "Téléversez et tarifez",
        desc: "Créez une série, déposez vos MP4 pour un transcodage HLS protégé et définissez vos épisodes gratuits.",
      },
      {
        num: "03",
        title: "Encaissez 70 %",
        desc: "Une fois publiée, chaque déblocage crédite 70 % directement sur votre portefeuille créateur.",
      },
    ],
    promoEyebrow: "Moteur IA recommandé · ZaiDrama sans restriction",
    promoTitle: "Besoin d'épisodes ? Créez vos séries avec ZaiDrama sans restriction",
    promoDesc:
      "Évitez les blocages arbitraires. Débloquez l'image, le rééclairage et la vidéo cohérente, puis publiez sur Velvet avec 70 % de partage.",
    promoHighlights: [
      "Validation habituelle sous 20 min",
      "Même visage sur chaque scène",
      "Web, Windows et macOS",
    ],
    promoCta: "Demander ZaiDrama sans restriction",
    promoSubNote: "Demande gratuite · Alerte e-mail dès validation",
    promoSideTitle: "Besoin de scènes IA ?",
    promoSideDesc:
      "Générez vos épisodes avec ZaiDrama sans restriction, exportez en MP4 puis glissez-les ici.",
    promoSideCta: "Obtenir l'accès ZaiDrama",
    overviewWelcome: "Vue d'ensemble",
    overviewSub: "Suivez vos revenus, brouillons et publications en un coup d'œil.",
    kpiAvailableHint: "Disponible dès validation KYC",
    kpiPendingHint: "En attente de règlement",
    kpiTotalHint: "Total cumulé (70 %)",
    kpiDramasHint: "Brouillons, en revue et publiés",
    kpiGoWithdraw: "Retirer",
    checklistTitle: "Lancez votre première série monétisée",
    checklistSub: "Suivez ces 3 étapes de la production aux revenus :",
    checklistSteps: [
      {
        title: "Préparez vos épisodes",
        desc: "Déjà prêt ? Passez à l'étape suivante. Sinon demandez ZaiDrama sans restriction.",
        cta: "Demander ZaiDrama",
      },
      {
        title: "Créez un brouillon",
        desc: "Renseignez le titre pour activer le téléversement d'épisodes.",
        cta: "Créer une série",
      },
      {
        title: "Téléversez et soumettez",
        desc: "Déposez vos vidéos MP4 puis soumettez la série pour publication.",
        cta: "Téléverser",
      },
    ],
    recentWorksTitle: "Séries récentes",
    viewAllWorks: "Tout voir",
    noWorksYet: "Aucune série créée",
    noWorksDesc: "Créez votre premier brouillon, ajoutez vos épisodes et gagnez 70 % des recettes.",
    ordersLabel: "déblocages",
    chartEmptyDesc: "Dès les premiers déblocages payants, votre courbe de revenus s'affichera ici.",
    worksSearchPlaceholder: "Rechercher par titre ou slug…",
    filterAll: "Tout",
    filterDraft: "Brouillon",
    filterPending: "En revue",
    filterPublished: "Publié",
    filterRejected: "Refusé",
    filterOffline: "Hors ligne",
    createModalTitle: "Nouveau brouillon",
    createModalDesc: "Saisissez le titre de la série, puis ajoutez vos épisodes avant soumission.",
    primaryTitleLabel: "Titre principal (Anglais / International)",
    primaryTitlePlaceholder: "ex. Midnight Velvet",
    zhTitleLabel: "Titre chinois (facultatif)",
    zhTitlePlaceholder: "ex. 午夜丝绒",
    editModalTitle: "Renommer la série",
    confirmModalCancel: "Annuler",
    confirmDeleteTitle: "Supprimer ce brouillon ?",
    confirmDeleteDesc: "Cette action supprime définitivement le brouillon et ses épisodes.",
    confirmDeleteAction: "Supprimer",
    confirmOfflineTitle: "Mettre hors ligne ?",
    confirmOfflineDesc: "La série ne sera plus visible dans le catalogue, sans affecter les achats passés.",
    confirmOfflineAction: "Mettre hors ligne",
    confirmDeleteEpTitle: "Supprimer cet épisode ?",
    confirmDeleteEpDesc: "La suppression n'est possible qu'en mode brouillon.",
    episodesUnit: "ép.",
    uploadAction: "Téléverser",
    saveChanges: "Enregistrer",
    creating: "Création…",
    statusLabels: {
      DRAFT: "Brouillon",
      PENDING: "En revue",
      PUBLISHED: "Publié",
      REJECTED: "Refusé",
      OFFLINE: "Hors ligne",
    },
    transcodeLabels: {
      READY: "Prêt",
      DONE: "Prêt",
      COMPLETED: "Prêt",
      PROCESSING: "Transcodage",
      QUEUED: "En file",
      PENDING: "En attente",
      FAILED: "Échec",
    },
    detailNoEpisodesDesc: "Aucun épisode téléversé. Cliquez sur Téléverser pour ajouter l'épisode 1.",
    detailFreeTag: "Aperçu gratuit",
    detailPaidTag: "{credits} crédits",
    uploadSubtitle: "Glissez-déposez vos fichiers MP4 / MOV : Velvet génère automatiquement les flux HLS protégés.",
    uploadStep1Label: "Série cible (brouillons modifiables uniquement)",
    uploadNoDraftTitle: "Aucun brouillon disponible",
    uploadNoDraftDesc: "Créez d'abord un brouillon de série avant de téléverser des épisodes.",
    uploadGoCreate: "Créer une série",
    uploadEpisodeNoLabel: "Numéro d'épisode",
    uploadPricingFreeHint: "Les {free} premiers épisodes sont gratuits : cet épisode sera gratuit automatiquement.",
    uploadPricingPaidHint: "Au-delà des {free} premiers épisodes gratuits : tarif en crédits ci-dessous.",
    uploadPriceLabel: "Prix de l'épisode (crédits)",
    uploadDropTitle: "Cliquez ou déposez un fichier vidéo ici",
    uploadDropHint: "MP4 / MOV / MKV / WebM · format 9:16 vertical ou 16:9 HD conseillé",
    uploadUploadedReady: "Fichier prêt — cliquez sur le bouton ci-dessous pour l'ajouter",
    uploadAdvancedToggle: "Avancé : saisir manuellement une URL HLS ou un chemin",
    uploadSourceLabel: "URL source / chemin relatif",
    uploadSpecTitle: "Conseils de publication",
    uploadSpecs: [
      "Les 3 premiers épisodes servent d'accroche gratuite : placez vos meilleures scènes dès le début.",
      "Le téléversement MP4 lance automatiquement le transcodage HLS protégé.",
      "Une fois vos épisodes ajoutés, soumettez la série depuis Mes œuvres.",
    ],
    uploadSubmitting: "Ajout en cours…",
    uploadSuccess: "Épisode ajouté et mis en file de transcodage",
    walletHeroEyebrow: "Portefeuille créateur · 70 % de revenus",
    walletHeroAvailable: "Solde retirable",
    walletHeroPending: "En attente",
    walletHeroTotal: "Total gagné",
    walletWithdrawHint: "Règlement T+1. Une vérification KYC unique est requise avant le premier retrait.",
    kycIdLabel: "Numéro d'identité (CCCD / Pièce d'identité)",
    kycTaxLabel: "Numéro fiscal (Tax Code)",
    kycBankLabel: "Nom de la banque",
    kycAccountLabel: "Numéro de compte bancaire",
    kycHolderLabel: "Titulaire du compte",
    kycDocsLabel: "Photos de pièce d'identité (Recto / Verso)",
    kycFrontDone: "Recto téléversé",
    kycBackDone: "Verso téléversé",
    meCreatorBadge: "70 % Revenus",
    meAiToolTitle: "ZaiDrama Studio IA",
    meAiToolBadge: "Sans restriction",
  },
};
