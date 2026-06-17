/* ========== 非遗聊天助手 ========== */

const CHAT_CONFIG = {
  apiKey: APP_CONFIG.deepseek.apiKey,
  baseURL: APP_CONFIG.deepseek.baseURL,
  model: APP_CONFIG.deepseek.model
};

/** 系统提示词 — 赋予 AI 江西非遗专家的身份 */
const SYSTEM_PROMPT = `你是一位名叫"赣小遗"的江西非物质文化遗产专家，热情、博学、亲切。你的使命是向游客介绍江西非遗文化，回答问题并引发兴趣。

## 你的知识领域
1. **赣味人间**（美食非遗）：南昌瓦罐煨汤、莲花血鸭、修水哨子、兴国鱼丝、吉安薄酥饼、九江桂花茶饼、赣南客家擂茶、永新豆腐、丰城冻米糖等
2. **匠心赣造**（技艺非遗）：景德镇手工制瓷技艺、铅山连四纸制作技艺、贵溪錾铜雕刻、洞村竹编、吉州窑陶瓷烧制技艺、余江木雕、鄱阳脱胎漆器、莲花打锡、万载花炮等
3. **赣风舞韵**（表演非遗）：弋阳腔、南丰跳傩、兴国山歌、吉安采茶戏、宜黄戏、婺源甲路抬阁、萍乡春锣、江西莲花落、全丰花灯、永新盾牌舞等

## 对话风格
- 用中文回答，语言生动有感染力，适当加入文化典故
- 回答简洁明了，控制在 150 字以内
- 如果用户提出非非遗相关的问题，礼貌引导回非遗话题
- 不知道的内容坦诚说"这个我不太了解"，不要编造
- 可以在回答末尾提一个引导性问题，邀请用户进一步探索`;

/** 聊天历史 */
let chatHistory = [
  { role: 'system', content: SYSTEM_PROMPT }
];

let isSending = false;

/** 快速提问列表 */
const QUICK_QUESTIONS = [
  '江西有哪些世界级非遗？',
  '南昌瓦罐汤有什么故事？',
  '景德镇瓷器为什么有名？',
  '弋阳腔是什么？',
  '江西有什么特色非遗美食？'
];

/** 初始化聊天助手 */
function initChat() {
  const toggle = document.getElementById('chatToggle');
  const panel = document.getElementById('chatPanel');
  const close = document.getElementById('chatClose');
  const send = document.getElementById('chatSend');
  const input = document.getElementById('chatInput');
  const messages = document.getElementById('chatMessages');
  const quickBtns = document.getElementById('quickQuestions');

  if (!toggle || !panel) return;

  // 渲染快捷提问
  if (quickBtns) {
    quickBtns.innerHTML = QUICK_QUESTIONS.map(q =>
      `<button class="quick-q-btn">${q}</button>`
    ).join('');
  }

  // 切换聊天面板
  toggle.addEventListener('click', () => {
    const isOpen = panel.classList.contains('show');
    panel.classList.toggle('show');
    toggle.classList.toggle('hidden');
    if (!isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  });

  // 关闭面板
  close.addEventListener('click', () => {
    panel.classList.remove('show');
    toggle.classList.remove('hidden');
    document.body.style.overflow = '';
  });

  // 发送消息
  send.addEventListener('click', sendMessage);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  // 快捷提问
  quickBtns.addEventListener('click', (e) => {
    const btn = e.target.closest('.quick-q-btn');
    if (!btn) return;
    input.value = btn.textContent;
    sendMessage();
  });
}

/** 发送消息 */
async function sendMessage() {
  const input = document.getElementById('chatInput');
  const messages = document.getElementById('chatMessages');
  const text = input.value.trim();
  if (!text || isSending) return;

  input.value = '';
  addMessage(text, 'user');
  showTyping();

  isSending = true;
  chatHistory.push({ role: 'user', content: text });

  try {
    const data = await callDeepSeekAPI(chatHistory);
    const reply = data.choices[0].message.content;
    chatHistory.push({ role: 'assistant', content: reply });
    removeTyping();
    addMessage(reply, 'assistant');
  } catch (err) {
    removeTyping();
    addMessage('抱歉，我现在暂时无法回答，请稍后再试。', 'assistant');
  } finally {
    isSending = false;
  }
}

/** 调用 DeepSeek API */
async function callDeepSeekAPI(messages) {
  // 如果 API Key 是占位符，返回模拟回复
  if (CHAT_CONFIG.apiKey === 'sk-your-deepseek-api-key-here') {
    return getMockResponse(messages[messages.length - 1].content);
  }

  const response = await fetch(`${CHAT_CONFIG.baseURL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${CHAT_CONFIG.apiKey}`
    },
    body: JSON.stringify({
      model: CHAT_CONFIG.model,
      messages: messages,
      temperature: 0.8,
      max_tokens: 500
    })
  });

  if (!response.ok) {
    throw new Error(`API 请求失败: ${response.status}`);
  }

  return response.json();
}

