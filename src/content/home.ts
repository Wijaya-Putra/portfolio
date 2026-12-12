const en = {
  navAbout: "About", navSkills: "Skills", navWork: "Work", navExp: "Experience", navContact: "Contact",
  eyebrow: "UI/UX Designer · AI Engineer · Graphic Designer",
  heroTitle: "I design products, and build them with AI.",
  heroLead:
    "I'm I Gede Putra Wijaya, an Informatics graduate from President University (GPA 3.91). I work across UI/UX design, AI engineering and graphic design, and I direct AI tools to turn product ideas into working software.",
  portraitAlt: "Portrait of I Gede Putra Wijaya in front of a city view",
  ctaWork: "View selected work", ctaCv: "Download CV",
  aboutTitle: "A designer who builds with AI.",
  about: [
    "I specialise in user interfaces, AI-built products and graphics that stay with people. My work sits where design meets engineering: I plan the product and its flows, then direct AI to build it. I own the decisions, review the code and test the result.",
    "A passion for art, design and code keeps me learning, through further study and through real projects. I aim to leave a lasting impression on the people I work with.",
  ],
  skillsTitle: "What I can do", alsoLabel: "Also",
  workTitle: "Selected work", workSub: "Each project opens into a full case study.", viewCase: "View case study",
  expTitle: "Experience", eduLabel: "Education",
  contactTitle: "Let's make something together.",
  contactBody: "I'm open to roles, collaborations and conversations about research.",
  footer: "Designed and built by Putra, with AI",
  facts: [
    ["Studied", "Information Technology, President University"],
    ["GPA", "3.91 / 4.00"],
    ["Based in", "Jakarta, Indonesia"],
    ["Languages", "Indonesian, English, Japanese (N5)"],
  ],
  caps: [
    { title: "Product & UI/UX Design", body: "I decide what to build, set priorities and define the first version. Then I turn it into user flows, wireframes and design systems that are easy to use.", tools: ["Figma", "Zeplin", "User flows", "Product specs", "User stories"] },
    { title: "AI-Assisted Development", body: "I direct AI tools to build working software. I write clear specs and constraints, keep the project context in order, and review the output for wrong logic and security holes.", tools: ["Prompt engineering", "Context management", "AI output review", "Debugging"] },
    { title: "Frontend Development", body: "I read, fix and refine the code behind the interface, for the web and for mobile.", tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Flutter"] },
    { title: "Architecture & Deployment", body: "I plan how the frontend, backend, database, authentication and APIs fit together, then put the product online. With version control, I can roll back a bad change.", tools: ["System design", "Git", "GitHub", "Vercel", "CI/CD"] },
    { title: "Testing & Maintenance", body: "I check features across devices and edge cases, ship updates from feedback, and write documentation that both people and AI can follow.", tools: ["QA", "Vitest", "Iteration", "Documentation"] },
    { title: "Graphic & Brand Design", body: "Social media content, brand identities, packaging and merchandise for student organisations, small businesses and my workplace.", tools: ["Canva", "Figma"] },
  ],
  soft: ["Problem decomposition", "Critical thinking", "Self-directed learning", "End-to-end ownership", "Adaptability", "Creative thinking", "Decision making", "Time management", "Project management", "Team leadership"],
  exp: [
    { date: "Feb 2024 – Present", role: "Implementation Engineer & Support Executive", org: "Octomate Pte Ltd", place: "Jakarta",
      points: ["Design UI/UX wireframes for user-friendly, on-brand interfaces.", "Test and troubleshoot the Octomate system.", "Handle daily support for Amazon Japan as a key client contact.", "Analyse operational and project data to improve team efficiency."] },
    { date: "Sept 2023 – Jan 2024", role: "Frontend Developer & UI/UX Designer Intern", org: "PT. Gila Makan Enak", place: "Jakarta",
      points: ["Designed the UX in Figma for a subsidiary's brand website.", "Built the frontend with Next.js and Tailwind CSS.", "Deployed the web app on Vercel."] },
  ],
  edu: [
    { date: "Aug 2021 – Dec 2024", school: "President University, Bekasi", detail: "Information Technology · GPA 3.91 / 4.00" },
  ],
};

const ja: typeof en = {
  navAbout: "私について", navSkills: "スキル", navWork: "作品", navExp: "経歴", navContact: "連絡先",
  eyebrow: "UI/UXデザイナー・AIエンジニア・グラフィックデザイナー",
  heroTitle: "AIとともに、設計し、形にする。",
  heroLead:
    "イ・グデ・プトラ・ウィジャヤです。プレジデント大学で情報技術を学びました（GPA 3.91）。UI/UXデザイン、AIエンジニアリング、グラフィックデザインに取り組み、AIツールを活用して、プロダクトのアイデアを実際に動くソフトウェアに仕上げます。",
  portraitAlt: "街の景色を背にしたイ・グデ・プトラ・ウィジャヤの写真",
  ctaWork: "作品を見る", ctaCv: "履歴書をダウンロード",
  aboutTitle: "AIでつくるデザイナー。",
  about: [
    "ユーザーインターフェース、AIでつくるプロダクト、そして心に残るグラフィックを得意としています。デザインとエンジニアリングの間に立ち、プロダクトとその流れを設計し、AIに指示を出して形にします。意思決定、コードのレビュー、テストは自分で責任を持って行います。",
    "アート、デザイン、コードへの情熱を原動力に、学びと実践を重ねています。一緒に働く人の心に残る仕事をすることが目標です。",
  ],
  skillsTitle: "できること", alsoLabel: "そのほか",
  workTitle: "主な作品", workSub: "各プロジェクトの詳しいケーススタディをご覧いただけます。", viewCase: "詳しく見る",
  expTitle: "経歴", eduLabel: "学歴",
  contactTitle: "一緒につくりましょう。",
  contactBody: "お仕事のご相談、共同制作、研究についてのお話を歓迎します。",
  footer: "デザイン・実装：プトラ（AIとともに）",
  facts: [
    ["専攻", "プレジデント大学 情報技術"],
    ["GPA", "3.91 / 4.00"],
    ["拠点", "インドネシア・ジャカルタ"],
    ["言語", "インドネシア語・英語・日本語（N5）"],
  ],
  caps: [
    { title: "プロダクト・UI/UXデザイン", body: "何をつくるかを決め、優先順位をつけ、最初のバージョンを定義します。それを使いやすいユーザーフロー、ワイヤーフレーム、デザインシステムに落とし込みます。", tools: ["Figma", "Zeplin", "ユーザーフロー", "プロダクト仕様", "ユーザーストーリー"] },
    { title: "AIを活用した開発", body: "AIツールに指示を出し、実際に動くソフトウェアをつくります。明確な仕様と制約を書き、プロジェクトの文脈を整え、誤ったロジックやセキュリティの穴がないか出力をレビューします。", tools: ["プロンプト設計", "コンテキスト管理", "AI出力のレビュー", "デバッグ"] },
    { title: "フロントエンド開発", body: "ウェブとモバイルの両方で、画面を支えるコードを読み、直し、磨き上げます。", tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Flutter"] },
    { title: "設計とデプロイ", body: "フロントエンド、バックエンド、データベース、認証、APIのつながりを設計し、プロダクトを公開します。バージョン管理により、問題のある変更は元に戻せます。", tools: ["システム設計", "Git", "GitHub", "Vercel", "CI/CD"] },
    { title: "テストと保守", body: "さまざまな端末や例外的なケースで機能を確認し、フィードバックをもとに更新します。人にもAIにもわかりやすいドキュメントを残します。", tools: ["QA", "Vitest", "継続的な改善", "ドキュメント"] },
    { title: "グラフィック・ブランドデザイン", body: "学生団体、小規模事業者、勤務先のために、SNSコンテンツ、ブランドアイデンティティ、パッケージ、グッズをデザインしてきました。", tools: ["Canva", "Figma"] },
  ],
  soft: ["課題の分解", "批判的思考", "自主的な学習", "最後までやり遂げる責任感", "適応力", "創造的思考", "意思決定", "時間管理", "プロジェクト管理", "チームリーダーシップ"],
  exp: [
    { date: "2024年2月 – 現在", role: "インプリメンテーションエンジニア 兼 サポート担当", org: "Octomate Pte Ltd", place: "ジャカルタ",
      points: ["ブランドに沿った使いやすいUIのワイヤーフレームを設計", "テストを通じてOctomateシステムの不具合を調査・解決", "Amazon Japanの日常サポートを主要窓口として担当", "業務・プロジェクトデータを分析し、チームの効率化に貢献"] },
    { date: "2023年9月 – 2024年1月", role: "フロントエンド開発・UI/UXデザイン インターン", org: "PT. Gila Makan Enak", place: "ジャカルタ",
      points: ["子会社ブランドサイトのUXをFigmaで設計", "Next.jsとTailwind CSSでフロントエンドを実装", "Vercelでアプリを公開"] },
  ],
  edu: [
    { date: "2021年8月 – 2024年12月", school: "プレジデント大学（ブカシ）", detail: "情報技術・GPA 3.91 / 4.00" },
  ],
};

export const home = { en, ja };
