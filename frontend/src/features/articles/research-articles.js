function videoArticle(slug, video, english, chinese) {
  const sources = [
    [video.title, `https://www.youtube.com/watch?v=${video.id}`],
    ['xLearning · Transcript / 字幕', `/video/${video.id}`]
  ]
  return Object.fromEntries([
    ['en-US', 'en', 'en_US', '', 'en', english],
    ['zh-CN', 'zh-CN', 'zh_CN', '/zh', 'zh', chinese]
  ].map(([locale, lang, ogLocale, prefix, suffix, content]) => [locale, {
    path: `${prefix}/articles/${slug}`,
    file: `article-${slug}-${suffix}.html`,
    lang, ogLocale, sources, video, ...content
  }]))
}

export default [
  videoArticle('jeff-dean-tpu-inference-startup-school', {
    id: 'CxXgV54KzpQ', channel: 'Y Combinator',
    title: 'Jeff Dean: The 1% Rule for Building in AI',
    chapters: { memory: [160, '02:40'], tpu: [358, '05:58'], context: [971, '16:11'], agents: [1333, '22:13'] }
  }, {
    title: 'Why Google Built the TPU: Jeff Dean on AI Inference and the Cost of Scale',
    description: 'Jeff Dean explains the speech recognition estimate behind Google’s TPU, the role of inference latency, and why long-running agents need feedback.',
    intro: [
      'At Y Combinator Startup School, Jeff Dean recalled a simple estimate: if people used Google speech recognition for even a few minutes a day, running the improved model on the existing infrastructure could roughly double the server fleet. That estimate helped motivate the TPU.',
      'Across the conversation with Diana Hu, Dean returns to the same question: what would you build differently if the cost, speed, or capacity you have been assuming changed?'
    ],
    sections: [
      ['memory', 'When the Google Search index fit in RAM', [
        'The conversation starts with an earlier example. Once enough aggregate memory was available across Google’s machines, Dean and Sanjay Ghemawat could serve the search index from RAM. That changed the latency of looking up index data previously served from disk.',
        'The threshold mattered more than a small improvement in any one machine. An estimate of the total index size against aggregate RAM exposed the point where an alternative architecture became feasible.'
      ]],
      ['tpu', 'The speech recognition estimate that led to TPUs', [
        'Dean describes the improved speech model as both more accurate and more expensive to run. Three minutes per user per day sounds small. Applied across the user base, the same assumption pointed to a sharp increase in demand for inference, the work of running a trained model on new inputs.',
        'The TPU concentrated hardware on low-precision dense linear algebra, a workload common in machine learning. In the interview, Dean connects that decision to a broader opportunity for inference hardware. When a system calls models repeatedly, each call’s latency and energy cost contribute to the budget of the full task.'
      ]],
      ['context', 'What context engineering adds to the model', [
        'Dean describes a system that can retrieve information for a particular problem, reuse information from past work, and call tools. A retrieved document can become explicit input at the moment the model needs it. The system has to decide which information is relevant and which tools can turn that information into progress.',
        'For example, a support agent investigating an old ticket benefits from the version of the product documented at the time of the ticket. Giving it a larger context window leaves the retrieval decision open.'
      ]],
      ['agents', 'Why long-running agents lose their way', [
        'Dean identifies a familiar failure mode: the agent reaches a step unlike the tasks it has learned to handle, and performance degrades. He discusses giving the model skills and hints, and evaluating several attempted approaches so promising work can continue.',
        'This is where the conversation meets Discovery Loop. Running longer increases the opportunity to explore. Periodic feedback helps the system decide which experiments or branches are worth that time.'
      ]]
    ],
    faq: [
      ['Was the TPU originally motivated by training or inference?', 'The story Dean tells concerns the cost of serving a trained speech recognition model at scale.'],
      ['What does inference latency mean for an agent?', 'It is the time a model call takes during use. In a workflow with several dependent calls, those waits accumulate before the user gets a result.']
    ]
  }, {
    title: 'Google 为什么做 TPU？Jeff Dean 谈 AI 推理成本与规模化',
    description: '从 Jeff Dean 在 YC Startup School 的访谈出发，拆解语音识别、TPU 的由来、推理延迟和长任务智能体的反馈机制。',
    intro: [
      '在 Y Combinator 的 Startup School 对谈中，Jeff Dean 回忆了一次粗算：如果每个用户每天用几分钟语音识别，新一代模型就可能让 Google 需要大约两倍的服务器。这笔账推动了 TPU 的研发。',
      '从搜索索引到推理芯片，再到智能体，Dean 和 Diana Hu 反复讨论同一个问题：如果成本、速度或容量的假设变了，系统可以怎么重新设计？'
    ],
    sections: [
      ['memory', '搜索索引什么时候可以全部放进内存？', [
        '访谈先回顾了 Google 搜索早期的一个设计变化。机器的总内存足以容纳搜索索引后，Dean 和 Sanjay Ghemawat 可以让查询从内存读取索引，缩短此前访问磁盘的等待。',
        '这项变化依赖的是一个容量门槛。把索引大小和整个集群的内存放在一起估算，就能看到另一种架构何时可行。'
      ]],
      ['tpu', '语音识别怎么推动了第一代 TPU？', [
        'Dean 提到，当时深度学习让语音识别更准确，同时也让每次请求更贵。单看每位用户每天三分钟，用量很小。乘以用户总数后，推理规模就变成了基础设施问题。这里的推理是指用训练好的模型处理新输入。',
        'TPU 将芯片资源集中在机器学习中常见的低精度稠密线性代数运算上。Dean 也把这件事联系到今天的推理系统。智能体会反复调用模型，每次的等待和能耗都会计入整个任务的开销。'
      ]],
      ['context', '上下文工程给模型提供了什么？', [
        'Dean 描述的系统可以检索当前问题需要的信息，复用以前获取的资料，并调用工具。相关文档可以在处理具体问题时直接进入模型上下文。系统还要判断哪些资料值得检索、哪些工具有助于推进工作。',
        '例如，处理一条历史客服工单时，需要检索工单发出时对应的产品版本。即便模型能读更多文字，系统仍需选对文档。'
      ]],
      ['agents', '长任务智能体为什么会中途失去方向？', [
        'Dean 提到，智能体可能在任务中走到训练时较少见的步骤，表现随之下降。他谈到两种应对思路：用技能和提示缩小探索方向，或者由多个尝试并行探索，再评估哪些路线值得继续。',
        '这也和 Discovery Loop 的实验反馈相连。运行时间变长，就能探索更多可能性；阶段性反馈帮助系统决定把时间花在哪些尝试上。'
      ]]
    ],
    faq: [
      ['这段访谈里的 TPU 起因是训练还是推理？', 'Dean 回顾的是如何大规模服务已经训练好的语音识别模型，也就是推理成本。'],
      ['推理延迟为什么会影响智能体？', '如果后一步要等待前一步的模型输出，多次调用的等待时间就会累积到整个任务里。']
    ]
  }),
  videoArticle('yc-agent-harness-context-engineering', {
    id: 'n9xKblqyQ28', channel: 'Y Combinator',
    title: 'Why The Harness Matters More Than The Model | YC Paper Club',
    chapters: { harness: [1115, '18:35'], memory: [1310, '21:50'], budget: [3436, '57:16'] }
  }, {
    title: 'What Is an AI Agent Harness? Context, Memory, and Tools from YC Paper Club',
    description: 'A transcript-based explainer of agent harnesses, Prime Agent’s layered context, and how YC’s internal agent uses goal budgets.',
    intro: [
      'An agent harness is the software around a language model that gives it access to tools, an execution environment, and state that can persist between calls. YC Paper Club illustrates how those pieces change what an agent can accomplish with a fixed set of model weights.',
      'The talks cover both a research-oriented harness and YC’s internal agent for office work. The useful comparison is what each system lets the model read, change, and keep while it works.'
    ],
    sections: [
      ['harness', 'What does the harness actually provide?', [
        'In the Prime Agent segment, Seth Karten starts with a model that receives tokens and proposes a next step. The harness connects that step to actions such as reading a file or delegating a piece of work. It can then return the result to the model so the next decision uses evidence from the environment.',
        'The session structure separates a root agent coordinating the project from subagents handling narrower tasks. For example, one subagent can gather examples while another checks a constraint. The root still needs a clear record of what each branch found.'
      ]],
      ['memory', 'Why compare agent context to a cache?', [
        'Karten compares different places to retain information. The active context holds information the model can see now. A live program can hold intermediate data in variables. The file system can persist artifacts beyond the active interaction.',
        'Compaction summarizes earlier context to reclaim space. It can drop an exact value or the reason a decision was made. On a report-writing task, it helps to keep the raw evidence in a file and pass the model a short summary with a reference back to it.'
      ]],
      ['budget', 'Why did YC experiment with a minimum effort budget?', [
        'In the segment on YC’s internal agent, the speakers describe a system that sometimes gave up early despite having access to capable tools. They experimented with allocating a minimum amount of elapsed time or token spend to selected goals.',
        'That experiment answers a different question from a spending cap. A minimum encourages further checking when the first attempt is incomplete. An upper limit and a clear completion condition still matter if the agent is going to run unattended.'
      ]]
    ],
    faq: [
      ['How is an agent harness related to context engineering?', 'Context engineering organizes what the model sees at each step. The harness also manages actions, tools, execution, and persistent state.'],
      ['How should I compare two harnesses?', 'Keep the model and tasks fixed, document tools and compute budgets, and compare completion quality, elapsed time, and cost together.']
    ]
  }, {
    title: 'AI Agent Harness 是什么？YC Paper Club 讲透上下文、记忆和工具',
    description: '从 YC Paper Club 原视频解读 Agent Harness 的职责、Prime Agent 的分层上下文，以及 YC 内部智能体如何为目标分配预算。',
    intro: [
      'AI Agent Harness 是语言模型周围的运行层。它让模型可以调用工具、在执行环境里完成操作，并保留跨调用的工作状态。YC Paper Club 用几个系统说明，模型权重固定时，运行层依然会影响智能体能完成哪些任务。',
      '演讲既介绍了研究项目 Prime Agent，也介绍了 YC 内部办公智能体。可以沿着三个问题来听：模型能读什么、能改什么、做完一轮之后能留下什么？'
    ],
    sections: [
      ['harness', 'Harness 具体给智能体提供什么？', [
        'Seth Karten 在 Prime Agent 的环节从模型的输入输出说起。模型收到 token 后提出下一步，运行层把这一步连接到读取文件、委派任务等操作，再把操作结果交回模型，让下一步可以利用外部反馈。',
        'Prime Agent 的主会话协调项目，子智能体负责更小的任务。比如一个分支收集例子，另一个检查约束，主会话需要拿到各自的发现，才能决定下一步。'
      ]],
      ['memory', '为什么把上下文比作多层缓存？', [
        'Karten 区分了几种保存信息的位置。活跃上下文是模型当下能看到的内容，运行中的程序可以用变量保存中间数据，文件系统可以在当前交互结束后继续保留产物。',
        '上下文压缩会摘要早期对话来腾出空间，也可能丢掉精确数值或某个决策的理由。以写报告为例，可以让模型读取简短的工作摘要，同时把原始证据保存在文件里供回查。'
      ]],
      ['budget', 'YC 为什么给部分任务设置最低投入？', [
        'YC 内部团队发现，工具已经给到位，智能体仍可能过早结束。为此，他们试着给部分任务设定最低运行时间或 token 投入，避免第一种办法效果不佳时就停止。',
        '最低投入鼓励系统再核查几次，预算上限则控制成本。要让任务在无人值守时运行，还需要给出明确的完成条件，才能知道什么时候该停。'
      ]]
    ],
    faq: [
      ['Agent Harness 和上下文工程是什么关系？', '上下文工程安排模型在每一步看到什么。Harness 还负责工具、操作执行和持久状态。'],
      ['怎样比较两个 Harness？', '固定模型与任务，记录工具和计算预算，再一起比较完成质量、耗时和成本。']
    ]
  }),
  videoArticle('mit-sara-beery-introduction-to-deep-learning', {
    id: '6FkRvTtUc-o', channel: 'MIT OpenCourseWare',
    title: 'Lec 01. Introduction to Deep Learning',
    chapters: { definition: [74, '01:14'], activation: [1945, '32:25'], capacity: [2754, '45:54'], loss: [3097, '51:37'] }
  }, {
    title: 'MIT Deep Learning Lecture 1 Explained: Neural Networks, ReLU, and Cross-Entropy',
    description: 'Follow Sara Beery’s MIT 6.7960 introduction to neural networks, activation functions, overfitting, and the loss used to train an image classifier.',
    intro: [
      'In the first MIT 6.7960 lecture, Sara Beery introduces deep learning through two ideas: build a function from layers and learn its parameters with gradients. The lecture connects those ideas to the practical choices behind a classifier.',
      'Use the timestamps to move from what a network represents to how a training example changes its weights.'
    ],
    sections: [
      ['definition', 'What makes a network deep?', [
        'A neural network composes transformations that act on the representation produced by the previous layer. Each layer has parameters, such as weights and biases. Training adjusts those parameters after evaluating the network’s outputs.',
        'The activation between layers matters. With only affine layers, composing several of them still produces an affine function. A nonlinear activation allows the composition to represent relationships that a single affine map cannot express.'
      ]],
      ['activation', 'Why do activation functions affect learning?', [
        'Beery discusses the way tanh and sigmoid flatten at large input magnitudes. In these regions, small changes to the input produce very small changes in the output, so gradients can carry little training signal through the activation.',
        'ReLU sets negative inputs to zero and passes positive inputs through. On the positive side its slope is one. Its flat negative side still matters: a unit whose inputs stay negative can receive zero gradient through that activation.'
      ]],
      ['capacity', 'What is the difference between overparameterization and overfitting?', [
        'Overparameterization describes model capacity relative to a task or its data. Overfitting describes a pattern of results: a model fits the training examples well and performs poorly on examples it has not seen.',
        'Beery connects this distinction to data coverage and compute. A larger network can fit more relationships, while learning a useful one depends on what the training set represents. To evaluate the difference in practice, compare training performance with performance on data set aside from the start.'
      ]],
      ['loss', 'What does cross-entropy teach a classifier?', [
        'For an image labeled clownfish, the lecture uses a one-hot target vector with the clownfish entry set to one. In the usual softmax classification setting, cross-entropy for that example is the negative log of the score assigned to the correct class after normalization.',
        'Predicting the right class barely ahead of its neighbors can still incur substantial loss. Gradients from the loss tell the optimizer how to change the weights. Separate evaluation is needed to see whether scores of similar confidence correspond to similar real-world accuracy.'
      ]]
    ],
    faq: [
      ['What should I learn before watching MIT 6.7960 Lecture 1?', 'Matrix multiplication, the derivative of a scalar function, and basic probability notation will make the examples easier to follow.'],
      ['When is cross-entropy discussed?', 'The lecture introduces cross-entropy around 51:37 in the image classification example.']
    ]
  }, {
    title: 'MIT 深度学习第一课解读：神经网络、ReLU 与交叉熵',
    description: '结合 Sara Beery 的 MIT 6.7960 第一讲与视频时间点，理解非线性激活、过拟合和图像分类中的交叉熵损失。',
    intro: [
      'Sara Beery 在 MIT 6.7960 第一讲里用两条线索介绍深度学习：由多层变换构造函数，再用梯度学习其中的参数。课程用分类器把抽象定义和训练时的实际选择连起来。',
      '可以按时间点回看，从网络能够表达什么，一步步看到一条训练样本怎样影响权重。'
    ],
    sections: [
      ['definition', '神经网络的“深”指什么？', [
        '神经网络将多层变换组合起来，后一层使用前一层提供的表示。每层可以包含权重和偏置等参数，训练根据网络的输出调整这些参数。',
        '关键在于层与层之间的激活函数。如果只叠加带偏置的线性层，整体依旧是仿射变换。加入非线性后，网络才能表示单次仿射变换无法表达的关系。'
      ]],
      ['activation', '激活函数为什么会影响训练？', [
        '课上用 tanh 和 sigmoid 说明饱和现象。当输入的绝对值很大时，曲线逐渐变平，输入的微小变化几乎不影响输出，传回去的梯度也可能很小。',
        'ReLU 把负输入置零，并保留正输入。它在正区间的斜率为一，负区间仍然是平的。如果某个单元的输入持续落在负区间，通过这个激活函数的梯度就可能一直为零。'
      ]],
      ['capacity', '过参数化和过拟合有什么区别？', [
        '过参数化描述的是模型相对于任务或数据的容量。过拟合描述的是实际表现：训练样本拟合得很好，换成没有见过的样本，效果却变差。',
        'Beery 还把这个问题联系到数据覆盖范围与计算资源。更大的网络能拟合更多关系，是否能学到可泛化的关系，也取决于训练数据有没有覆盖目标场景。可以用事先留出的数据对照训练表现。'
      ]],
      ['loss', '交叉熵怎样教分类器认出小丑鱼？', [
        '课堂用小丑鱼图像举例。正确类别用 one-hot 向量表示，小丑鱼的位置是 1，其他位置是 0。在常见的 softmax 分类场景里，这条样本的交叉熵等于归一化后分给正确类别的分数取负对数。',
        '正确类别即使排名第一，只要分数仍然偏低，损失就可能较大。优化器利用损失的梯度调整权重。分数能否解释成可靠的置信度，还要用另外的数据检验。'
      ]]
    ],
    faq: [
      ['看 MIT 6.7960 第一讲需要哪些基础？', '熟悉矩阵乘法、一元函数求导和基本概率记号，会更容易跟上例子。'],
      ['交叉熵在视频哪一段？', '约 51:37 开始讲图像分类中的交叉熵，随后用小丑鱼等类别举例。']
    ]
  }),
  videoArticle('lauren-tan-pstack-ai-coding-agents', {
    id: '6hxp0SpGxz8', channel: 'AI Insider', speaker: 'Lauren Tan', duration: 65,
    title: 'Lauren Tan Reveals How 30+ AI Agents Ship PRs While You Sleep',
    chapters: { trust: [58, '00:58'], verify: [947, '15:47'], loops: [2154, '35:54'], merge: [3131, '52:11'], skills: [3600, '1:00:00'] }
  }, {
    title: 'Lauren Tan’s pstack Workflow for AI Coding Agents and Overnight PRs',
    note: 'This article is based on the video transcript. The workflow and pull request figures reflect Lauren Tan’s account in the interview.',
    description: 'How Lauren Tan uses pstack skills, verification loops, and cloud agents to handle pull requests in parallel, and where she draws the line on automatic merging.',
    intro: [
      'In an AI Insider interview, Lauren Tan describes waking up to pull requests that her coding agents had already merged. The agents could run the application, test changes, and iterate on failures while she was away. That workflow came after she invested in ways for an agent to check its own work.',
      'Her examples explain how pstack skills, background sessions, and review fit together. The reported PR totals describe her own workflow. To assess the approach in another repository, start by looking at what its checks actually establish.'
    ],
    sections: [
      ['trust', 'What is the trust ladder for coding agents?', [
        'Tan recalls spending hours supervising a single coding agent on a side project. Each time she had to inspect the result and tell the agent what happened, she became part of its feedback loop.',
        'She describes increasing an agent’s scope as its work becomes easier to verify. A team can apply that idea by starting with one repeatable task and requiring the agent to produce evidence that a reviewer can check. The evidence might be a test result and a short explanation of what the test covers.'
      ]],
      ['verify', 'What does a pstack verification skill do?', [
        'Tan describes giving the agent a way to run the app and interact with it like a user. It can collect traces or snapshots while checking the result, then use what it observes to decide whether another change is needed.',
        'For example, imagine fixing a filter that resets when a user changes pages. A check could reproduce the reset before the patch, repeat the same interaction afterward, and test that changing the filter still returns the correct results. A passing build covers a different part of that change.'
      ]],
      ['loops', 'How do the inner and outer loops work together?', [
        'The inner loop lives inside a single task: make a change, observe the result, and revise. The outer loop finds and triages work. Tan describes a routine that notices a bug report and has an agent check whether the behavior still occurs on the main branch.',
        'Once distinct tasks are ready, background agents can work on different areas. Tan mentions separate efforts for desktop performance, reported bugs, and an exploratory rewrite. Parallel sessions are easiest to review when each has a defined scope and a visible result.'
      ]],
      ['merge', 'When does Tan let agents merge their own PRs?', [
        'Tan says she sometimes reviews a PR after it lands. In that setup, verifier agents run the application, exercise workflows, and look for regressions. A failed check can send the implementation through another round of changes. Running several verifiers also increases token use.',
        'Later in the interview, the speakers discuss how easy it is to recover from a change. A reversible interface fix and a migration that can destroy data call for different evidence and review. For a data migration, a dry run, recovery plan, and human approval may be appropriate before merge.'
      ]],
      ['skills', 'How do repeated corrections become reusable skills?', [
        'Near the end, the speakers suggest looking back through agent sessions for corrections you keep repeating. Write the underlying process as a reusable skill, including the point where the agent should check its work.',
        'A concrete rule such as “test both the first and second page after changing pagination” is easier to apply and assess than a general request to be thorough. If the same failure still recurs, inspect whether the skill was loaded and whether the available tools let the agent run the check.'
      ]]
    ],
    faq: [
      ['What is pstack in Lauren Tan’s workflow?', 'It is the skill collection and workflow she discusses for guiding agents through repeatable engineering work, including verification.'],
      ['How should a team measure an overnight agent workflow?', 'Track which tasks pass their acceptance checks, how often changes need follow-up fixes or reverts, and what they cost in reviewer time and model usage.']
    ]
  }, {
    title: 'Lauren Tan 的 pstack 工作流：AI 编程智能体如何并行提交 PR',
    note: '本文根据视频字幕整理。文中的工作流程和 PR 数量来自 Lauren Tan 在访谈中的描述。',
    description: '结合 Lauren Tan 的访谈字幕，拆解 pstack 技能、验证循环、云端并行任务和自动合并 PR 的适用边界。',
    intro: [
      'Lauren Tan 在 AI Insider 的访谈中说，自己有时早上醒来，编程智能体已经合并了部分 PR。实际让她能离开电脑的，是智能体可以运行应用、验证修改，并根据失败结果继续迭代。',
      '这篇文章沿着访谈拆解 pstack 技能、后台任务和代码审查怎样配合。视频提到的 PR 数量是 Tan 对个人工作流的描述。换到自己的项目，可以先看当前验证能证明什么。'
    ],
    sections: [
      ['trust', '编程智能体的“信任阶梯”是什么？', [
        'Tan 回忆，做个人项目时，她曾花好几个小时盯着同一个智能体。只要智能体还需要她手动查看结果、再把发生了什么告诉它，她就是反馈循环的一环。',
        '她描述的做法是随着验证能力的提升逐步扩大任务范围。可以先拿一项规则明确、能反复复查的任务，要求智能体附上证据，例如具体的测试结果和测试覆盖的场景。'
      ]],
      ['verify', 'pstack 的验证技能具体做什么？', [
        'Tan 描述的验证方式会运行应用，像真实用户一样操作，必要时收集运行轨迹或界面快照。智能体根据观察结果判断修改是否奏效，以及还需不需要再改一轮。',
        '例如，修复翻页后筛选条件被重置的问题，可以先复现故障，修改后重复同一套操作，再检查切换筛选条件是否仍能返回正确结果。编译通过只覆盖这项修改的一部分。'
      ]],
      ['loops', '内外两层循环怎样串起来？', [
        '内循环围绕一项任务：改动、观察结果、再调整。外循环负责发现和分流工作。Tan 举例，一条缺陷反馈可以触发排查，先确认主分支上是否还能复现，再决定如何处理。',
        '任务边界清楚后，后台智能体可以各自推进。访谈中，她提到桌面应用性能、用户反馈的缺陷，以及探索性重写等并行方向。为每项任务明确范围和交付结果，也便于事后审查。'
      ]],
      ['merge', '哪些 PR 会让智能体自己合并？', [
        'Tan 说，在她的一些工作流里，PR 会先经过验证智能体检查，她之后再回看。验证智能体会运行应用、试用相关流程并寻找回归。发现问题可以触发新一轮修改，但增加验证智能体的数量也会增加 token 开销。',
        '访谈后段还讨论了回退成本。易撤回的界面修复与可能导致数据丢失的迁移，需要不同的验证强度。数据迁移可能需要预演、恢复方案和合并前人工审批。'
      ]],
      ['skills', '怎样把反复纠正的问题变成技能？', [
        '访谈末尾建议回看历史会话，找出你反复纠正的地方，再把背后的流程写成可复用技能，并写清楚在哪一步验证结果。',
        '例如，“改分页逻辑后检查第一页和第二页的结果”比“检查仔细一点”更容易执行和核验。如果同样的问题反复出现，可以检查技能是否被加载，以及智能体是否具备执行检查所需的工具。'
      ]]
    ],
    faq: [
      ['Lauren Tan 所说的 pstack 是什么？', '它是她在访谈中介绍的一组技能与工作流，用来指导智能体完成可重复的工程任务，包括验证修改。'],
      ['怎么判断夜间并行跑智能体是否有效？', '可以记录任务通过验收的比例、需要补修或回滚的次数，以及审核时间和模型开销。']
    ]
  }),
  videoArticle('eve-bouffard-yc-ai-design-workflow', {
    id: 'VbqaL_eHhKY', channel: 'Y Combinator', speaker: 'Eve Bouffard', duration: 31, topic: 'AI DESIGN',
    title: 'YC’s Head of Design Shows You How To Design With AI',
    chapters: { toolkit: [0, '00:00'], paxel: [253, '04:13'], audience: [433, '07:13'], brief: [874, '14:34'], variants: [1017, '16:57'], branding: [1592, '26:32'] }
  }, {
    title: 'How YC’s Eve Bouffard Designs with AI: Paxel, Soul.md, and Rapid Prototyping',
    description: 'Explore Eve Bouffard’s AI design workflow at Y Combinator, from Paxel’s shader controls to SOTA Zine’s Soul.md and Startup School’s speaker cards.',
    intro: [
      'In YC’s Design Review, design lead Eve Bouffard walks Aaron Epstein through three projects built with coding agents: Paxel, SOTA Zine, and Startup School. Her examples show how design decisions become easier to explore when prototypes and the tools for comparing them are both quick to build.',
      'Across the demos, Bouffard gives the agent project context, experiments with several outputs, and keeps the design choices that serve the project. The examples below follow the video and show where each step comes into play.'
    ],
    sections: [
      ['toolkit', 'What tools does Eve Bouffard use to design with AI?', [
        'Bouffard mentions Conductor and Paper Design as the tools she uses most in her workflow. The projects also rely on human references: for SOTA Zine, the team began with the physical publication and its illustrations, then used that work to inform the website.',
        'Before asking for a prototype, write down what the experience should feel like and point to a reference that illustrates the intent. It can be a printed object, a motion study, or a sequence of interactions.'
      ]],
      ['paxel', 'Paxel: Build a control panel to fine-tune the design', [
        'Paxel presents insights from coding sessions in the style of a personal year-in-review. Bouffard wanted the landing page to feel playful and consistent, so she built a small panel to adjust the parameters of its dithering effect while looking at the page.',
        'A live adjustment panel makes it easier to compare subtle settings in context. For a background shader, that means testing grain and movement alongside the actual heading and controls, where legibility matters.'
      ]],
      ['audience', 'Why does Paxel have a human view and a machine view?', [
        'Paxel also demonstrates a compact Markdown view of its landing-page content. A visitor can copy that text into an AI assistant and ask questions about the project. The page labels its command examples so readers understand they are examples.',
        'The visual view communicates through motion, typography, and layout. The Markdown view needs the information in a readable order, with the setup and examples clearly identified.'
      ]],
      ['brief', 'What goes into the Soul.md file?', [
        'For SOTA Zine, Bouffard describes keeping project context and the team’s manifesto in a Markdown file called Soul.md. She also discusses splitting the material across files when design direction and editorial content benefit from separate references.',
        'A brief like this can record the project’s audience, visual references, and the reasons behind important choices. For example, if a website should feel like browsing a local print zine, document which qualities of the printed object matter so each prototype can be judged against them.'
      ]],
      ['variants', 'How did Bouffard compare 16 website concepts?', [
        'Bouffard asked for 16 separate iterations and built a private gallery to browse them. A pinning feature kept favorites easy to find. That made it possible to look across the set and carry individual ideas forward, including the interactive map direction.',
        'Use the same brief and review criteria across the set. For a publication site, you might compare how quickly someone finds a story, how well the layout works on a phone, and whether the visual treatment fits the publication. A prototype can contribute one strong interaction even if its overall layout falls short.'
      ]],
      ['branding', 'Startup School: Turn a recurring design into a template', [
        'When the speaker lineup kept growing, Bouffard built a tool to generate speaker cards from a shared layout. She could experiment with where the text sat and fine-tune the animated shader used in the design.',
        'A template moves repeated positioning and layout work into a reusable tool. A designer can then spend the review on variations that matter, such as a long speaker name, the crop of a portrait, or whether animation distracts from event details.'
      ]]
    ],
    faq: [
      ['Is Soul.md a required format for coding agents?', 'In the interview, Soul.md is the team’s name for a plain Markdown project brief. The useful part is capturing and sharing the project context before generating variants.'],
      ['Where should I start with this AI design workflow?', 'Choose a small surface, such as a landing-page hero or event card. Give the agent references and review criteria, compare a few working versions, then build an adjustment tool if the same parameter needs repeated tuning.']
    ]
  }, {
    title: 'YC 设计负责人 Eve Bouffard 如何用 AI 做设计？从 Soul.md 到快速原型',
    description: '结合 YC Design Review 视频字幕，拆解 Eve Bouffard 的 AI 设计工作流，包括 Paxel 的着色器调参、SOTA Zine 的 Soul.md 和 Startup School 嘉宾卡片。',
    intro: [
      '在 YC 的 Design Review 中，设计负责人 Eve Bouffard 和 Aaron Epstein 拆解了三个用编程智能体参与制作的项目：Paxel、SOTA Zine 和 Startup School。她既用智能体快速做原型，也为自己做了比较方案和微调效果的小工具。',
      '三个案例都围绕同一件事：把设计意图交代清楚，用可操作的版本探索不同方向，再由设计师判断哪些细节值得保留。'
    ],
    sections: [
      ['toolkit', 'Eve Bouffard 用哪些工具做 AI 设计？', [
        'Bouffard 在开场提到，她常用 Conductor 和 Paper Design。具体项目也从人工挑选的素材出发：SOTA Zine 先有实体刊物和插画，团队再用这些作品为网站确定视觉方向。',
        '开始生成原型前，可以先写下希望用户获得什么感受，再给一个能体现它的参考。参考可以是印刷品、动态画面，或另一种产品里的交互过程。'
      ]],
      ['paxel', 'Paxel：做一个能实时微调设计的面板', [
        'Paxel 把编程会话里的使用习惯做成类似年度回顾的体验。为了让落地页有趣又保持统一，Bouffard 给自己做了个小面板，可以一边预览页面，一边调节抖动纹理效果的参数。',
        '这种面板适合比较细微差异。调背景着色器时，可以同时观察颗粒感、运动幅度和标题的可读性，看到每次调整放进真实页面后的效果。'
      ]],
      ['audience', 'Paxel 为什么要做面向人和机器的两个视图？', [
        '除了视觉页面，Paxel 还展示了一个精简的 Markdown 版本。访问者可以把内容复制给 AI 助手，再询问项目相关问题。页面也标注了命令示例的用途，说明它们是供阅读的示例。',
        '视觉页面可以用动效、字体和布局传达信息。面向智能体的文本视图更依赖清楚的内容顺序，并让读者能分清安装说明和代码示例。'
      ]],
      ['brief', 'Soul.md 里应该写什么？', [
        '在 SOTA Zine 案例中，Bouffard 把项目背景和团队写的宣言放进一个叫 Soul.md 的 Markdown 文件。她也提到，如果设计规范和编辑内容各自需要维护，可以分成不同的文件。',
        '这样的简报可以记录受众、视觉参考，以及关键决定的理由。例如，网站如果想保留翻阅本地纸质杂志的感觉，就可以写下具体要保留的特征，让后续原型有可对照的标准。'
      ]],
      ['variants', '16 个网站原型是怎么筛出来的？', [
        'Bouffard 分别生成了 16 个版本，还做了一个私用的预览页，用置顶功能保留自己喜欢的方案。这样可以横向浏览，从不同版本里提取想继续做的点子，包括后来推进的互动地图方向。',
        '比较多个原型时，可以沿用同一份简报和评审标准。以刊物网站为例，可以看读者能否快速找到故事、手机上是否好用，以及视觉效果是否符合刊物本身。某个版本即使整体布局不合适，也可能有值得留下的交互。'
      ]],
      ['branding', 'Startup School：如何把重复设计做成模板？', [
        '随着嘉宾陆续确定，Bouffard 做了一个基于统一布局生成嘉宾卡片的工具。她仍可以调整文字位置，并继续微调卡片上的动态着色器。',
        '模板承担了反复摆放和对齐的工作，设计师可以把时间留给需要判断的差异，例如姓名太长怎么排、头像如何裁切，以及动效会不会让人错过活动信息。'
      ]]
    ],
    faq: [
      ['Soul.md 是编程智能体要求的固定格式吗？', '在访谈里，Soul.md 是团队给普通 Markdown 项目简报取的名字。关键是生成方案之前，先把必要背景集中记录并提供给智能体。'],
      ['想试这种 AI 设计流程，可以从哪里开始？', '先选一个小范围，例如首页首屏或活动卡片。给出参考和评审标准，比较几个可操作的版本；如果同一参数反复调整，再把它做成控件。']
    ]
  }),
  videoArticle('stanford-cs336-linear-attention-mamba-moe', {
    id: 'cKSwj_qZ8Jg', channel: 'Stanford Online', topic: 'LANGUAGE MODEL ARCHITECTURE',
    title: 'Stanford CS336 Language Modeling from Scratch | Spring 2026 | Lecture 4: Attention Alternatives',
    chapters: { cost: [140, '02:20'], linear: [350, '05:50'], state: [698, '11:38'], hybrid: [1190, '19:50'], routing: [2851, '47:31'], balance: [4095, '1:08:15'] }
  }, {
    title: 'Stanford CS336 Lecture 4 Explained: Linear Attention, Mamba, and Mixture of Experts',
    description: 'A guide to Stanford CS336’s attention alternatives lecture, covering quadratic attention, recurrent state, hybrid models, and how MoE routes tokens.',
    intro: [
      'Stanford CS336 Lecture 4 tackles two different costs in a Transformer. Attention alternatives change how tokens interact across a long sequence. Mixture of experts changes which feed-forward parameters are used for each token.',
      'The lecture moves from a matrix multiplication example to recurrent models and then to expert routing. Use the timestamps to connect each architectural change to the cost it addresses and the trade-off it introduces.'
    ],
    sections: [
      ['cost', 'Why does full attention get expensive at long context lengths?', [
        'With dense self-attention, every query can score many keys. For a sequence of length N, the full score matrix has N × N entries. A causal mask removes future positions from consideration, but the number of allowed pairs still grows quadratically. Doubling the sequence length roughly quadruples that part of the work.',
        'FlashAttention reduces memory traffic by computing exact attention in tiles without storing the complete score matrix in high-bandwidth memory. This can make a large practical difference while leaving the quadratic arithmetic of dense attention in place.'
      ]],
      ['linear', 'How does linear attention use matrix associativity?', [
        'The lecture temporarily removes softmax to isolate the algebra. By associativity, (QKᵀ)V equals Q(KᵀV). Computing KᵀV first creates an intermediate whose dimensions depend on the key and value widths rather than the sequence length. With widths fixed, the work grows linearly in N.',
        'Softmax over each row of QKᵀ prevents this simple reassociation in standard attention. In the causal linear example, a model can maintain a running sum of key–value outer products and apply the current query to that state. Decoding carries forward a fixed-size state while training can exploit parallel computation.'
      ]],
      ['state', 'What do Mamba 2 and Gated DeltaNet change?', [
        'Mamba 2 adds input-dependent control over how much of the previous state to retain. This gives the model a way to let earlier information fade instead of adding each new contribution to an unchanged running sum.',
        'Gated DeltaNet also controls how much to write and can update information associated with the current key. If a token revises a fact, modifying the relevant association can be more useful than treating the old and new facts as two independent additions.'
      ]],
      ['hybrid', 'Why do hybrid models keep some full attention?', [
        'A recurrent state saves memory by compressing history. Full attention keeps a more direct way to reference individual past tokens. Combining the two lets many layers use the cheaper update while selected layers retain dense token interactions.',
        'The lecture highlights retrieval as a practical test. A model may retrieve one distinctive key and still struggle when it must recover several facts or distinguish similar entries. A useful comparison measures quality on the relevant retrieval tasks alongside decoding memory and latency.'
      ]],
      ['routing', 'How does a mixture of experts route tokens?', [
        'A mixture-of-experts layer gives the model several feed-forward networks. A router scores experts for each token and typically selects a small top-k set. The layer combines those experts’ outputs, so each token activates only part of the available feed-forward capacity.',
        'Total parameters and active parameters answer different questions. The former helps describe how much model state must be stored or placed across devices. The latter helps estimate work per token, although dispatch and communication can affect measured speed.'
      ]],
      ['balance', 'Why does MoE need load balancing?', [
        'If many tokens select the same expert, that expert can become a bottleneck while others receive little work and training signal. The lecture compares training with and without an auxiliary load-balancing objective to show how routing can concentrate.',
        'To diagnose the issue, count how many tokens reach each expert across representative batches and check whether hot experts slow a device. A good average can hide a few repeatedly overloaded experts.'
      ]]
    ],
    faq: [
      ['Does FlashAttention make standard attention linear?', 'It makes exact dense attention more efficient in memory traffic and storage. The number of query–key interactions still grows quadratically with sequence length.'],
      ['Does MoE solve the same problem as linear attention?', 'Linear attention changes how the model mixes information across tokens. MoE changes which feed-forward parameters are used for each token. A model can use both.']
    ]
  }, {
    title: '斯坦福 CS336 第 4 讲解读：线性注意力、Mamba 与混合专家 MoE',
    description: '结合 Stanford CS336 视频字幕，理解注意力的平方开销、Mamba 2 的递推状态、混合架构，以及 MoE 的专家路由和负载均衡。',
    intro: [
      '斯坦福 CS336 第 4 讲围绕 Transformer 的两类开销展开。注意力替代方案改变长序列中 token 之间的信息交换方式，混合专家（MoE）改变每个 token 会用到哪些前馈网络参数。',
      '课程从矩阵乘法的结合律讲到固定大小的递推状态，随后进入专家路由。下面的时间点对应课堂片段，方便回看每种设计节省了什么，又带来了怎样的取舍。'
    ],
    sections: [
      ['cost', '全量注意力为什么会随上下文长度迅速变贵？', [
        '对长度为 N 的序列，稠密自注意力的完整打分矩阵有 N × N 个元素。因果掩码会排除未来位置，但允许交互的 token 对数仍随 N 的平方增长。序列长度翻倍，这部分计算量大约变为四倍。',
        'FlashAttention 采用分块计算，避免把完整打分矩阵写入显存，从而减少内存读写，同时保留精确注意力结果。稠密注意力的算术复杂度仍是平方级。'
      ]],
      ['linear', '线性注意力怎样利用矩阵乘法的结合律？', [
        '课堂先暂时去掉 softmax。此时 (QKᵀ)V 等于 Q(KᵀV)。先算 KᵀV，中间结果的形状由 key 和 value 的维度决定。当这些维度固定时，计算量随序列长度线性增长。',
        '标准注意力会对 QKᵀ 按行做 softmax，因此无法直接按上述方式换括号。在课堂的因果线性示例里，可以逐步累加 key 和 value 的外积，再用当前 query 读取状态。解码时传递固定大小的状态，训练时则可利用并行计算。'
      ]],
      ['state', 'Mamba 2 和 Gated DeltaNet 如何更新状态？', [
        'Mamba 2 用取决于当前输入的门控，决定上一时刻的状态保留多少。这样早期信息可以逐渐衰减，模型也可以在不同输入上选择不同的保留程度。',
        'Gated DeltaNet 还控制写入幅度，并能更新与当前 key 相关的信息。可以把它理解为：当输入修订了某条事实，状态可以调整该 key 对应的旧关联，再纳入新值。'
      ]],
      ['hybrid', '混合模型为什么保留一些全量注意力层？', [
        '递推层通过压缩历史来节省内存。全量注意力可以更直接地访问过去的各个 token。将两者组合后，大部分层可以用开销较低的更新方式，部分层仍保留稠密交互。',
        '课程提到，能从长上下文找回一个显眼的键值，并不代表能同时找回多条信息或区分内容相近的记录。评估混合架构时，可以把实际检索任务的准确率与解码内存、延迟一起比较。'
      ]],
      ['routing', 'MoE 如何为每个 token 选择专家？', [
        'MoE 层中有多个前馈网络。路由器给专家打分，通常为每个 token 选出少量得分最高的专家，再组合它们的输出。因此，单个 token 只激活部分前馈参数。',
        '总参数量关系到模型需要存放多少权重，激活参数量可以帮助估计每个 token 的计算量。跨设备传送 token 和结果也会消耗时间，真实吞吐量还需要实测。'
      ]],
      ['balance', 'MoE 为什么需要负载均衡？', [
        '如果大量 token 挤向同几个专家，这些专家可能成为瓶颈，其他专家得到的训练信号却很少。课堂通过对比有无辅助负载均衡目标的训练，说明了路由可能过度集中。',
        '排查时可以按专家统计代表性批次的 token 数，并结合设备耗时查看热点。整体平均值可能掩盖少数长期超负荷的专家。'
      ]]
    ],
    faq: [
      ['FlashAttention 会把标准注意力变成线性复杂度吗？', '它优化了精确稠密注意力的内存读写和存储。query 与 key 的交互数量仍随序列长度平方增长。'],
      ['MoE 和线性注意力解决的是同一个问题吗？', '线性注意力改变 token 之间的信息交换方式，MoE 改变每个 token 使用的前馈参数。两种设计可以出现在同一个模型里。']
    ]
  }),
  videoArticle('lilian-weng-recursive-self-improvement-ai-research', {
    id: 'un-SX0Egcb8', channel: 'LMSYS Org Official', speaker: 'Lilian Weng', duration: 34,
    topic: 'AI RESEARCH', title: 'Lilian Weng on Recursive Self-Improvement & the Future of AI Research | SGLang Summit 2026',
    chapters: { definition: [93, '01:33'], tasks: [209, '03:29'], experiments: [539, '08:59'], progress: [879, '14:39'], evaluator: [1094, '18:14'], learning: [1665, '27:45'] }
  }, {
    title: 'Lilian Weng on Recursive Self-Improvement: How AI Can Speed Up AI Research',
    note: 'This article follows Lilian Weng’s conversation with Christos Kozyrakis at SGLang Summit 2026.',
    description: 'Lilian Weng explains recursive self-improvement, why verifiable tasks are easier to automate, and how to measure progress across the AI research cycle.',
    intro: [
      'At SGLang Summit 2026, Lilian Weng describes recursive self-improvement through a practical question: can AI help researchers test ideas, debug experiments, and develop better models faster?',
      'Like Jeff Dean’s Discovery Loop, her account puts feedback at the center. Weng focuses on where that feedback comes from and why running more experiments is only useful when the results help answer a research question.'
    ],
    sections: [
      ['definition', 'What does recursive self-improvement mean in AI research?', [
        'One literal interpretation is a model capable of updating its own weights. Weng takes a broader view of the research loop: AI can help improve the data, training choices, or experiments that go into a later model. The recursive part is that better AI research tools can contribute to building the next generation of those tools.',
        'An agent that shortens a single experiment has improved one step. Whether that improvement carries through to the next model depends on what the experiment teaches, how reliably it can be repeated, and what else limits the development cycle.'
      ]],
      ['tasks', 'Why are coding and math a natural starting point?', [
        'Weng points to self-contained tasks with outcomes that can be checked. A unit test or a formal proof checker can provide repeatable feedback while an AI system explores alternatives. Choosing a worthwhile research question or writing a report that explains a surprising finding requires more judgment.',
        'Even an objective score answers a specific question. A passing test supports the behavior it covers. It takes further checks to determine whether an implementation works on new inputs or whether the change helps a broader research goal.'
      ]],
      ['experiments', 'What makes AI research an empirical science?', [
        'Weng asks us to imagine a student who knows the math and can write code but has never run an AI experiment. Prior knowledge helps the student choose a starting point. The next skill is connecting a surprising observation to a hypothesis that can be tested.',
        'She uses scaling laws as an example of a relationship made visible by running experiments at different scales and plotting the results. When experiments take longer or cost more, it becomes especially important to choose runs that can distinguish between competing explanations.'
      ]],
      ['progress', 'How would you measure progress across the research loop?', [
        'The interview separates the work of running experiments from the work of deciding what to study. Coding agents can help implement and monitor experiments. Researchers still need to check configurations and evidence, decide what a surprising result means, and choose where to spend compute.',
        'A project can track the time it takes to reach a reproducible conclusion, including reruns and review. That gives a different view from simply counting jobs completed or code written.'
      ]],
      ['evaluator', 'Can models learn to evaluate their own research?', [
        'Weng draws an analogy to learning from human feedback. Researchers can provide examples of good judgments and help models become useful reviewers. A model can then provide quicker feedback during parts of the research loop.',
        'Fast feedback and validation serve different purposes. A grader can help prioritize candidates. The broader test is whether the full development cycle reaches a better next-generation model sooner, with evidence that its gains hold up.'
      ]],
      ['learning', 'How can new researchers build their own judgment?', [
        'Weng suggests implementing a core mechanism yourself. In a small Transformer, trace the tensor shapes, explain what each layer does, and run a small experiment to see how a change affects the output.',
        'A useful check is whether you can explain each step to someone else. If an experiment behaves unexpectedly, write down why you expected a different result and what observation would change your mind.'
      ]]
    ],
    faq: [
      ['Does recursive self-improvement require a model to rewrite its own weights?', 'Weng uses the term more broadly. Improvements to data, training, or experimentation can help an AI-assisted research process build better models.'],
      ['What role do human researchers play in the loop?', 'They can choose the research question, define useful evidence, review results, and decide which experiments are worth running next.']
    ]
  }, {
    title: '翁荔谈递归自我改进：AI 如何加速模型研究？',
    note: '本文根据 SGLang Summit 2026 上翁荔与 Christos Kozyrakis 的访谈字幕整理。',
    description: '结合翁荔在 SGLang Summit 2026 的访谈，理解递归自我改进（RSI）、可验证任务、AI 研究评估与人类研究者的角色。',
    intro: [
      '翁荔在 SGLang Summit 2026 的访谈中，把递归自我改进（RSI）落到一个具体问题上：AI 能否帮助研究者更快地检验想法、排查实验问题，进而更快做出更好的模型？',
      '这和 Jeff Dean 在 Discovery Loop 中讲的实验循环相呼应。翁荔进一步追问：反馈从哪里来？当实验可以跑得更快时，怎样判断我们真的学到了东西？'
    ],
    sections: [
      ['definition', '什么是 AI 的递归自我改进？', [
        '从字面上看，可以设想一个能更新自身权重的模型。翁荔把视角放在整条研发链上：AI 可以帮助改进训练数据、训练方案或实验流程，改进后的模型又可以帮助下一轮研究。',
        '加快一次实验，只说明流程中有一个环节变快了。它能否缩短下一代模型的研发周期，还取决于实验是否提供了有用的证据、结果能否复现，以及还有哪些环节在拖慢进展。'
      ]],
      ['tasks', '为什么编程和数学是自然的起点？', [
        '翁荔提到，这些领域有一类边界清楚、结果可验证的任务。单元测试和形式化证明检查器能给出可重复的反馈，让系统比较不同尝试。寻找值得研究的问题，或解释一次反常结果，则需要更多判断。',
        '即使有客观分数，也要看它回答了什么。测试通过能支持该测试覆盖的行为。要判断换一批输入是否仍然有效，或改动能否帮助更大的研究目标，还得补充证据。'
      ]],
      ['experiments', '为什么说 AI 研究是一门经验科学？', [
        '访谈请读者想象一个懂数学、会编程，但没做过 AI 实验的学生。已有知识能帮助他找到起点。接下来要学的是怎样把反常现象变成可检验的假设，再用实验区分不同解释。',
        '翁荔用缩放定律举例：改变计算规模并画出实验结果后，规律才变得可见。当实验更慢、开销更高时，挑出能区分不同假设的实验尤为重要。'
      ]],
      ['progress', '怎样衡量研究循环有没有变快？', [
        '编程智能体能帮助实现和监控实验。研究者仍要检查配置与证据，解释意外结果，以及决定哪些实验值得投入更多算力。',
        '除了统计完成了多少任务，也可以记录从提出假设到得出可复现结论的耗时，把重跑和复核算进去。这个指标更接近团队真正关心的研究进展。'
      ]],
      ['evaluator', '模型能学会评估自己的研究吗？', [
        '翁荔把它类比为从人类反馈中学习。研究者可以先提供判断和反馈，帮助模型逐步承担部分评审工作。训练好的评估器可以在研究的中间环节更快地给出信号。',
        '快速评分可以帮助挑选候选方案。最终还要回到整条研发链，检验团队是否能更快做出下一代模型，以及改进能否经得起验证。'
      ]],
      ['learning', '刚入行的研究者怎样培养判断力？', [
        '翁荔建议亲手实现系统的核心机制。以小型 Transformer 为例，可以逐层追踪张量形状、解释每一层的作用，再通过小实验观察一个改动怎样影响结果。',
        '一个自测办法是把每一步讲给别人听。如果实验结果出乎意料，先写下原本的预期，以及什么证据会让你改变解释。'
      ]]
    ],
    faq: [
      ['递归自我改进一定要让模型改写自己的权重吗？', '翁荔在访谈中采用更广的定义。AI 可以通过改进数据、训练或实验流程，帮助研究团队更快做出更好的模型。'],
      ['人类研究者在循环里做什么？', '研究者可以选择问题、定义有效证据、复核实验结果，并决定下一轮最值得验证的方向。']
    ]
  }),
  videoArticle('andrej-karpathy-build-gpt-from-scratch', {
    id: 'kCc8FmEb1nY', channel: 'Andrej Karpathy', topic: 'LANGUAGE MODEL ARCHITECTURE',
    title: "Let's build GPT: from scratch, in code, spelled out.",
    chapters: { tokens: [568, '09:28'], batches: [867, '14:27'], bigram: [1331, '22:11'], attention: [3720, '1:02:00'], blocks: [4751, '1:19:11'], chatgpt: [6533, '1:48:53'] }
  }, {
    title: 'Build GPT from Scratch with Andrej Karpathy: From Bigram to Transformer',
    description: 'Follow Karpathy’s PyTorch GPT tutorial through character tokenization, next-token prediction, causal self-attention, and decoder-only Transformer blocks.',
    intro: [
      'Andrej Karpathy builds a small GPT in PyTorch using Tiny Shakespeare. The tutorial starts with a predictor that sees just one character and keeps the same next-token objective as it adds attention, position information, and deeper Transformer blocks.',
      'Following the same batch through both models makes the architectural change concrete. The labels stay the same while the model gains access to a longer prefix.'
    ],
    sections: [
      ['tokens', 'How does text become training data?', [
        'The tutorial assigns an integer to each distinct character. Spaces and newlines get IDs too, so decoding can recover the formatting. A character vocabulary is easy to inspect, though the same passage usually takes more tokens than it would with a subword tokenizer.',
        'Karpathy keeps a separate validation slice. Checking next-token loss on that slice helps show whether a change improves prediction beyond the training examples.'
      ]],
      ['batches', 'Why are the targets shifted by one token?', [
        'Each input window is paired with a target window one position to the right. With input A B C and targets B C D, the prediction at C is scored against D. A causal model uses A through C at that position.',
        'One forward pass can score every position in a batch. During generation the model instead samples a next token, appends it to the prefix, and repeats.'
      ]],
      ['bigram', 'What does the bigram baseline teach?', [
        'The baseline uses the current character to look up scores for the next one. Every occurrence of the same character gets the same scores, regardless of the characters that came before it.',
        'Cross-entropy penalizes low probability on the actual next character. That gives the bigram model and the Transformer the same measurement, so you can compare them on held-out text.'
      ]],
      ['attention', 'How does causal self-attention use earlier context?', [
        'A query represents what the current position seeks. Keys determine how strongly it matches positions in the prefix, and values carry the information to mix. The dot products are divided by the square root of the head dimension before softmax.',
        'The causal mask prevents each position from attending to future tokens. This lets training score several predictions in parallel while respecting the same information boundary used in generation.'
      ]],
      ['blocks', 'What turns an attention head into a GPT block?', [
        'Multiple attention heads learn different ways to combine information across positions. A feed-forward network then transforms each position independently. Residual connections carry information forward, and layer normalization helps keep activations on a manageable scale.',
        'The model adds learned position embeddings to token embeddings and stacks these blocks. The final projection produces one score per vocabulary entry at each position.'
      ]],
      ['chatgpt', 'How does this small GPT relate to ChatGPT?', [
        'The demo illustrates the autoregressive language-modeling objective. The closing discussion explains how pretraining and later fine-tuning fit into the development of systems built for interaction.',
        'For a hands-on check, run the baseline and one Transformer block on the same data split. Compare validation loss and inspect what each model generates from the same prefix.'
      ]]
    ],
    faq: [
      ['What should I know before following the tutorial?', 'Basic Python, PyTorch tensors, matrix multiplication, and cross-entropy make it easier to follow the shapes and the training loop.'],
      ['Why can the model produce different text from the same prompt?', 'The generation loop samples from a probability distribution at each step. A different sampled token changes the prefix used for subsequent predictions.']
    ]
  }, {
    title: 'Andrej Karpathy 从零构建 GPT：从 Bigram 到 Transformer',
    description: '跟随 Karpathy 的 PyTorch 教程，理解字符分词、下一个 token 预测、因果自注意力，以及解码器 Transformer 的组成。',
    intro: [
      'Andrej Karpathy 用 PyTorch 和 Tiny Shakespeare 从零搭建一个小型 GPT。他先训练一个只看当前字符的预测器，再逐步加上注意力、位置信息和更深的 Transformer 模块。',
      '读懂这节课，可以跟踪同一批数据在两种模型里的流向。预测目标始终是下一个 token，变化的是模型在做出预测前能利用多少上下文。'
    ],
    sections: [
      ['tokens', '原始文本怎么变成训练数据？', [
        '教程为每个不同的字符分配一个整数 ID，空格和换行也各有自己的编号，因此解码时可以恢复排版。字符词表容易检查，同一段文本通常会比使用子词分词时占用更多 token。',
        'Karpathy 留出一段文本作为验证集。观察这段文本的预测损失，可以判断改动是否也改善了模型在未参与训练的数据上的表现。'
      ]],
      ['batches', '为什么训练目标要向右错开一位？', [
        '输入窗口和标签窗口来自同一段文本，标签向右错开一位。输入是 A B C、标签是 B C D 时，C 位置的预测要与 D 比较。因果模型在该位置能使用 A 到 C。',
        '训练可以在一次前向计算中给一批序列的多个位置评分。生成时，模型从下一个 token 的分布里采样，把结果接到上下文末尾，再继续预测。'
      ]],
      ['bigram', 'Bigram 基线能说明什么？', [
        'Bigram 模型只根据当前字符查出下一个字符的分数。同一个字符每次出现时都会得到相同的预测分数，即使前文完全不同。',
        '交叉熵会惩罚模型给真实下一个字符分配过低的概率。Bigram 和 Transformer 使用同一个训练目标，因此可以直接在同一验证集上比较。'
      ]],
      ['attention', '因果自注意力怎样使用前文？', [
        'Query 表示当前位置要找什么，Key 用来计算各位置与 Query 的匹配程度，Value 则提供真正被加权汇总的信息。点积先除以注意力头维度的平方根，再用 softmax 归一化。',
        '因果掩码屏蔽未来位置。这样即使训练时并行计算多个位置，每个位置仍然只能读取生成时已经可用的上下文。'
      ]],
      ['blocks', '一个 GPT 模块由哪些部分组成？', [
        '多头注意力学习不同的信息汇总方式。前馈网络接着独立处理各个位置的表示，残差连接把原有信息传下去，层归一化帮助控制激活的尺度。',
        '模型将可学习的位置嵌入加到 token 嵌入上，堆叠多个模块，最后把每个位置的表示投影为词表中各 token 的分数。'
      ]],
      ['chatgpt', '教程里的小型 GPT 和 ChatGPT 有什么关系？', [
        '教程演示了自回归语言模型怎样学习下一个 token。视频结尾把这一训练目标放回更完整的流程，介绍预训练和后续微调如何用于构建交互式系统。',
        '复现时可以让 Bigram 和一个 Transformer 模块使用相同的数据划分，比较验证损失，再用同一段开头观察两者生成文本的差异。'
      ]]
    ],
    faq: [
      ['跟着教程从零写 GPT，需要哪些基础？', '了解 Python、PyTorch 张量、矩阵乘法和交叉熵，会更容易跟上张量形状和训练循环。'],
      ['为什么同一个提示能生成不同结果？', '生成循环每步都从模型给出的概率分布中采样。某一步采到不同 token，后面的预测就会基于不同的上下文。']
    ]
  })
]
