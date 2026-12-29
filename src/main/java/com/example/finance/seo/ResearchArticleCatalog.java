package com.example.finance.seo;

import java.util.List;
import java.util.Map;

public final class ResearchArticleCatalog {
    private static final String DISCOVERY_LOOP = "jeff-dean-discovery-loop-ai-scientific-discovery";
    private static final Map<String, String> FILE_STEMS = Map.of(
            DISCOVERY_LOOP, "discovery-loop",
            "jeff-dean-tpu-inference-startup-school", "jeff-dean-tpu-inference-startup-school",
            "yc-agent-harness-context-engineering", "yc-agent-harness-context-engineering",
            "andrej-karpathy-build-gpt-from-scratch", "andrej-karpathy-build-gpt-from-scratch",
            "lilian-weng-recursive-self-improvement-ai-research", "lilian-weng-recursive-self-improvement-ai-research",
            "stanford-cs336-linear-attention-mamba-moe", "stanford-cs336-linear-attention-mamba-moe",
            "eve-bouffard-yc-ai-design-workflow", "eve-bouffard-yc-ai-design-workflow",
            "lauren-tan-pstack-ai-coding-agents", "lauren-tan-pstack-ai-coding-agents",
            "mit-sara-beery-introduction-to-deep-learning", "mit-sara-beery-introduction-to-deep-learning"
    );

    private ResearchArticleCatalog() {}

    public static List<String> slugs() {
        return FILE_STEMS.keySet().stream().sorted().toList();
    }

    public static String path(String slug, boolean chinese) {
        return (chinese ? "/zh/articles/" : "/articles/") + slug;
    }

    public static String file(String slug, boolean chinese) {
        String stem = FILE_STEMS.get(slug);
        return stem == null ? null : "article-" + stem + (chinese ? "-zh.html" : "-en.html");
    }
}
