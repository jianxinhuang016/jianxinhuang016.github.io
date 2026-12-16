export const email = "jianxinhuang@smail.nju.edu.cn";
export const advisorUrl = "https://fanq15.github.io/";

export const sections = {
	en: {
		about: "About",
		papers: "Papers",
		education: "Education",
		honors: "Honors",
	},
	zh: {
		about: "个人简介",
		papers: "研究论文",
		education: "教育经历",
		honors: "荣誉奖项",
	},
};

export const papers = [
	{
		title: "From Refined Skills to Better Agents: Rewarding Skill Adherence",
		authors: [
			"Jianxin Huang",
			"Fengyuan Lu",
			"Weinong Wang",
			"Haotian Xu",
			"Jingyi Peng",
			"Takashi Isobe",
			"Qi Fan",
		],
		source: "arXiv",
		href: "https://arxiv.org/abs/2612.08883",
		summary: {
			en: "Two agents can both fail a task, yet one may have followed the instructions much more closely. We score each trajectory against rules drawn from the skill document and use that score as an additional reward. On ALFWorld, Qwen2.5-7B-Instruct reached five target success rates in 44.3% fewer training steps on average than with outcome rewards alone.",
			zh: "两次尝试即使都失败了，智能体遵循技能文档的程度也可能很不同。我们从文档中提取评分规则，逐条评估行动轨迹，再把得分加入强化学习奖励。在 ALFWorld 上，与仅使用结果奖励相比，Qwen2.5-7B-Instruct 达到五个目标成功率所需的训练步数平均减少了 44.3%。",
		},
	},
];
