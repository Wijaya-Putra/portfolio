import type { StaticImageData } from "next/image";
import dekitaColour from "@/images/dekita-brand-colour.webp";
import dekitaIdea from "@/images/dekita-brand-idea.webp";
import dekitaLogo from "@/images/dekita-brand-logo.webp";
import dekitaHero from "@/images/dekita-hero.webp";
import dekitaScreen from "@/images/dekita-screen.webp";
import dekitaWire1 from "@/images/dekita-wireframes-1.webp";
import dekitaWire2 from "@/images/dekita-wireframes-2.webp";
import dekitaWire3 from "@/images/dekita-wireframes-3.webp";
import hanashiHero from "@/images/hanashi-hero.webp";
import hanashiMemory from "@/images/hanashi-memory.webp";
import hanashiSettings from "@/images/hanashi-settings.webp";
import photoHero from "@/images/photo-framer-hero.webp";
import photoScreen from "@/images/photo-framer-screen.webp";
import photoWire from "@/images/photo-framer-wireframes.webp";
import repHero from "@/images/rep-plate-hero.webp";
import repWire1 from "@/images/rep-plate-wireframes-1.webp";
import repWire2 from "@/images/rep-plate-wireframes-2.webp";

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

/** `en` and `ja` are the alt text. */
export type Picture = { src: StaticImageData; en: string; ja: string };

export type Project = {
  slug: string; year: string; kanji: string; jp: string;
  stamp: { rotate: number; w: number; h: number; radius: string; size: number };
  tools: string[]; live?: string; github?: string; brand?: string; // brand = link to the brand guideline
  hero: Picture; process: Picture[]; final?: Picture;
  en: ProjectCopy; ja: ProjectCopy;
};

