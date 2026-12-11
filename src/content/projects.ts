// Empty string = no data yet; the case study page hides that element.
export type ProjectCopy = {
  category: string; title: string; summary: string; role: string; time: string;
  context: string; myRole: string;
  goals: [string, string][];
  steps: string[]; // five texts, matched to the step titles in case.ts
  c1: string; c2: string;
  prompt: string; promptReply: string;
  results: [string, string][]; // [value, label]
  outcome: string; quote: string; lesson: string;
};

export type Project = {
  slug: string; year: string; kanji: string; jp: string;
  stamp: { rotate: number; w: number; h: number; radius: string; size: number };
  tools: string[]; live?: string; github?: string;
  en: ProjectCopy; ja: ProjectCopy;
};

export const projects: Project[] = [
  {
    slug: "rep-plate", year: "2026", kanji: "壱", jp: "作品 壱",
    stamp: { rotate: -7, w: 56, h: 56, radius: "5px 8px 4px 7px", size: 24 },
    tools: ["Claude", "Flutter", "Dart", "Drift"],
    en: {
      category: "MOBILE APP", title: "Rep & Plate",
      summary: "A personal Android app that tracks food and strength training toward a body-weight goal.",
      role: "Product design, AI engineering", time: "Dec 2026 – Present",
      context: "Tracking food and training usually needs two apps. Rep & Plate puts both in one place for one goal: a target body weight. It is a personal app, built for my own use.",
      myRole: "I defined the product, wrote its vocabulary and decisions, and built the app with Claude.",
      goals: [
        ["Log food with honest numbers", "Food comes from the Indonesian TKPI table, barcodes, labels or recipes. Each entry shows an Accuracy Level, and missing values show as N/A."],
        ["Log training fast", "Routines, a rest timer, and Volume and personal records for every exercise."],
        ["Keep data private", "All data stays on the phone, and AI help works through text that the user pastes into their own chat."],
      ],
      steps: [
        "Wrote the product spec and a glossary of terms such as Food, Serving, Saved Meal, Recipe and Routine.",
        "Explored features and trade-offs with Claude, and recorded two decisions: local-only data and AI through copy-paste.",
        "Designed the screens: food log, meal slots, workout, routines, targets, weight and backup.",
        "Built the app in Flutter and Dart with a local Drift database, in numbered tasks merged through pull requests.",
        "Tested with unit tests and ran the app on a real Android phone over USB.",
      ],
      c1: "Claude helped turn a loose idea into a spec. We named each concept once in a glossary and wrote the main decisions as short records.",
      c2: "Claude wrote code task by task. Each task became a branch and a pull request that I reviewed before it merged.",
      prompt: "", promptReply: "",
      results: [], outcome: "", quote: "", lesson: "",
    },
    ja: {
      category: "モバイルアプリ", title: "Rep & Plate",
      summary: "体重の目標に向けて、食事と筋トレを記録する個人用のAndroidアプリです。",
      role: "プロダクト設計、AIエンジニアリング", time: "2026年12月 – 現在",
      context: "食事とトレーニングの記録には、ふつう2つのアプリが必要です。Rep & Plateは、目標体重というひとつの目標のために、両方を1か所にまとめます。自分のために作った個人用アプリです。",
      myRole: "プロダクトの定義、用語と意思決定の整理を行い、Claudeとともにアプリを実装しました。",
      goals: [
        ["正直な数値で食事を記録", "食品はインドネシアのTKPI表、バーコード、ラベル、レシピから取り込みます。各記録に精度レベルを示し、値がない栄養素はN/Aと表示します。"],
        ["トレーニングを素早く記録", "ルーティン、休憩タイマー、種目ごとのボリュームと自己ベストに対応します。"],
        ["データを自分の手元に", "データはすべて端末内に保存します。AIの補助は、ユーザーが自分のチャットに貼り付けるテキストで行います。"],
      ],
      steps: [
        "プロダクト仕様と、食品・サービング・保存食・レシピ・ルーティンなどの用語集を作成しました。",
        "Claudeと機能やトレードオフを検討し、端末内保存とコピー＆ペーストによるAI活用の2つの決定を記録しました。",
        "食事ログ、食事スロット、ワークアウト、ルーティン、目標、体重、バックアップの画面を設計しました。",
        "FlutterとDart、端末内のDriftデータベースで実装しました。作業は番号付きのタスクに分け、プルリクエストで統合しました。",
        "ユニットテストで確認し、実機のAndroid端末にUSB接続して動作を確かめました。",
      ],
      c1: "Claudeとともに、漠然としたアイデアを仕様に落とし込みました。用語集で各概念を一度だけ定義し、主要な決定を短い記録にまとめました。",
      c2: "Claudeがタスクごとにコードを書き、各タスクはブランチとプルリクエストになります。私がレビューしてから統合しました。",
      prompt: "", promptReply: "",
      results: [], outcome: "", quote: "", lesson: "",
    },
  },
  {
    slug: "jp-verb-quiz", year: "2026", kanji: "弐", jp: "作品 弐",
    stamp: { rotate: 5, w: 58, h: 58, radius: "50%", size: 24 },
    tools: ["Claude", "Next.js", "React", "TypeScript", "Vitest", "Vercel"],
    live: "https://jp-verb-quiz.vercel.app", github: "https://github.com/Wijaya-Putra/jp-verb-quiz",
    en: {
      category: "WEB APP", title: "JP Verb Quiz",
      summary: "A website where a learner drills Japanese conjugation and looks up how verbs and adjectives conjugate.",
      role: "Extension and expansion", time: "Sep 2026 – Present",
      context: "I used a conjugation drill for Japanese practice and wanted more verbs, more forms and more adjectives. The original site had no maintenance for over two years. I extended it.",
      myRole: "I planned the new features, rewrote the app in React and TypeScript, and added the content, with Claude.",
      goals: [
        ["More to practise", "Thousands of words across JLPT N5 to N1, with filters for form, group and level."],
        ["Practise on a phone", "A mobile-friendly practice page with spoken pronunciation and example sentences."],
        ["Correct, tested conjugation", "A conjugation engine with unit tests that does not depend on React or Next.js."],
      ],
      steps: [
        "Used the original drill, listed what was missing, and chose to extend it.",
        "Defined terms such as Word, Form, Form Family and Quiz Pool, and recorded decisions as short ADRs.",
        "Designed the practice flow: filters, quiz, retry of missed questions, and session summary.",
        "Rewrote the site in Next.js, React and TypeScript, and added dictionary, grammar, forms and particles pages.",
        "Tested the engine with Vitest, checked content with an AI-check pass, and deployed on Vercel.",
      ],
      c1: "Claude helped decide the structure: pages hold no logic, the engine is pure, and each feature has its own folder. Decisions went into ADRs.",
      c2: "Claude wrote code and content in small pull requests. Content went through a script that checks it, and I reviewed the results.",
      prompt: "", promptReply: "",
      results: [["N5–N1", "JLPT levels covered"]],
      outcome: "The site is live on Vercel. It has a quiz, a dictionary, and pages for forms, grammar and particles.", quote: "", lesson: "",
    },
    ja: {
      category: "ウェブアプリ", title: "JP Verb Quiz",
      summary: "日本語の活用を練習し、動詞や形容詞の活用を調べられるウェブサイトです。",
      role: "拡張・発展", time: "2026年9月 – 現在",
      context: "日本語学習で活用ドリルを使っていて、もっと多くの動詞、活用形、形容詞がほしいと思いました。元のサイトは2年以上更新されていなかったため、拡張しました。",
      myRole: "Claudeとともに、新機能の計画、ReactとTypeScriptへの書き直し、コンテンツの追加を行いました。",
      goals: [
        ["練習できる量を増やす", "JLPT N5〜N1の数千語を、活用形・グループ・レベルで絞り込めるようにします。"],
        ["スマホで練習できる", "音声読み上げと例文つきの、モバイル対応の練習ページを用意します。"],
        ["正確でテスト済みの活用", "ReactやNext.jsに依存しない、ユニットテスト済みの活用エンジンを作ります。"],
      ],
      steps: [
        "元のドリルを使い、足りないものを整理して、拡張することに決めました。",
        "単語・活用形・活用形ファミリー・出題プールなどの用語を定義し、決定を短いADRに記録しました。",
        "絞り込み、出題、間違えた問題の再出題、セッションのまとめという練習の流れを設計しました。",
        "Next.js、React、TypeScriptで書き直し、辞書・文法・活用形・助詞のページを追加しました。",
        "Vitestでエンジンをテストし、AIチェックでコンテンツを確認して、Vercelに公開しました。",
      ],
      c1: "Claudeとともに構成を決めました。ページにロジックを置かず、エンジンは純粋な関数にし、機能ごとにフォルダを分けます。決定はADRに残しました。",
      c2: "Claudeが小さなプルリクエストでコードとコンテンツを書きました。コンテンツはチェック用スクリプトにかけ、結果を私が確認しました。",
      prompt: "", promptReply: "",
      results: [["N5–N1", "対応するJLPTレベル"]],
      outcome: "サイトはVercelで公開中です。クイズ、辞書、活用形・文法・助詞のページがあります。", quote: "", lesson: "",
    },
  },
  {
    slug: "photo-framer", year: "2026", kanji: "参", jp: "作品 参",
    stamp: { rotate: -4, w: 46, h: 70, radius: "23px", size: 22 },
    tools: ["Claude", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Vitest", "Vercel"],
    live: "https://photo-framer-xi.vercel.app", github: "https://github.com/Wijaya-Putra/photo-framer",
    en: {
      category: "WEB TOOL", title: "Photo Framer",
      summary: "A tool that puts a photo in a white frame and writes the camera details under it, read from the photo's EXIF data.",
      role: "Product design, AI engineering", time: "Aug 2026 – Nov 2026",
      context: "Photos shared online look better in a clean frame with the camera details under them. Photo Framer makes that frame in the browser, with no upload.",
      myRole: "I defined the product and its layouts, designed the settings panel, and built the tool with Claude.",
      goals: [
        ["Keep photos private", "Everything runs in the browser. The photo is never uploaded, and the output has no EXIF data, so no GPS location leaks."],
        ["Easy to adjust", "Pick EXIF tags, an aspect ratio, a font, a frame colour and sizes with sliders. The preview is the same image as the download."],
        ["Stay responsive", "Decoding and drawing run in a Web Worker, so large photos do not freeze the page."],
      ],
      steps: [
        "Defined the problem and the terms: Photo, Frame, Caption, Layout, Location and Palette.",
        "Explored layouts with Claude and chose two: Classic with a caption, and Postcard with location, date and colours.",
        "Designed the settings panel and the frame, with a dark mode and Japanese font options.",
        "Built the tool in Next.js with a pure planning function for frame rules and a worker that draws the plan.",
        "Tested the rules with unit tests, checked the page in the browser, and deployed on Vercel.",
      ],
      c1: "Claude helped define the frame rules and the two layouts. We kept sizes as fractions of the output width so the frame looks the same at every size.",
      c2: "Claude wrote the code in small pull requests. The frame rules are one tested function. I reviewed each change and ran the tool in the browser.",
      prompt: "", promptReply: "",
      results: [["1080 px", "output width"], ["2", "layouts: Classic and Postcard"]],
      outcome: "The tool is live on Vercel. It exports a 1080 px wide JPEG without EXIF data.", quote: "", lesson: "",
    },
    ja: {
      category: "ウェブツール", title: "Photo Framer",
      summary: "写真を白いフレームに入れ、写真のEXIFデータから読み取ったカメラ情報を下に添えるツールです。",
      role: "プロダクト設計、AIエンジニアリング", time: "2026年8月 – 2026年11月",
      context: "ネットで共有する写真は、すっきりしたフレームとカメラ情報があると引き立ちます。Photo Framerは、アップロードなしでブラウザ内にそのフレームを作ります。",
      myRole: "Claudeとともに、プロダクトとレイアウトの定義、設定パネルの設計、実装を行いました。",
      goals: [
        ["写真を外に出さない", "すべてブラウザ内で処理します。写真はアップロードされず、出力にEXIFデータが残らないため、GPSの位置情報も漏れません。"],
        ["調整しやすい", "EXIFタグ、縦横比、フォント、フレームの色、各サイズをスライダーで調整できます。プレビューはダウンロードと同じ画像です。"],
        ["軽快に動く", "デコードと描画はWeb Workerで行い、大きな写真でもページが固まりません。"],
      ],
      steps: [
        "課題と、写真・フレーム・キャプション・レイアウト・場所・パレットなどの用語を定義しました。",
        "Claudeとレイアウトを検討し、キャプションつきのクラシックと、場所・日付・色を添えるポストカードの2つに決めました。",
        "ダークモードと日本語フォントの選択肢を含む、設定パネルとフレームを設計しました。",
        "Next.jsで実装しました。フレームの規則は純粋な計画関数にまとめ、描画はWorkerが担当します。",
        "規則をユニットテストで確認し、ブラウザで動作を確かめて、Vercelに公開しました。",
      ],
      c1: "Claudeとともに、フレームの規則と2つのレイアウトを定めました。サイズは出力幅に対する割合にして、どの大きさでも同じ見た目になるようにしました。",
      c2: "Claudeが小さなプルリクエストでコードを書きました。フレームの規則はテスト済みのひとつの関数です。変更ごとにレビューし、ブラウザで動作を確認しました。",
      prompt: "", promptReply: "",
      results: [["1080 px", "出力の幅"], ["2", "レイアウト（クラシック・ポストカード）"]],
      outcome: "ツールはVercelで公開中です。EXIFデータのない、幅1080 pxのJPEGを出力します。", quote: "", lesson: "",
    },
  },
];