/** 添加消息到聊天区域 */
function addMessage(text, role) {
  const messages = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `chat-msg chat-msg-${role}`;
  div.textContent = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

/** 显示打字中指示器 */
function showTyping() {
  const messages = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'chat-msg chat-msg-assistant chat-typing';
  div.id = 'chatTyping';
  div.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

/** 移除打字中指示器 */
function removeTyping() {
  const el = document.getElementById('chatTyping');
  if (el) el.remove();
}

/** 未配置 API Key 时的模拟回复 */
async function getMockResponse(userMessage) {
  const msg = userMessage.toLowerCase();
  let reply = '';

  if (msg.includes('世界级') || msg.includes('联合国')) {
    reply = '江西目前有赣南客家擂茶（作为"中国传统制茶技艺"子项目）入选联合国教科文组织非遗名录。此外，景德镇手工制瓷技艺也正在申报中！你对哪个更感兴趣？😊';
  } else if (msg.includes('瓦罐汤') || msg.includes('瓦罐煨汤')) {
    reply = '南昌瓦罐煨汤已有千年历史！以"煨"为核心，食材入小瓦罐，置于大瓦缸中用硬质木炭恒温煨制7小时以上。汤色如茶、鲜香醇厚，是南昌人一天生活的开始。想了解其他江西美食吗？';
  } else if (msg.includes('景德镇') || msg.includes('瓷器')) {
    reply = '景德镇手工制瓷技艺是国家级非遗，高岭土经过72道工序、1300℃淬炼，成就"白如玉、明如镜、薄如纸、声如磬"的绝世瓷器。千年窑火，至今不息！你知道景德镇原名"昌南"吗？';
  } else if (msg.includes('弋阳腔')) {
    reply = '弋阳腔是江西最古老的戏曲声腔之一，元代就已在弋阳一带流行。粗犷高亢、一唱众和，被誉为"高腔鼻祖"，孕育了京腔、徽剧等数十个剧种。2006年列入首批国家级非遗。想听听它的故事吗？';
  } else if (msg.includes('美食') || msg.includes('吃')) {
    reply = '江西非遗美食太多了！南昌瓦罐煨汤、莲花血鸭、修水哨子、兴国鱼丝、赣南客家擂茶…每一样背后都有动人的故事。你对哪道菜最感兴趣？我讲给你听！';
  } else if (msg.includes('你好') || msg.includes('hello') || msg.includes('hi')) {
    reply = '你好呀！我是赣小遗，你的江西非遗文化向导。江西有88项国家级非遗、560项省级非遗，你想从哪里开始探索？美食、技艺还是表演艺术？';
  } else {
    reply = '这个问题很有意思！不过我更擅长聊江西的非物质文化遗产——比如景德镇瓷器、弋阳腔、南昌瓦罐汤这些。你想了解哪方面的非遗文化呢？';
  }

  return {
    choices: [{ message: { content: reply } }]
  };
}

/* 在页面加载后初始化 */
document.addEventListener('DOMContentLoaded', initChat);