export const projects: Project[] = [
  {
    slug: "dekita", year: "2026", kanji: "壱", jp: "作品 壱",
    stamp: { rotate: 5, w: 58, h: 58, radius: "50%", size: 24 },
    tools: ["AI coding tools", "Next.js", "React", "TypeScript", "Vitest", "Vercel"],
    live: "https://dekita-verb-conjugation.vercel.app", github: "https://github.com/Wijaya-Putra/dekita",
    brand: "https://claude.ai/artifact/BfhppPRKFmAyAcRnGcB3a4",
    hero: { src: dekitaHero, en: "Dekita landing page with the logo, the headline “Conjugate every Form until it feels natural.” and a question to try", ja: "ロゴ、見出し「Conjugate every Form until it feels natural.」、お試し問題が並ぶDekitaのトップページ" },
    process: [
      { src: dekitaWire1, en: "Early wireframes, under the first name JP-Verb-Quiz: the landing page, resources and dictionary", ja: "旧名称JP-Verb-Quizの頃の初期ワイヤーフレーム（トップページ、リソース、辞書）" },
      { src: dekitaWire2, en: "Early wireframes of the practice flow: setup, question, wrong answer and score", ja: "練習の流れ（設定、出題、不正解、結果）の初期ワイヤーフレーム" },
      { src: dekitaWire3, en: "Early wireframes of the reference pages for forms, particles and grammar", ja: "活用形、助詞、文法のリファレンスページの初期ワイヤーフレーム" },
      { src: dekitaIdea, en: "Brand guideline, the idea: the stem 食べ stays the same and the amber ending changes", ja: "ブランドガイドラインのアイデアのページ。語幹「食べ」は変わらず、琥珀色の語尾だけが変わる" },
      { src: dekitaLogo, en: "Brand guideline, the logo: an amber key with た beside the name Dekita, with “ta” highlighted", ja: "ブランドガイドラインのロゴのページ。「た」の琥珀色のキーと、「ta」を強調したDekitaの文字" },
      { src: dekitaColour, en: "Brand guideline, colour: each colour beside navy and white has one job", ja: "ブランドガイドラインの配色のページ。紺と白以外の色は、それぞれ役割をひとつだけ持つ" },
    ],
    final: { src: dekitaScreen, en: "Dekita practice page after a wrong answer: the wrong part is marked in red, with the Accepted Answer and the rule under it", ja: "不正解のあとのDekitaの練習ページ。間違えた部分が赤で示され、正解とルールが下に表示される" },
    en: {
      category: "WEB APP", title: "Dekita",
      summary: "A website where a learner practises Japanese conjugation, particles and JLPT-style questions, and looks up words, forms and grammar.",
      role: "Extension, redesign, brand identity", time: "Sep 2026 – Present",
      context: "I used a conjugation drill for Japanese practice and wanted more verbs, more forms and more adjectives. The original site had no maintenance for over two years. I extended it, first as JP Verb Quiz. In December 2026 it became Dekita (できた), “I did it!”: a name that is itself a conjugated verb.",
      myRole: "I planned the new features, rewrote the app in React and TypeScript, and added the content, with AI. Then I gave the site a new name, a brand identity and a design system, and redesigned every page to match.",
      goals: [
        ["More to practise, on any screen", "Thousands of words across JLPT N5 to N1, with filters for form, group and level, on a mobile-friendly page with spoken pronunciation and example sentences."],
        ["Correct, tested conjugation", "A conjugation engine with unit tests that does not depend on React or Next.js."],
        ["A brand that teaches", "The stem stays, the ending changes. Navy holds still and amber marks the part to learn, in the logo and on every page."],
      ],
      steps: [
        "Used the original drill, listed what was missing, and chose to extend it.",
        "Defined terms such as Word, Form, Form Family and Quiz Pool, and recorded decisions as short ADRs.",
        "Designed the practice flow: filters, quiz, retry of missed questions, and session summary. Later turned the look into a brand guideline and a design system: logo, voice, colour, type and components.",
        "Rewrote the site in Next.js, React and TypeScript, added dictionary, grammar, forms and particles pages, and then rebuilt every page in the Dekita design.",
        "Tested the engine with Vitest, checked content with an AI-check pass, and deployed on Vercel.",
      ],
      c1: "AI helped decide the structure: pages hold no logic, the engine is pure, and each feature has its own folder. Decisions went into ADRs.",
      c2: "AI wrote code and content in small pull requests. Content went through a script that checks it, and I reviewed the results.",
      prompt: "", promptReply: "",
      results: [["33,739", "words in the dictionary"], ["526", "grammar patterns, from JLPT N5 to N1"], ["78", "forms explained"]],
      outcome: "The site is live on Vercel under its new name and design. It has four ways to practise, a dictionary, and pages for forms, grammar and particles.", quote: "", lesson: "",
    },
    ja: {
      category: "ウェブアプリ", title: "Dekita",
      summary: "日本語の活用、助詞、JLPT形式の問題を練習し、単語・活用形・文法を調べられるウェブサイトです。",
      role: "拡張、リデザイン、ブランドアイデンティティ", time: "2026年9月 – 現在",
      context: "日本語学習で活用ドリルを使っていて、もっと多くの動詞、活用形、形容詞がほしいと思いました。元のサイトは2年以上更新されていなかったため、まずJP Verb Quizという名前で拡張しました。2026年12月に「Dekita（できた）」へ改名しました。名前そのものが、活用した動詞です。",
      myRole: "AIとともに、新機能の計画、ReactとTypeScriptへの書き直し、コンテンツの追加を行いました。その後、新しい名前、ブランドアイデンティティ、デザインシステムを整え、それに合わせて全ページをリデザインしました。",
      goals: [
        ["スマホでも、もっと練習できる", "JLPT N5〜N1の数千語を、活用形・グループ・レベルで絞り込めます。音声読み上げと例文つきで、モバイルにも対応します。"],
        ["正確でテスト済みの活用", "ReactやNext.jsに依存しない、ユニットテスト済みの活用エンジンを作ります。"],
        ["学びを伝えるブランド", "語幹は変わらず、語尾が変わる。ロゴでも各ページでも、紺は動かない部分を、琥珀色は覚える部分を示します。"],
      ],
      steps: [
        "元のドリルを使い、足りないものを整理して、拡張することに決めました。",
        "単語・活用形・活用形ファミリー・出題プールなどの用語を定義し、決定を短いADRに記録しました。",
        "絞り込み、出題、間違えた問題の再出題、セッションのまとめという練習の流れを設計しました。その後、ロゴ、言葉づかい、配色、書体、コンポーネントをブランドガイドラインとデザインシステムにまとめました。",
        "Next.js、React、TypeScriptで書き直し、辞書・文法・活用形・助詞のページを追加しました。その後、全ページをDekitaのデザインで作り直しました。",
        "Vitestでエンジンをテストし、AIチェックでコンテンツを確認して、Vercelに公開しました。",
      ],
      c1: "AIとともに構成を決めました。ページにロジックを置かず、エンジンは純粋な関数にし、機能ごとにフォルダを分けます。決定はADRに残しました。",
      c2: "AIが小さなプルリクエストでコードとコンテンツを書きました。コンテンツはチェック用スクリプトにかけ、結果を私が確認しました。",
      prompt: "", promptReply: "",
      results: [["33,739", "辞書の収録語数"], ["526", "文法パターン（JLPT N5〜N1）"], ["78", "解説つきの活用形"]],
      outcome: "新しい名前とデザインで、Vercelで公開中です。4つの練習モード、辞書、活用形・文法・助詞のページがあります。", quote: "", lesson: "",
    },
  },
  {
    slug: "hanashi", year: "2026", kanji: "弐", jp: "作品 弐",
    stamp: { rotate: 4, w: 62, h: 50, radius: "8px 5px 7px 4px", size: 24 },
    tools: ["AI coding tools", "Electron", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Ollama", "whisper.cpp", "AivisSpeech", "Vitest"],
    github: "https://github.com/Wijaya-Putra/hanashi",
    hero: { src: hanashiHero, en: "Hanashi Talk screen with a Japanese conversation, furigana and a draft correction card (sample data)", ja: "日本語の会話、ふりがな、添削カードが表示されたHanashiの会話画面（サンプルデータ）" },
    process: [
      { src: hanashiMemory, en: "Memory screen: each fact with the learner's own words, and edit and delete buttons (sample data)", ja: "メモリー画面。覚えた内容ごとに学習者の発言が添えられ、編集と削除ができる（サンプルデータ）" },
      { src: hanashiSettings, en: "Settings screen: the partner's personality, avatar and voice", ja: "設定画面。会話相手の性格、アバター、声を選べる" },
    ],
    en: {
      category: "DESKTOP APP", title: "Hanashi",
      summary: "A desktop app for spoken Japanese practice. An AI partner talks by voice, corrects each sentence and remembers the learner, all on one laptop.",
      role: "Product design, AI engineering", time: "Dec 2026 – Present",
      context: "I had no partner to practise speaking Japanese with every day. Text apps do not train the voice, and cloud tutors cost money, send speech to a server and forget the learner. Hanashi (話し) is a personal app for level N5 to N4 that runs on my own laptop.",
      myRole: "I defined the product, its conversation rules and its hardware limits, directed the design of the screens, and built the app with AI.",
      goals: [
        ["Talk like a friend", "The partner speaks first, uses casual speech, and follows up on the last session. After a long silence it checks in once."],
        ["Correct without stopping the talk", "A draft card under each line shows the fixed sentence, one short note and a grammar tag. Polite and casual forms are both correct."],
        ["Keep everything local", "Speech recognition, the language model and the voice all run on the laptop. The app saves text only, never audio."],
      ],
      steps: [
        "Wrote down the problem and the hardware limits, and benchmarked speech, language and voice models before building the app.",
        "Worked through the idea with AI question by question, then wrote specs and a glossary of terms such as Partner, Fact, Mood and Session.",
        "Designed the Talk and Memory screens on a canvas, then added Settings, a partner panel and avatars.",
        "Built the app in Electron, React and TypeScript, with one turn engine that connects Ollama, whisper.cpp and AivisSpeech.",
        "Tested the engine against fake local services, and measured the reply time in the real app window.",
      ],
      c1: "AI questioned the plan until the rules were clear: who leads the talk, what the partner remembers, and what stays out of version 1. The answers became specs and tickets.",
      c2: "AI wrote the code ticket by ticket. Each ticket had its own branch, and they came together in an integration branch before the pull request to main.",
      prompt: "", promptReply: "",
      results: [["1.3 s", "median time from the end of speech to the first sound"], ["2.5 s", "median time from the end of speech to the reply"], ["0", "audio files saved or sent to a cloud"]],
      outcome: "The app runs on a laptop with an 8 GB graphics card. The times come from 12 spoken test turns with other programs closed; with little free memory, replies are slower. It is for personal use, so there is no public download.", quote: "", lesson: "",
    },
    ja: {
      category: "デスクトップアプリ", title: "Hanashi",
      summary: "日本語の会話を練習するデスクトップアプリです。AIの相手が声で話し、発言ごとに添削し、学習者のことを覚えます。すべて1台のノートPCで動きます。",
      role: "プロダクト設計、AIエンジニアリング", time: "2026年12月 – 現在",
      context: "毎日日本語を話す練習相手がいませんでした。テキスト中心のアプリでは話す力がつかず、クラウドの会話サービスは費用がかかり、音声をサーバーに送り、学習者のことも忘れてしまいます。Hanashi（話し）は、自分のノートPCで動く、N5〜N4レベル向けの個人用アプリです。",
      myRole: "プロダクト、会話のルール、ハードウェアの制限を定義し、画面デザインの方向性を決め、AIとともに実装しました。",
      goals: [
        ["友達のように話す", "相手から話しかけ、くだけた話し方で、前回の話の続きを聞いてくれます。沈黙が続くと、一度だけ声をかけます。"],
        ["会話を止めずに添削", "発言の下のカードに、直した文、短い解説、文法タグを表示します。丁寧な形もくだけた形も正しいものとして扱います。"],
        ["すべてを端末内で", "音声認識、言語モデル、音声合成はすべてノートPC上で動きます。保存するのはテキストだけで、音声は保存しません。"],
      ],
      steps: [
        "課題とハードウェアの制限を整理し、アプリを作る前に音声認識・言語・音声合成のモデルを比較測定しました。",
        "AIからの質問に一つずつ答えてアイデアを固め、仕様書と、相手・事実・気分・セッションなどの用語集を作成しました。",
        "会話画面とメモリー画面をキャンバス上で設計し、その後、設定画面、相手のパネル、アバターを加えました。",
        "Electron、React、TypeScriptで実装しました。ひとつの会話エンジンがOllama、whisper.cpp、AivisSpeechをつなぎます。",
        "擬似的なローカルサービスでエンジンをテストし、実際のアプリ画面で返答までの時間を測定しました。",
      ],
      c1: "誰が会話をリードするか、何を覚えるか、最初のバージョンに何を入れないか。ルールが明確になるまでAIに計画を問い直してもらい、その答えを仕様書とチケットにまとめました。",
      c2: "AIがチケットごとにコードを書きました。各チケットは専用のブランチで進め、統合ブランチにまとめてから、プルリクエストでmainに取り込みました。",
      prompt: "", promptReply: "",
      results: [["1.3秒", "話し終えてから最初の声までの中央値"], ["2.5秒", "話し終えてから返答までの中央値"], ["0", "保存・クラウド送信される音声ファイル"]],
      outcome: "8 GBのグラフィックメモリを積んだノートPCで動作します。時間は、ほかのプログラムを閉じた状態で12回の発話を測定した値で、空きメモリが少ないと返答は遅くなります。個人用のため、一般公開のダウンロードはありません。", quote: "", lesson: "",
    },
  },
  {
    slug: "rep-plate", year: "2026", kanji: "参", jp: "作品 参",
    stamp: { rotate: -7, w: 56, h: 56, radius: "5px 8px 4px 7px", size: 24 },
    tools: ["AI coding tools", "Flutter", "Dart", "Drift"],
    github: "https://github.com/Wijaya-Putra/rep_plate",
    hero: { src: repHero, en: "Three Rep & Plate screens: the home screen, an active workout and the weekly food stats", ja: "Rep & Plateの3つの画面（ホーム、ワークアウト記録、週間の食事統計）" },
    process: [
      { src: repWire1, en: "Wireframes of the home, food diary, food stats and weekly review screens", ja: "ホーム、食事日記、食事統計、週間レビュー画面のワイヤーフレーム" },
      { src: repWire2, en: "Wireframes of the workout flow: routines, active workout, completion and exercise history", ja: "ワークアウトの流れ（ルーティン、記録中、完了、種目の履歴）のワイヤーフレーム" },
    ],
    en: {
      category: "MOBILE APP", title: "Rep & Plate",
      summary: "A personal Android app that tracks food and strength training toward a body-weight goal.",
      role: "Product design, AI engineering", time: "Dec 2026 – Present",
      context: "Tracking food and training usually needs two apps. Rep & Plate puts both in one place for one goal: a target body weight. It is a personal app, built for my own use.",
      myRole: "I directed the build with AI-assisted development. I owned the UX, the architecture and the QA, and I reviewed the AI-generated code.",
      goals: [
        ["Log food with honest numbers", "Food comes from the Indonesian TKPI table, barcodes, labels or recipes. Each entry shows an Accuracy Level, and missing values show as N/A."],
        ["Log training fast", "Routines, a rest timer, and Volume and personal records for every exercise."],
        ["Keep data private", "All data stays on the phone, and AI help works through text that the user pastes into their own chat."],
      ],
      steps: [
        "Wrote the product spec and a glossary of terms such as Food, Serving, Saved Meal, Recipe and Routine.",
        "Explored features and trade-offs with AI, and recorded two decisions: local-only data and AI through copy-paste.",
        "Designed the screens: food log, meal slots, workout, routines, targets, weight and backup.",
        "Built the app in Flutter and Dart with a local Drift database, in numbered tasks merged through pull requests.",
        "Tested with unit tests and ran the app on a real Android phone over USB.",
      ],
      c1: "AI helped turn a loose idea into a spec. We named each concept once in a glossary and wrote the main decisions as short records.",
      c2: "AI wrote code task by task. Each task became a branch and a pull request that I reviewed before it merged.",
      prompt: "", promptReply: "",
      results: [], outcome: "", quote: "", lesson: "",
    },
    ja: {
      category: "モバイルアプリ", title: "Rep & Plate",
      summary: "体重の目標に向けて、食事と筋トレを記録する個人用のAndroidアプリです。",
      role: "プロダクト設計、AIエンジニアリング", time: "2026年12月 – 現在",
      context: "食事とトレーニングの記録には、ふつう2つのアプリが必要です。Rep & Plateは、目標体重というひとつの目標のために、両方を1か所にまとめます。自分のために作った個人用アプリです。",
      myRole: "AIを活用した開発を主導しました。UX、アーキテクチャ、品質確認を担当し、AIが生成したコードをレビューしました。",
      goals: [
        ["正直な数値で食事を記録", "食品はインドネシアのTKPI表、バーコード、ラベル、レシピから取り込みます。各記録に精度レベルを示し、値がない栄養素はN/Aと表示します。"],
        ["トレーニングを素早く記録", "ルーティン、休憩タイマー、種目ごとのボリュームと自己ベストに対応します。"],
        ["データを自分の手元に", "データはすべて端末内に保存します。AIの補助は、ユーザーが自分のチャットに貼り付けるテキストで行います。"],
      ],
      steps: [
        "プロダクト仕様と、食品・サービング・保存食・レシピ・ルーティンなどの用語集を作成しました。",
        "AIと機能やトレードオフを検討し、端末内保存とコピー＆ペーストによるAI活用の2つの決定を記録しました。",
        "食事ログ、食事スロット、ワークアウト、ルーティン、目標、体重、バックアップの画面を設計しました。",
        "FlutterとDart、端末内のDriftデータベースで実装しました。作業は番号付きのタスクに分け、プルリクエストで統合しました。",
        "ユニットテストで確認し、実機のAndroid端末にUSB接続して動作を確かめました。",
      ],
      c1: "AIとともに、漠然としたアイデアを仕様に落とし込みました。用語集で各概念を一度だけ定義し、主要な決定を短い記録にまとめました。",
      c2: "AIがタスクごとにコードを書き、各タスクはブランチとプルリクエストになります。私がレビューしてから統合しました。",
      prompt: "", promptReply: "",
      results: [], outcome: "", quote: "", lesson: "",
    },
  },
  {
    slug: "photo-framer", year: "2026", kanji: "肆", jp: "作品 肆",
    stamp: { rotate: -4, w: 46, h: 70, radius: "23px", size: 22 },
    tools: ["AI coding tools", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Vitest", "Vercel"],
    live: "https://photo-framer-xi.vercel.app", github: "https://github.com/Wijaya-Putra/photo-framer",
    hero: { src: photoHero, en: "Photo Framer editor with a framed photo of lanterns and the settings panel", ja: "フレームに入れた提灯の写真と設定パネルが並ぶPhoto Framerの編集画面" },
    process: [
      { src: photoWire, en: "Wireframes of the landing page, the empty state and the two layouts", ja: "トップページ、写真がない状態、2つのレイアウトのワイヤーフレーム" },
    ],
    final: { src: photoScreen, en: "Photo Framer landing page with a strip of framed photos", ja: "フレームに入れた写真が並ぶPhoto Framerのトップページ" },
    en: {
      category: "WEB TOOL", title: "Photo Framer",
      summary: "A tool that puts a photo in a white frame and writes the camera details under it, read from the photo's EXIF data.",
      role: "Product design, AI engineering", time: "Aug 2026 – Nov 2026",
      context: "Photos shared online look better in a clean frame with the camera details under them. Photo Framer makes that frame in the browser, with no upload.",
      myRole: "I defined the product and its layouts, designed the settings panel, and built the tool with AI.",
      goals: [
        ["Keep photos private", "Everything runs in the browser. The photo is never uploaded, and the output has no EXIF data, so no GPS location leaks."],
        ["Easy to adjust", "Pick EXIF tags, an aspect ratio, a font, a frame colour and sizes with sliders. The preview is the same image as the download."],
        ["Stay responsive", "Decoding and drawing run in a Web Worker, so large photos do not freeze the page."],
      ],
      steps: [
        "Defined the problem and the terms: Photo, Frame, Caption, Layout, Location and Palette.",
        "Explored layouts with AI and chose two: Classic with a caption, and Postcard with location, date and colours.",
        "Designed the settings panel and the frame, with a dark mode and Japanese font options.",
        "Built the tool in Next.js with a pure planning function for frame rules and a worker that draws the plan.",
        "Tested the rules with unit tests, checked the page in the browser, and deployed on Vercel.",
      ],
      c1: "AI helped define the frame rules and the two layouts. We kept sizes as fractions of the output width so the frame looks the same at every size.",
      c2: "AI wrote the code in small pull requests. The frame rules are one tested function. I reviewed each change and ran the tool in the browser.",
      prompt: "", promptReply: "",
      results: [["1080 px", "output width"], ["2", "layouts: Classic and Postcard"]],
      outcome: "The tool is live on Vercel. It exports a 1080 px wide JPEG without EXIF data.", quote: "", lesson: "",
    },
    ja: {
      category: "ウェブツール", title: "Photo Framer",
      summary: "写真を白いフレームに入れ、写真のEXIFデータから読み取ったカメラ情報を下に添えるツールです。",
      role: "プロダクト設計、AIエンジニアリング", time: "2026年8月 – 2026年11月",
      context: "ネットで共有する写真は、すっきりしたフレームとカメラ情報があると引き立ちます。Photo Framerは、アップロードなしでブラウザ内にそのフレームを作ります。",
      myRole: "AIとともに、プロダクトとレイアウトの定義、設定パネルの設計、実装を行いました。",
      goals: [
        ["写真を外に出さない", "すべてブラウザ内で処理します。写真はアップロードされず、出力にEXIFデータが残らないため、GPSの位置情報も漏れません。"],
        ["調整しやすい", "EXIFタグ、縦横比、フォント、フレームの色、各サイズをスライダーで調整できます。プレビューはダウンロードと同じ画像です。"],
        ["軽快に動く", "デコードと描画はWeb Workerで行い、大きな写真でもページが固まりません。"],
      ],
      steps: [
        "課題と、写真・フレーム・キャプション・レイアウト・場所・パレットなどの用語を定義しました。",
        "AIとレイアウトを検討し、キャプションつきのクラシックと、場所・日付・色を添えるポストカードの2つに決めました。",
        "ダークモードと日本語フォントの選択肢を含む、設定パネルとフレームを設計しました。",
        "Next.jsで実装しました。フレームの規則は純粋な計画関数にまとめ、描画はWorkerが担当します。",
        "規則をユニットテストで確認し、ブラウザで動作を確かめて、Vercelに公開しました。",
      ],
      c1: "AIとともに、フレームの規則と2つのレイアウトを定めました。サイズは出力幅に対する割合にして、どの大きさでも同じ見た目になるようにしました。",
      c2: "AIが小さなプルリクエストでコードを書きました。フレームの規則はテスト済みのひとつの関数です。変更ごとにレビューし、ブラウザで動作を確認しました。",
      prompt: "", promptReply: "",
      results: [["1080 px", "出力の幅"], ["2", "レイアウト（クラシック・ポストカード）"]],
      outcome: "ツールはVercelで公開中です。EXIFデータのない、幅1080 pxのJPEGを出力します。", quote: "", lesson: "",
    },
  },
];
