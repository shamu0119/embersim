import React, { useMemo, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, Download, RotateCcw, Trophy, Sword, Shield, Shirt, Footprints, Gem, Sparkles } from "lucide-react";

const STAT_KEYS = ["attack", "troopAttack", "csAttack", "damageUp", "damageReduction"];

const statLabels = {
  attack: "攻撃力%",
  troopAttack: "兵士攻撃力%",
  csAttack: "CS攻撃力%",
  damageUp: "与ダメージ%",
  damageReduction: "被ダメージ軽減%",
};

const slots = [
  { key: "武器", icon: Sword },
  { key: "頭", icon: Shield },
  { key: "身体", icon: Shirt },
  { key: "靴", icon: Footprints },
  { key: "装飾", icon: Gem },
];

const defaultEmbers = [
  {
    id: "kibi",
    name: "吉備紫津乃",
    troop: "歩兵",
    element: "火",
    base: { attack: 120, troopAttack: 80, csAttack: 0, damageUp: 0, damageReduction: 0 },
  },
  {
    id: "raiga",
    name: "ライガ",
    troop: "騎兵",
    element: "雷",
    base: { attack: 105, troopAttack: 95, csAttack: 20, damageUp: 0, damageReduction: 8 },
  },
  {
    id: "gaia",
    name: "ガイア",
    troop: "弓兵",
    element: "土",
    base: { attack: 110, troopAttack: 70, csAttack: 10, damageUp: 15, damageReduction: 0 },
  },
];

