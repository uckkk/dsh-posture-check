import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "体态自评";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "posture_check",
    description: "体态自评：按参数返回瑜伽拉伸方案。",
    parameters: {"checks":{"type":"array","items":{"type":"string"},"description":"自检发现的体态问题数组（头前伸/圆肩/驼背/骨盆前倾/高低肩/膝超伸），默认头前伸+圆肩"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const checks = a.checks || ["头前伸", "圆肩"];
  const issues = {
    "头前伸": { fix: "收下巴（下巴后缩）练习，靠墙站后脑贴墙", cause: "长期低头看手机/电脑" },
    "圆肩": { fix: "门框胸肌拉伸+肩胛后缩夹背，每日 2 组", cause: "胸肌紧张、背肌无力" },
    "驼背": { fix: "靠墙站立 5 分钟/日，强化上背菱形肌", cause: "久坐+核心无力" },
    "骨盆前倾": { fix: "拉伸髋屈肌+强化臀肌（臀桥）", cause: "久坐导致髋屈肌短缩" },
    "高低肩": { fix: "双侧拉伸+平衡训练，背包换肩", cause: "单侧负重或习惯性姿势" },
    "膝超伸": { fix: "强化腘绳肌+股四头肌离心控制", cause: "站立习惯+韧带松弛" },
  };
  const found = [];
  for (const c of checks) { if (c in issues) found.push({ issue: c, fix: issues[c].fix, cause: issues[c].cause }); }
  return { output: { checked: checks, issues: found, score: Math.max(0, 10 - found.length * 2), note: "自评仅供参考；持续疼痛建议看康复科/物理治疗师，勿自行掰正。" } };
})(args),
  }));
}

export { apply, inject, name };
