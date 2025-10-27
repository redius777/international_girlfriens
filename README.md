# Global Girl Friends - グローバル恋愛ゲーム

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/license-MIT-green)](./LICENSE)

**Global Girl Friends** は、5人の多国籍ヒロインとの恋愛を楽しめるポリアモリー対応のビジュアルノベルゲームです。

## 🎮 ゲーム概要

- **ジャンル**: ポリアモリー対応恋愛アドベンチャーゲーム
- **舞台**: 東京
- **ヒロイン数**: 5人（韓国、日本、ブラジル、インド、イタリア）
- **プラットフォーム**: Webブラウザ（Windows/Mac/Linux対応）
- **プレイ時間**: 1エンディング約2～4時間

## 🌍 5人のヒロイン

1. **ジン・キム（Jin Kim）** - 19歳・韓国 🇰🇷
   - The Passionate Dreamer（情熱的な夢見者）
   - デザイン専攻の完璧主義者

2. **田中ユキ（Yuki Tanaka）** - 21歳・日本 🇯🇵
   - The Gentle Caretaker（優しき世話人）
   - 心理学専攻の思いやり深い女性

3. **イザベラ・サントス（Isabella Santos）** - 20歳・ブラジル 🇧🇷
   - The Vibrant Free Spirit（輝く自由な魂）
   - ダンス専攻のエネルギッシュな女性

4. **アイシャ・パテル（Aisha Patel）** - 22歳・インド 🇮🇳
   - The Intellectual Rebel（知的な反抗者）
   - コンピュータ科学専攻の論理的思考家

5. **ルチア・ロッシ（Lucia Rossi）** - 23歳・イタリア 🇮🇹
   - The Artistic Soul（芸術的な魂）
   - 芸術専攻の大学院生

## 🚀 クイックスタート

### 前提条件

- Node.js 18.0 以上
- npm 9.0 以上

### インストールと起動

```bash
# 1. 依存関係をインストール
npm install

# 2. 開発サーバーを起動
npm run dev

# 3. ブラウザで開く
http://localhost:3000
```

### Docker を使用する場合

```bash
# Docker コンテナをビルドして起動
docker-compose up --build

# ブラウザで開く
http://localhost:3000
```

## 🎯 ゲームの流れ

### ステージ1: 出会いと関係構築
- 各ヒロインと個別に関係を深める
- **目標**: 全員の好感度 60以上

### ステージ2: メインストーリーの展開
- 各ヒロインの人生の岐路をサポート
- **目標**: 全員の好感度 75以上

### ステージ3: ハーレムの発覚と受け入れ
- ⚠️ 最大の分岐点
- **目標**: 全員の好感度 80以上、信頼度 75以上

### ステージ4: 統合と日常生活
- 5人全員との共同生活
- **目標**: 関係維持

### ステージ5: 最終エンディング - 結婚式
- 春の桜咲く庭園での、5人との結婚式

## 🛠️ 技術スタック

- **Frontend**: Next.js 14 (App Router)
- **Language**: TypeScript 5.3
- **Styling**: Tailwind CSS 3.4
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 📁 プロジェクト構造

```
global-girl-friends/
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── page.tsx      # ホームページ
│   │   └── game/         # ゲーム画面
│   ├── components/       # Reactコンポーネント
│   │   ├── DialogBox.tsx
│   │   ├── ChoiceButton.tsx
│   │   └── CharacterStats.tsx
│   ├── lib/              # ユーティリティ・ロジック
│   │   ├── gameStore.ts  # Zustand状態管理
│   │   └── gameUtils.ts  # ゲームユーティリティ
│   └── types/            # TypeScript型定義
│       └── game.ts
├── public/
│   └── data/             # ゲームデータ（JSON）
│       ├── characters.json
│       └── scenarios_stage1.json
├── Dockerfile
├── docker-compose.yml
└── package.json
```

## 🎨 開発

### ビルド

```bash
npm run build
```

### プロダクション起動

```bash
npm run start
```

### 型チェック

```bash
npm run type-check
```

### Lint

```bash
npm run lint
```

## 📝 ゲームデータのカスタマイズ

ゲームのシナリオやキャラクターは `public/data/` ディレクトリのJSONファイルで定義されています。

### キャラクターの編集

`public/data/characters.json` を編集してキャラクターの設定を変更できます。

### シナリオの追加

`public/data/scenarios_stage1.json` を参考に新しいシナリオを作成できます。

## 🌟 主な機能

- ✅ ビジュアルノベル形式のストーリー進行
- ✅ 選択肢によるストーリー分岐
- ✅ リアルタイムの好感度・信頼度管理
- ✅ 5人のキャラクターとの並行した関係構築
- ✅ ハーレムエンディング対応
- ✅ LocalStorageによるセーブ機能
- ✅ レスポンシブデザイン

## 🎯 今後の実装予定

- [ ] ステージ2-5のシナリオ追加
- [ ] 個別エンディングの実装
- [ ] BGM/SE対応
- [ ] キャラクターイラスト追加
- [ ] セーブ/ロード機能の強化
- [ ] マルチ言語対応（英語、韓国語等）
- [ ] クラウドセーブ機能
- [ ] モバイル最適化

## 📄 ライセンス

MIT License

## 👥 貢献

Pull Requestsを歓迎します！

1. このリポジトリをフォーク
2. 新しいブランチを作成 (`git checkout -b feature/amazing-feature`)
3. 変更をコミット (`git commit -m 'Add some amazing feature'`)
4. ブランチにプッシュ (`git push origin feature/amazing-feature`)
5. Pull Requestを作成

## 📧 お問い合わせ

問題や質問がある場合は、Issueを作成してください。

---

**Made with ❤️ by Global Girl Friends Development Team**