const defaultEquipment = [
  {
    id: "care-taker",
    name: "ケアテイカー",
    slot: "武器",
    troop: "共通",
    element: "共通",
    mainAbilityTroop: "共通",
    sub3Unlocked: false,
    stats: { attack: 18.6, troopAttack: 0, csAttack: 0, damageUp: 0, damageReduction: 0 },
    sub1: { attack: 0, troopAttack: 0, csAttack: 0, damageUp: 0, damageReduction: 0 },
    sub2: { attack: 0, troopAttack: 0, csAttack: 0, damageUp: 0, damageReduction: 0 },
    sub3: { attack: 0, troopAttack: 0, csAttack: 0, damageUp: 0, damageReduction: 0 },
  },
  {
    id: "grudge-holder",
    name: "グラッジホールダー",
    slot: "武器",
    troop: "共通",
    element: "共通",
    mainAbilityTroop: "共通",
    sub3Unlocked: false,
    stats: { attack: 0, troopAttack: 18.5, csAttack: 0, damageUp: 0, damageReduction: 0 },
    sub1: { attack: 0, troopAttack: 0, csAttack: 0, damageUp: 0, damageReduction: 0 },
    sub2: { attack: 0, troopAttack: 0, csAttack: 0, damageUp: 0, damageReduction: 0 },
    sub3: { attack: 0, troopAttack: 0, csAttack: 0, damageUp: 0, damageReduction: 0 },
  },
  {
    id: "inner-conclift",
    name: "インナーコンクリフト",
    slot: "頭",
    troop: "共通",
    element: "共通",
    mainAbilityTroop: "共通",
    sub3Unlocked: false,
    stats: { attack: 11.6, troopAttack: 14.8, csAttack: 0, damageUp: 0, damageReduction: 0 },
    sub1: { attack: 0, troopAttack: 0, csAttack: 0, damageUp: 0, damageReduction: 0 },
    sub2: { attack: 0, troopAttack: 0, csAttack: 0, damageUp: 0, damageReduction: 0 },
    sub3: { attack: 0, troopAttack: 0, csAttack: 0, damageUp: 0, damageReduction: 0 },
  },
  {
    id: "destroyer-clothes",
    name: "世を滅ぼした男の服",
    slot: "身体",
    troop: "共通",
    element: "共通",
    mainAbilityTroop: "共通",
    sub3Unlocked: true,
    stats: { attack: 38.8, troopAttack: 14.6, csAttack: 0, damageUp: 0, damageReduction: 0 },
    sub1: { attack: 4, troopAttack: 0, csAttack: 0, damageUp: 0, damageReduction: 0 },
    sub2: { attack: 0, troopAttack: 4, csAttack: 0, damageUp: 0, damageReduction: 0 },
    sub3: { attack: 0, troopAttack: 0, csAttack: 5, damageUp: 0, damageReduction: 0 },
  },
  {
    id: "elemental-armor",
    name: "エレメンタルアーマー",
    slot: "身体",
    troop: "共通",
    element: "雷",
    mainAbilityTroop: "共通",
    sub3Unlocked: true,
    stats: { attack: 0, troopAttack: 25, csAttack: 8, damageUp: 0, damageReduction: 0 },
    sub1: { attack: 0, troopAttack: 3, csAttack: 0, damageUp: 0, damageReduction: 0 },
    sub2: { attack: 0, troopAttack: 0, csAttack: 3, damageUp: 0, damageReduction: 0 },
    sub3: { attack: 0, troopAttack: 0, csAttack: 5, damageUp: 0, damageReduction: 0 },
  },
  {
    id: "last-boots",
    name: "ラストブーツ",
    slot: "靴",
    troop: "歩兵",
    element: "共通",
    mainAbilityTroop: "歩兵",
    sub3Unlocked: false,
    stats: { attack: 23.9, troopAttack: 0, csAttack: 0, damageUp: 0, damageReduction: 0 },
    sub1: { attack: 0, troopAttack: 0, csAttack: 0, damageUp: 0, damageReduction: 0 },
    sub2: { attack: 0, troopAttack: 0, csAttack: 0, damageUp: 0, damageReduction: 0 },
    sub3: { attack: 0, troopAttack: 0, csAttack: 0, damageUp: 0, damageReduction: 0 },
  },
  {
    id: "thunder-boots",
    name: "雷鳴のブーツ",
    slot: "靴",
    troop: "騎兵",
    element: "共通",
    mainAbilityTroop: "騎兵",
    sub3Unlocked: false,
    stats: { attack: 12, troopAttack: 16, csAttack: 0, damageUp: 0, damageReduction: 0 },
    sub1: { attack: 0, troopAttack: 0, csAttack: 0, damageUp: 0, damageReduction: 0 },
    sub2: { attack: 0, troopAttack: 0, csAttack: 0, damageUp: 0, damageReduction: 0 },
    sub3: { attack: 0, troopAttack: 0, csAttack: 0, damageUp: 0, damageReduction: 0 },
  },
  {
    id: "desert-wanderer",
    name: "デザートワンダラー",
    slot: "靴",
    troop: "弓兵",
    element: "共通",
    mainAbilityTroop: "弓兵",
    sub3Unlocked: false,
    stats: { attack: 0, troopAttack: 15.1, csAttack: 0, damageUp: 0, damageReduction: 0 },
    sub1: { attack: 0, troopAttack: 0, csAttack: 0, damageUp: 0, damageReduction: 0 },
    sub2: { attack: 0, troopAttack: 0, csAttack: 0, damageUp: 0, damageReduction: 0 },
    sub3: { attack: 0, troopAttack: 0, csAttack: 0, damageUp: 0, damageReduction: 0 },
  },
  {
    id: "blasphemy-earring",
    name: "冒涜の耳飾り",
    slot: "装飾",
    troop: "共通",
    element: "共通",
    mainAbilityTroop: "共通",
    sub3Unlocked: false,
    stats: { attack: 60.6, troopAttack: 11.8, csAttack: 0, damageUp: 0, damageReduction: 0 },
    sub1: { attack: 0, troopAttack: 0, csAttack: 0, damageUp: 0, damageReduction: 0 },
    sub2: { attack: 0, troopAttack: 0, csAttack: 0, damageUp: 0, damageReduction: 0 },
    sub3: { attack: 0, troopAttack: 0, csAttack: 0, damageUp: 0, damageReduction: 0 },
  },
];

function emptyStats() {
  return { attack: 0, troopAttack: 0, csAttack: 0, damageUp: 0, damageReduction: 0 };
}

function fmt(value) {
  return Number(value || 0).toLocaleString("ja-JP", { maximumFractionDigits: 1 });
}

function normalizeHeader(value) {
  return String(value || "").trim().replace(/^\uFEFF/, "");
}

function parseNumber(value) {
  if (value === undefined || value === null || value === "") return 0;
  const parsed = Number(String(value).replace("%", "").trim());
  return Number.isFinite(parsed) ? parsed : 0;
}

function parseCSV(text) {
  const rows = [];
  let row = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const next = text[i + 1];
    if (char === '"' && inQuotes && next === '"') {
      current += '"';
      i += 1;
    } else if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === "," && !inQuotes) {
      row.push(current);
      current = "";
    } else if ((char === "\n" || char === "\r") && !inQuotes) {
      if (char === "\r" && next === "\n") i += 1;
      row.push(current);
      rows.push(row);
      row = [];
      current = "";
    } else {
      current += char;
    }
  }
  row.push(current);
  rows.push(row);
  return rows.filter((r) => r.some((cell) => String(cell).trim() !== ""));
}

function rowsToObjects(rows) {
  const [headers, ...body] = rows;
  const normalized = headers.map(normalizeHeader);
  return body.map((row) => Object.fromEntries(normalized.map((header, index) => [header, row[index] ?? ""])));
}

function mapEmber(row, index) {
  return {
    id: row.id || `ember-${index + 1}`,
    name: row.name || row["名前"] || row["エンバース名"] || `エンバース${index + 1}`,
    troop: row.troop || row["兵種"] || "共通",
    element: row.element || row["属性"] || "共通",
    base: {
      attack: parseNumber(row.attack || row["攻撃力%"] || row["攻撃力"]),
      troopAttack: parseNumber(row.troopAttack || row["兵士攻撃力%"] || row["兵士攻撃力"]),
      csAttack: parseNumber(row.csAttack || row["CS攻撃力%"] || row["CS攻撃力"]),
      damageUp: parseNumber(row.damageUp || row["与ダメージ%"] || row["与ダメージ"]),
      damageReduction: parseNumber(row.damageReduction || row["被ダメージ軽減%"] || row["被ダメージ軽減"]),
    },
  };
}

function mapEquipment(row, index) {
  return {
    id: row.id || `equip-${index + 1}`,
    name: row.name || row["名前"] || row["装備名"] || `装備${index + 1}`,
    slot: row.slot || row["部位"] || "武器",
    troop: row.troop || row["兵種"] || "共通",
    element: row.element || row["属性"] || "共通",
    mainAbilityTroop: row.mainAbilityTroop || row["メインアビリティ兵種"] || row["メイン兵種"] || row.troop || row["兵種"] || "共通",
    sub3Unlocked: ["true", "1", "yes", "有", "あり", "解放"].includes(String(row.sub3Unlocked || row["サブ3解放"] || "").toLowerCase()),
    stats: {
      attack: parseNumber(row.attack || row["攻撃力%"] || row["攻撃力"]),
      troopAttack: parseNumber(row.troopAttack || row["兵士攻撃力%"] || row["兵士攻撃力"]),
      csAttack: parseNumber(row.csAttack || row["CS攻撃力%"] || row["CS攻撃力"]),
      damageUp: parseNumber(row.damageUp || row["与ダメージ%"] || row["与ダメージ"]),
      damageReduction: parseNumber(row.damageReduction || row["被ダメージ軽減%"] || row["被ダメージ軽減"]),
    },
    sub1: {
      attack: parseNumber(row.sub1Attack || row["サブ1攻撃力%"]),
      troopAttack: parseNumber(row.sub1TroopAttack || row["サブ1兵士攻撃力%"]),
      csAttack: parseNumber(row.sub1CsAttack || row["サブ1CS攻撃力%"]),
      damageUp: parseNumber(row.sub1DamageUp || row["サブ1与ダメージ%"]),
      damageReduction: parseNumber(row.sub1DamageReduction || row["サブ1被ダメージ軽減%"]),
    },
    sub2: {
      attack: parseNumber(row.sub2Attack || row["サブ2攻撃力%"]),
      troopAttack: parseNumber(row.sub2TroopAttack || row["サブ2兵士攻撃力%"]),
      csAttack: parseNumber(row.sub2CsAttack || row["サブ2CS攻撃力%"]),
      damageUp: parseNumber(row.sub2DamageUp || row["サブ2与ダメージ%"]),
      damageReduction: parseNumber(row.sub2DamageReduction || row["サブ2被ダメージ軽減%"]),
    },
    sub3: {
      attack: parseNumber(row.sub3Attack || row["サブ3攻撃力%"]),
      troopAttack: parseNumber(row.sub3TroopAttack || row["サブ3兵士攻撃力%"]),
      csAttack: parseNumber(row.sub3CsAttack || row["サブ3CS攻撃力%"]),
      damageUp: parseNumber(row.sub3DamageUp || row["サブ3与ダメージ%"]),
      damageReduction: parseNumber(row.sub3DamageReduction || row["サブ3被ダメージ軽減%"]),
    },
  };
}

function getEquipmentStats(item, options) {
  const result = { ...emptyStats() };
  if (!item) return result;
  for (const key of STAT_KEYS) {
    result[key] += item.stats?.[key] || 0;
    if (options.includeSub1) result[key] += item.sub1?.[key] || 0;
    if (options.includeSub2) result[key] += item.sub2?.[key] || 0;
    if (options.includeSub3 && item.sub3Unlocked) result[key] += item.sub3?.[key] || 0;
    if (options.bodySub3Bonus && item.slot === "身体" && item.sub3Unlocked && key === "csAttack") {
      result[key] += Number(options.bodySub3BonusValue || 0);
    }
  }
  return result;
}

function canEquip(item, ember, options) {
  if (!item || !ember) return false;
  if (options.restrictElement && item.element !== "共通" && item.element !== ember.element) return false;
  if (options.excludeElementalArmorWhenNotThunder && item.id === "elemental-armor" && ember.element !== "雷") return false;
  if (options.restrictBootsByTroop && item.slot === "靴" && item.mainAbilityTroop !== "共通" && item.mainAbilityTroop !== ember.troop) return false;
  return true;
}

function addStats(a, b) {
  const result = { ...a };
  for (const key of STAT_KEYS) result[key] = (result[key] || 0) + (b[key] || 0);
  return result;
}

function scoreStats(stats, weights) {
  return STAT_KEYS.reduce((sum, key) => sum + (stats[key] || 0) * (weights[key] || 0), 0);
}

function buildCsv(rows) {
  const escape = (value) => {
    const s = String(value ?? "");
    if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  };
  return rows.map((row) => row.map(escape).join(",")).join("\n");
}

export default function EmberEquipmentStatusSimulator() {
  const emberFileRef = useRef(null);
  const equipmentFileRef = useRef(null);
  const [embers, setEmbers] = useState(defaultEmbers);
  const [equipment, setEquipment] = useState(defaultEquipment);
  const [emberId, setEmberId] = useState(defaultEmbers[0].id);
  const [selectedEquip, setSelectedEquip] = useState({ 武器: "care-taker", 頭: "inner-conclift", 身体: "destroyer-clothes", 靴: "last-boots", 装飾: "blasphemy-earring" });
  const [options, setOptions] = useState({
    includeSub1: true,
    includeSub2: true,
    includeSub3: true,
    bodySub3Bonus: true,
    bodySub3BonusValue: 5,
    restrictElement: true,
    restrictBootsByTroop: true,
    excludeElementalArmorWhenNotThunder: true,
  });
  const [weights, setWeights] = useState({ attack: 1, troopAttack: 1, csAttack: 1, damageUp: 1, damageReduction: 0.5 });
  const [message, setMessage] = useState("仮データで動作中。CSVを読み込むと実データに差し替わります。");

  const ember = embers.find((item) => item.id === emberId) || embers[0];

  const selectedItems = useMemo(() => {
    return slots.map((slot) => equipment.find((item) => item.id === selectedEquip[slot.key])).filter(Boolean);
  }, [equipment, selectedEquip]);

  const total = useMemo(() => {
    let result = { ...ember.base };
    for (const item of selectedItems) result = addStats(result, getEquipmentStats(item, options));
    return result;
  }, [ember, selectedItems, options]);

  const ranking = useMemo(() => {
    const bySlot = Object.fromEntries(
      slots.map((slot) => [
        slot.key,
        equipment
          .filter((item) => item.slot === slot.key)
          .filter((item) => canEquip(item, ember, options))
          .map((item) => {
            const itemStats = getEquipmentStats(item, options);
            return { ...item, itemStats, score: scoreStats(itemStats, weights) };
          })
          .sort((a, b) => b.score - a.score)
          .slice(0, 5),
      ])
    );
    return bySlot;
  }, [equipment, ember, options, weights]);

  const recommendedEquip = useMemo(() => {
    const result = {};
    for (const slot of slots) result[slot.key] = ranking[slot.key]?.[0]?.id || "";
    return result;
  }, [ranking]);

  const recommendedTotal = useMemo(() => {
    let result = { ...ember.base };
    for (const slot of slots) {
      const item = equipment.find((eq) => eq.id === recommendedEquip[slot.key]);
      result = addStats(result, getEquipmentStats(item, options));
    }
    return result;
  }, [ember, equipment, recommendedEquip, options]);

  const handleCsv = async (file, type) => {
    if (!file) return;
    const text = await file.text();
    const objects = rowsToObjects(parseCSV(text));
    if (type === "ember") {
      const mapped = objects.map(mapEmber).filter((item) => item.name);
      if (mapped.length) {
        setEmbers(mapped);
        setEmberId(mapped[0].id);
        setMessage(`エンバースCSVを${mapped.length}件読み込みました。`);
      }
    } else {
      const mapped = objects.map(mapEquipment).filter((item) => item.name && item.slot);
      if (mapped.length) {
        setEquipment(mapped);
        setSelectedEquip({});
        setMessage(`装備CSVを${mapped.length}件読み込みました。`);
      }
    }
  };

  const downloadText = (filename, text) => {
    const blob = new Blob(["\uFEFF" + text], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportResult = () => {
    const rows = [
      ["エンバース", ember.name],
      ["兵種", ember.troop],
      ["属性", ember.element],
      [],
      ["ステータス", "基礎", "装備込み"],
      ...STAT_KEYS.map((key) => [statLabels[key], fmt(ember.base[key]), fmt(total[key])]),
      [],
      ["部位", "装備名", ...STAT_KEYS.map((key) => statLabels[key])],
      ...slots.map((slot) => {
        const item = equipment.find((eq) => eq.id === selectedEquip[slot.key]);
        const itemStats = getEquipmentStats(item, options);
        return [slot.key, item?.name || "未選択", ...STAT_KEYS.map((key) => fmt(itemStats[key]))];
      }),
    ];
    downloadText(`ステータス結果_${ember.name}.csv`, buildCsv(rows));
  };

  const exportTemplates = () => {
    const emberRows = [
      ["id", "name", "troop", "element", "attack", "troopAttack", "csAttack", "damageUp", "damageReduction"],
      ["sample", "サンプル", "歩兵", "火", 100, 80, 0, 0, 0],
    ];
    const equipRows = [
      ["id", "name", "slot", "troop", "element", "mainAbilityTroop", "sub3Unlocked", "attack", "troopAttack", "csAttack", "damageUp", "damageReduction", "sub1Attack", "sub1TroopAttack", "sub1CsAttack", "sub1DamageUp", "sub1DamageReduction", "sub2Attack", "sub2TroopAttack", "sub2CsAttack", "sub2DamageUp", "sub2DamageReduction", "sub3Attack", "sub3TroopAttack", "sub3CsAttack", "sub3DamageUp", "sub3DamageReduction"],
      ["sample-weapon", "サンプル武器", "武器", "共通", "共通", "共通", "false", 10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    ];
    downloadText("エンバースCSVテンプレート.csv", buildCsv(emberRows));
    setTimeout(() => downloadText("装備CSVテンプレート.csv", buildCsv(equipRows)), 200);
  };

  const reset = () => {
    setEmbers(defaultEmbers);
    setEquipment(defaultEquipment);
    setEmberId(defaultEmbers[0].id);
    setSelectedEquip({ 武器: "care-taker", 頭: "inner-conclift", 身体: "destroyer-clothes", 靴: "last-boots", 装飾: "blasphemy-earring" });
    setMessage("仮データに戻しました。");
  };

  const applyRecommended = () => {
    setSelectedEquip(recommendedEquip);
    setMessage("現在の重みに基づく最適装備を反映しました。");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 text-slate-900">
      <div className="mx-auto max-w-7xl space-y-4">
        <div className="flex flex-col gap-3 rounded-3xl bg-white p-5 shadow-sm md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm text-slate-500">エンバース × 装備 × サブアビリティ</p>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">ステータスシミュレータ</h1>
            <p className="mt-2 text-sm text-slate-600">キャラクターと装備を選び、装備制限・サブアビリティ・最適ランキング・CSV入出力まで確認できます。</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={exportTemplates} className="gap-2 rounded-2xl"><Download className="h-4 w-4" /> テンプレ出力</Button>
            <Button variant="outline" onClick={exportResult} className="gap-2 rounded-2xl"><Download className="h-4 w-4" /> 結果CSV</Button>
            <Button variant="outline" onClick={reset} className="gap-2 rounded-2xl"><RotateCcw className="h-4 w-4" /> 初期化</Button>
          </div>
        </div>

        <Card className="rounded-3xl shadow-sm">
          <CardContent className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-slate-600">{message}</p>
            <div className="flex flex-wrap gap-2">
              <input ref={emberFileRef} type="file" accept=".csv" className="hidden" onChange={(e) => handleCsv(e.target.files?.[0], "ember")} />
              <input ref={equipmentFileRef} type="file" accept=".csv" className="hidden" onChange={(e) => handleCsv(e.target.files?.[0], "equipment")} />
              <Button variant="secondary" onClick={() => emberFileRef.current?.click()} className="gap-2 rounded-2xl"><Upload className="h-4 w-4" /> エンバースCSV</Button>
              <Button variant="secondary" onClick={() => equipmentFileRef.current?.click()} className="gap-2 rounded-2xl"><Upload className="h-4 w-4" /> 装備CSV</Button>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="simulator" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3 rounded-2xl bg-white p-1 shadow-sm">
            <TabsTrigger value="simulator" className="rounded-xl">シミュレータ</TabsTrigger>
            <TabsTrigger value="ranking" className="rounded-xl">最適ランキング</TabsTrigger>
            <TabsTrigger value="settings" className="rounded-xl">設定</TabsTrigger>
          </TabsList>

          <TabsContent value="simulator" className="space-y-4">
            <div className="grid gap-4 lg:grid-cols-[390px_1fr]">
              <Card className="rounded-3xl shadow-sm">
                <CardContent className="space-y-5 p-5">
                  <div>
                    <label className="mb-2 block text-sm font-semibold">エンバース</label>
                    <Select value={ember?.id} onValueChange={setEmberId}>
                      <SelectTrigger className="rounded-2xl"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {embers.map((item) => <SelectItem key={item.id} value={item.id}>{item.name} / {item.troop} / {item.element}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="rounded-2xl bg-slate-100 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-bold">{ember.name}</h2>
                      <div className="flex gap-2"><Badge variant="secondary">{ember.troop}</Badge><Badge variant="secondary">{ember.element}</Badge></div>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                      {STAT_KEYS.map((key) => <div key={key} className="rounded-xl bg-white p-3"><div className="text-xs text-slate-500">基礎 {statLabels[key]}</div><div className="text-lg font-bold">{fmt(ember.base[key])}</div></div>)}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h2 className="font-bold">装備選択</h2>
                    {slots.map((slot) => {
                      const Icon = slot.icon;
                      const optionsForSlot = equipment.filter((item) => item.slot === slot.key);
                      return (
                        <div key={slot.key}>
                          <label className="mb-1 flex items-center gap-2 text-sm font-semibold"><Icon className="h-4 w-4" /> {slot.key}</label>
                          <Select value={selectedEquip[slot.key] || "none"} onValueChange={(value) => setSelectedEquip((prev) => ({ ...prev, [slot.key]: value === "none" ? "" : value }))}>
                            <SelectTrigger className="rounded-2xl"><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="none">未選択</SelectItem>
                              {optionsForSlot.map((item) => {
                                const disabled = !canEquip(item, ember, options);
                                return <SelectItem key={item.id} value={item.id} disabled={disabled}>{item.name}{disabled ? "（制限対象）" : ""}</SelectItem>;
                              })}
                            </SelectContent>
                          </Select>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-4">
                <Card className="rounded-3xl shadow-sm">
                  <CardContent className="p-5">
                    <h2 className="mb-4 text-xl font-bold">合算ステータス</h2>
                    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                      {STAT_KEYS.map((key) => {
                        const base = ember.base[key] || 0;
                        const equipValue = total[key] - base;
                        return <div key={key} className="rounded-2xl border bg-white p-4"><div className="text-sm text-slate-500">{statLabels[key]}</div><div className="mt-1 text-3xl font-black">{fmt(total[key])}</div><div className="mt-2 text-xs text-slate-500">基礎 {fmt(base)} + 装備 {fmt(equipValue)}</div></div>;
                      })}
                    </div>
                  </CardContent>
                </Card>

                <Card className="rounded-3xl shadow-sm">
                  <CardContent className="p-5">
                    <h2 className="mb-4 text-xl font-bold">選択中の装備内訳</h2>
                    <div className="overflow-auto rounded-2xl border bg-white">
                      <table className="w-full min-w-[760px] text-sm">
                        <thead className="bg-slate-100 text-left text-slate-600"><tr><th className="p-3">部位</th><th className="p-3">装備名</th>{STAT_KEYS.map((key) => <th key={key} className="p-3">{statLabels[key]}</th>)}</tr></thead>
                        <tbody>
                          {slots.map((slot) => {
                            const item = equipment.find((eq) => eq.id === selectedEquip[slot.key]);
                            const itemStats = getEquipmentStats(item, options);
                            return <tr key={slot.key} className="border-t"><td className="p-3 font-semibold">{slot.key}</td><td className="p-3">{item?.name || "未選択"}</td>{STAT_KEYS.map((key) => <td key={key} className="p-3">{fmt(itemStats[key])}</td>)}</tr>;
                          })}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="ranking" className="space-y-4">
            <Card className="rounded-3xl shadow-sm">
              <CardContent className="flex flex-col gap-3 p-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-xl font-bold">現在の重みでの最適装備</h2>
                  <p className="text-sm text-slate-600">重みは設定タブで変更できます。攻撃寄せ、CS寄せ、耐久寄せなどに調整できます。</p>
                </div>
                <Button onClick={applyRecommended} className="gap-2 rounded-2xl"><Sparkles className="h-4 w-4" /> 最適装備を反映</Button>
              </CardContent>
            </Card>

            <div className="grid gap-4 lg:grid-cols-2">
              {slots.map((slot) => {
                const Icon = slot.icon;
                return (
                  <Card key={slot.key} className="rounded-3xl shadow-sm">
                    <CardContent className="p-5">
                      <h3 className="mb-3 flex items-center gap-2 font-bold"><Icon className="h-4 w-4" /> {slot.key}ランキング</h3>
                      <div className="space-y-2">
                        {(ranking[slot.key] || []).map((item, index) => (
                          <div key={item.id} className="rounded-2xl border bg-white p-3">
                            <div className="flex items-center justify-between gap-2"><div className="flex items-center gap-2"><Badge>{index + 1}</Badge><span className="font-semibold">{item.name}</span></div><div className="flex items-center gap-1 text-sm font-bold"><Trophy className="h-4 w-4" /> {fmt(item.score)}</div></div>
                            <div className="mt-2 grid grid-cols-3 gap-2 text-xs text-slate-600 md:grid-cols-5">{STAT_KEYS.map((key) => <div key={key} className="rounded-xl bg-slate-100 p-2"><div>{statLabels[key]}</div><div className="font-bold text-slate-900">{fmt(item.itemStats[key])}</div></div>)}</div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <Card className="rounded-3xl shadow-sm">
              <CardContent className="p-5">
                <h2 className="mb-4 text-xl font-bold">最適装備適用時の合算ステータス</h2>
                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
                  {STAT_KEYS.map((key) => <div key={key} className="rounded-2xl border bg-white p-4"><div className="text-sm text-slate-500">{statLabels[key]}</div><div className="mt-1 text-2xl font-black">{fmt(recommendedTotal[key])}</div></div>)}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-4">
            <div className="grid gap-4 lg:grid-cols-2">
              <Card className="rounded-3xl shadow-sm">
                <CardContent className="space-y-4 p-5">
                  <h2 className="text-xl font-bold">計算・装備制限</h2>
                  {[
                    ["includeSub1", "サブアビリティ1を反映"],
                    ["includeSub2", "サブアビリティ2を反映"],
                    ["includeSub3", "サブアビリティ3を反映"],
                    ["bodySub3Bonus", "身体装備のみサブ3解放加点を反映"],
                    ["restrictElement", "属性違いの装備を選択不可"],
                    ["restrictBootsByTroop", "脚部はメインアビリティ兵種に対応した装備のみ"],
                    ["excludeElementalArmorWhenNotThunder", "雷属性以外ではエレメンタルアーマー除外"],
                  ].map(([key, label]) => (
                    <label key={key} className="flex items-center gap-3 rounded-2xl border bg-white p-3 text-sm font-semibold"><Checkbox checked={options[key]} onCheckedChange={(checked) => setOptions((prev) => ({ ...prev, [key]: Boolean(checked) }))} /> {label}</label>
                  ))}
                  <div>
                    <label className="mb-1 block text-sm font-semibold">身体装備 サブ3解放加点 CS攻撃力%</label>
                    <Input type="number" value={options.bodySub3BonusValue} onChange={(e) => setOptions((prev) => ({ ...prev, bodySub3BonusValue: Number(e.target.value) }))} className="rounded-2xl" />
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-3xl shadow-sm">
                <CardContent className="space-y-4 p-5">
                  <h2 className="text-xl font-bold">ランキング重み</h2>
                  <p className="text-sm text-slate-600">各ステータスの重要度を数値で設定します。0にするとランキング評価から除外します。</p>
                  {STAT_KEYS.map((key) => (
                    <div key={key}>
                      <label className="mb-1 block text-sm font-semibold">{statLabels[key]}</label>
                      <Input type="number" step="0.1" value={weights[key]} onChange={(e) => setWeights((prev) => ({ ...prev, [key]: Number(e.target.value) }))} className="rounded-2xl" />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <Card className="rounded-3xl shadow-sm">
              <CardContent className="p-5 text-sm text-slate-600">
                <h2 className="mb-2 text-xl font-bold text-slate-900">CSV列名</h2>
                <p>英語列名と日本語列名の両方に対応しています。テンプレ出力ボタンから形式を確認できます。</p>
                <p className="mt-2">エンバース: id, name, troop, element, attack, troopAttack, csAttack, damageUp, damageReduction</p>
                <p className="mt-1">装備: id, name, slot, troop, element, mainAbilityTroop, sub3Unlocked, attack, troopAttack, csAttack, damageUp, damageReduction, sub1Attack〜sub3DamageReduction</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
