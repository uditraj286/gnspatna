/* ===== CHATBOT.JS — Gyanis AI — PRO REDESIGN ===== */
/* Features: localStorage chat storage, file/photo attachments, multiple chats, premium UX */

document.addEventListener('DOMContentLoaded', () => {
  // ───── DOM Elements ─────
  const launcher = document.getElementById('chatLauncher');
  const chatWindow = document.getElementById('chatWindow');
  const chatClose = document.getElementById('chatClose');
  const chatInput = document.getElementById('chatInput');
  const chatSend = document.getElementById('chatSend');
  const chatMessages = document.getElementById('chatMessages');
  const chatSuggestions = document.getElementById('chatSuggestions');
  const chatSidebar = document.getElementById('chatSidebar');
  const chatSidebarList = document.getElementById('chatSidebarList');
  const chatSidebarClose = document.getElementById('chatSidebarClose');
  const chatMenuBtn = document.getElementById('chatMenuBtn');
  const chatNewBtn = document.getElementById('chatNewBtn');
  const chatNewChatBtn = document.getElementById('chatNewChatBtn');
  const chatAttachBtn = document.getElementById('chatAttachBtn');
  const chatFileInput = document.getElementById('chatFileInput');
  const chatAttachmentPreview = document.getElementById('chatAttachmentPreview');

  if (!launcher || !chatWindow) return;

  // ───── Storage Keys ─────
  const STORAGE_KEY = 'gyanis_chats';
  const ACTIVE_KEY = 'gyanis_active_chat';

  // ───── State ─────
  let chats = loadChats();
  let activeChatId = localStorage.getItem(ACTIVE_KEY) || null;
  let pendingFiles = []; // files waiting to be sent

  // ───── Knowledge Base ─────
  const knowledgeBase = [
    {
      keywords: ['admission', 'admissions', 'enroll', 'apply', 'registration', 'join'],
      answer: '📋 **Admissions for 2026-27 are now open!**\n\nYou can apply online through our Admissions portal or visit the school office.\n\n📌 We accept students from Nursery to Class XII.\n📄 Required: Birth certificate, previous report cards, address proof.\n\n👉 Visit our Admissions page for more details!'
    },
    {
      keywords: ['fee', 'fees', 'payment', 'cost', 'tuition'],
      answer: '💰 **Fee Structure:**\n\n🎒 Kindergarten: ₹45,000/year\n📚 Primary (I-V): ₹55,000/year\n🏫 Middle (VI-VIII): ₹65,000/year\n🎓 Senior Sec. (IX-XII): ₹75,000/year\n\n💳 Pay online via the Parent Portal or at the school office.'
    },
    {
      keywords: ['timing', 'time', 'hours', 'schedule', 'when'],
      answer: '⏰ **School Timings:**\n\n🗓️ Mon–Fri: 8:00 AM to 2:30 PM\n🗓️ Saturday (half-day): 8:00 AM to 12:30 PM\n🏢 Office: 8:00 AM to 4:00 PM (Mon–Sat)'
    },
    {
      keywords: ['location', 'address', 'where', 'map', 'directions'],
      answer: '📍 **Location:**\n\nGyan Niketan School, Bailey Road, Patna, Bihar 800014\n\n🚌 Easily accessible by all modes of transport.\n🚐 School bus facility available across major routes in Patna.'
    },
    {
      keywords: ['transport', 'bus', 'pick', 'drop'],
      answer: '🚐 **Transport:**\n\nAC bus transport covering major areas:\n• Boring Road\n• Kankarbagh\n• Danapur\n• Rajendra Nagar\n• Patliputra Colony\n\n💰 Bus fee: ₹15,000/year\n📱 GPS tracking available for parents.'
    },
    {
      keywords: ['curriculum', 'board', 'cbse', 'syllabus', 'academics'],
      answer: '📖 **Curriculum:**\n\nWe follow CBSE curriculum enriched with:\n• STEM education & Coding\n• Robotics & AI\n• Global competency programs\n\n🎓 Streams for XI-XII:\n• Science\n• Commerce\n• Humanities'
    },
    {
      keywords: ['facility', 'facilities', 'infrastructure', 'campus', 'lab', 'library', 'sports'],
      answer: '🏫 **World-Class Facilities:**\n\n🖥️ Smart Classrooms\n🔬 Science & Computer Labs\n📚 Well-stocked Library\n🏊 Sports Complex with Swimming Pool\n🎨 Art & Music Studios\n🎭 Auditorium\n🍽️ Cafeteria with nutritious meals'
    },
    {
      keywords: ['teacher', 'faculty', 'staff'],
      answer: '👨‍🏫 **Our Faculty:**\n\n• 120+ qualified teachers\n• M.Ed, M.Phil, and PhD holders\n• Teacher-Student ratio: 1:20\n• Regular professional development programs\n• Passionate and dedicated educators'
    },
    {
      keywords: ['exam', 'result', 'test'],
      answer: '📝 **Examinations & Results:**\n\nContinuous assessment with:\n• Unit Tests\n• Mid-term Exams\n• Annual Examinations\n\n🏆 95%+ board pass rate\n🌟 Students excel in JEE, NEET & other competitive exams!'
    },
    {
      keywords: ['hello', 'hi', 'hey', 'good morning', 'namaste', 'hii', 'hiii'],
      answer: 'Namaste! 🙏✨\n\nWelcome to Gyan Niketan School! I\'m **Gyanis AI**, your smart school assistant.\n\nHow can I help you today? Feel free to ask about admissions, fees, facilities, or anything else!'
    },
    {
      keywords: ['thank', 'thanks', 'bye', 'goodbye', 'ok', 'okay'],
      answer: 'You\'re welcome! 🌟\n\nIf you have more questions, feel free to ask anytime. Have a wonderful day! 😊\n\n— Gyanis AI 🤖'
    },
    {
      keywords: ['contact', 'phone', 'email', 'call'],
      answer: '📞 **Contact Us:**\n\n☎️ Phone: +91 612 2345678\n📧 Email: info@gyanniketanpatna.edu.in\n🌐 Website: www.gyanniketanpatna.edu.in\n📍 Bailey Road, Patna, Bihar 800014'
    },
    {
      keywords: ['career', 'job', 'vacancy', 'hiring', 'teach'],
      answer: '👨‍🏫 **Careers at Gyan Niketan:**\n\nWe regularly hire qualified teachers and staff.\n📧 Send your resume to: careers@gyanniketanpatna.edu.in\n\nWe look for passionate educators committed to excellence!'
    },
    {
      keywords: ['hostel', 'boarding', 'stay'],
      answer: '🏠 **Hostel Facilities:**\n\nWe offer hostel facilities for students from Std. I to XII with:\n• Clean, well-maintained rooms\n• Nutritious meals\n• Supervised study hours\n• Recreational activities\n• 24/7 security'
    },
    {
      keywords: ['founder', 'history', 'about', 'established'],
      answer: '🏛️ **About Gyan Niketan:**\n\nFounded in 1986 by Padma Shree Acharya Kishore Kunal, IPS, and Mrs. Anita Kunal under M.V.V. Nyas.\n\n📜 Built on the vision of quality education in a nurturing environment.\n🎓 First batch appeared in 1990.\n🏆 Grown into a reputed, result-oriented institution.'
    },
  ];

  // ───── Helper: Find Answer ─────
  function findAnswer(input) {
    const q = input.toLowerCase().trim();
    let best = null;
    let maxScore = 0;
    for (const entry of knowledgeBase) {
      let score = 0;
      for (const kw of entry.keywords) {
        if (q.includes(kw)) score++;
      }
      if (score > maxScore) { maxScore = score; best = entry; }
    }
    return best
      ? best.answer
      : "Thank you for your question! 🤔 I'm still learning. For specific queries, please contact our school office:\n\n📞 +91 612 2345678\n📧 info@gyanniketanpatna.edu.in\n\nOur team will be happy to assist you!";
  }

  // ───── Helper: Format Time ─────
  function formatTime(ts) {
    const d = new Date(ts);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
  function formatDate(ts) {
    const d = new Date(ts);
    const today = new Date();
    if (d.toDateString() === today.toDateString()) return 'Today';
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    if (d.toDateString() === yesterday.toDateString()) return 'Yesterday';
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  }

  // ───── Storage ─────
  function loadChats() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch { return {}; }
  }
  function saveChats() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(chats));
    } catch (e) {
      // storage full — silently fail
      console.warn('Chat storage full', e);
    }
  }
  function saveActiveId() {
    if (activeChatId) localStorage.setItem(ACTIVE_KEY, activeChatId);
    else localStorage.removeItem(ACTIVE_KEY);
  }

  // ───── Chat CRUD ─────
  function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 6);
  }

  function createNewChat() {
    const id = generateId();
    chats[id] = {
      id,
      title: 'New Chat',
      messages: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    activeChatId = id;
    saveChats();
    saveActiveId();
    renderSidebar();
    renderMessages();
    showSuggestions(true);
    chatInput.focus();
    return id;
  }

  function deleteChat(id) {
    delete chats[id];
    if (activeChatId === id) {
      const ids = Object.keys(chats);
      activeChatId = ids.length > 0 ? ids[ids.length - 1] : null;
    }
    saveChats();
    saveActiveId();
    renderSidebar();
    if (activeChatId) {
      renderMessages();
      const chat = chats[activeChatId];
      showSuggestions(!chat || chat.messages.length === 0);
    } else {
      createNewChat();
    }
  }

  function switchChat(id) {
    if (!chats[id]) return;
    activeChatId = id;
    saveActiveId();
    renderSidebar();
    renderMessages();
    const chat = chats[id];
    showSuggestions(!chat || chat.messages.length === 0);
    // Close sidebar on mobile
    if (window.innerWidth <= 768) {
      chatSidebar.classList.remove('open');
    }
  }

  // ───── Render Functions ─────
  function renderSidebar() {
    chatSidebarList.innerHTML = '';
    const sorted = Object.values(chats).sort((a, b) => b.updatedAt - a.updatedAt);
    if (sorted.length === 0) {
      chatSidebarList.innerHTML = '<div class="chat-sidebar-empty"><i class="fas fa-comment-slash"></i><br>No chats yet</div>';
      return;
    }
    sorted.forEach(chat => {
      const item = document.createElement('div');
      item.className = `chat-history-item${chat.id === activeChatId ? ' active' : ''}`;
      item.innerHTML = `
        <h6>${escapeHtml(chat.title)}</h6>
        <span>${formatDate(chat.updatedAt)}</span>
        <button class="chat-history-delete" title="Delete Chat"><i class="fas fa-trash-alt"></i></button>
      `;
      item.addEventListener('click', (e) => {
        if (e.target.closest('.chat-history-delete')) {
          e.stopPropagation();
          deleteChat(chat.id);
          return;
        }
        switchChat(chat.id);
      });
      chatSidebarList.appendChild(item);
    });
  }

  function renderMessages() {
    chatMessages.innerHTML = '';
    if (!activeChatId || !chats[activeChatId]) return;
    const chat = chats[activeChatId];
    chat.messages.forEach(msg => {
      appendMessageDOM(msg);
    });
    scrollToBottom();
  }

  function appendMessageDOM(msg) {
    const div = document.createElement('div');
    div.className = `chat-msg ${msg.type}`;

    let content = formatMessageText(msg.text || '');
    content += `<span class="chat-msg-time">${formatTime(msg.timestamp)}</span>`;

    // Attachments
    if (msg.attachments && msg.attachments.length > 0) {
      msg.attachments.forEach(att => {
        if (att.isImage) {
          content += `<div class="chat-msg-attachment"><img src="${att.data}" alt="${escapeHtml(att.name)}" onclick="window._chatLightbox(this.src)" /></div>`;
        } else {
          content += `<div class="chat-msg-file"><i class="fas fa-file"></i> ${escapeHtml(att.name)}</div>`;
        }
      });
    }

    div.innerHTML = content;
    chatMessages.appendChild(div);
    scrollToBottom();
  }

  function formatMessageText(text) {
    // Simple markdown-like formatting
    let html = escapeHtml(text);
    // Bold: **text**
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    // Newlines
    html = html.replace(/\n/g, '<br>');
    return html;
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function scrollToBottom() {
    requestAnimationFrame(() => {
      chatMessages.scrollTop = chatMessages.scrollHeight;
    });
  }

  function showSuggestions(show) {
    if (show) {
      chatSuggestions.classList.remove('hidden');
      chatMessages.style.display = 'none';
    } else {
      chatSuggestions.classList.add('hidden');
      chatMessages.style.display = 'flex';
    }
  }

  // ───── Typing Indicator ─────
  function showTyping() {
    const typing = document.createElement('div');
    typing.className = 'chat-typing-indicator';
    typing.id = 'chatTyping';
    typing.innerHTML = '<span></span><span></span><span></span>';
    chatMessages.appendChild(typing);
    scrollToBottom();
  }
  function hideTyping() {
    const el = document.getElementById('chatTyping');
    if (el) el.remove();
  }

  // ───── Add Message ─────
  function addMessage(text, type, attachments = []) {
    if (!activeChatId || !chats[activeChatId]) createNewChat();

    const msg = {
      text,
      type,
      timestamp: Date.now(),
      attachments,
    };

    chats[activeChatId].messages.push(msg);
    chats[activeChatId].updatedAt = Date.now();

    // Auto-title from first user message
    if (type === 'user' && chats[activeChatId].messages.filter(m => m.type === 'user').length === 1) {
      chats[activeChatId].title = text.substring(0, 40) + (text.length > 40 ? '...' : '');
    }

    saveChats();
    appendMessageDOM(msg);
    renderSidebar();
    showSuggestions(false);
  }

  // ───── File Handling ─────
  function handleFiles(files) {
    Array.from(files).forEach(file => {
      if (file.size > 5 * 1024 * 1024) {
        alert('File too large. Max 5MB allowed.');
        return;
      }
      const isImage = file.type.startsWith('image/');
      if (isImage) {
        const reader = new FileReader();
        reader.onload = (e) => {
          pendingFiles.push({
            name: file.name,
            data: e.target.result,
            isImage: true,
            size: file.size,
          });
          renderAttachmentPreview();
        };
        reader.readAsDataURL(file);
      } else {
        pendingFiles.push({
          name: file.name,
          data: null,
          isImage: false,
          size: file.size,
        });
        renderAttachmentPreview();
      }
    });
  }

  function renderAttachmentPreview() {
    chatAttachmentPreview.innerHTML = '';
    if (pendingFiles.length === 0) {
      chatAttachmentPreview.classList.remove('has-files');
      return;
    }
    chatAttachmentPreview.classList.add('has-files');

    pendingFiles.forEach((file, idx) => {
      const item = document.createElement('div');
      item.className = 'chat-preview-item';

      if (file.isImage && file.data) {
        item.innerHTML = `<img src="${file.data}" alt="${escapeHtml(file.name)}" />`;
      } else {
        item.innerHTML = `<i class="fas fa-file chat-preview-file-icon"></i>`;
      }

      const removeBtn = document.createElement('button');
      removeBtn.className = 'chat-preview-remove';
      removeBtn.innerHTML = '<i class="fas fa-times"></i>';
      removeBtn.onclick = () => {
        pendingFiles.splice(idx, 1);
        renderAttachmentPreview();
      };
      item.appendChild(removeBtn);
      chatAttachmentPreview.appendChild(item);
    });
  }

  // ───── Send Message ─────
  function handleSend() {
    const text = chatInput.value.trim();
    const hasFiles = pendingFiles.length > 0;

    if (!text && !hasFiles) return;

    // Collect attachments
    const attachments = [...pendingFiles];
    pendingFiles = [];
    renderAttachmentPreview();

    // Add user message
    addMessage(text || (attachments.length > 0 ? `📎 Sent ${attachments.length} file(s)` : ''), 'user', attachments);
    chatInput.value = '';

    // Bot response
    showTyping();
    const delay = 700 + Math.random() * 800;

    setTimeout(() => {
      hideTyping();

      if (attachments.length > 0 && attachments.some(a => a.isImage)) {
        addMessage("Thank you for sharing! 📸 I've received your file(s). Our team will review them if needed.\n\nIs there anything else I can help you with?", 'bot');
      } else if (attachments.length > 0) {
        addMessage("📄 File received! Thank you for sharing.\n\nIf this is related to admissions or any query, our team will review it.\n\nAnything else I can help with?", 'bot');
      } else {
        addMessage(findAnswer(text), 'bot');
      }
    }, delay);
  }

  // ───── Image Lightbox ─────
  window._chatLightbox = function (src) {
    const lb = document.createElement('div');
    lb.className = 'chat-lightbox';
    lb.innerHTML = `<img src="${src}" alt="Full view" />`;
    lb.onclick = () => lb.remove();
    document.body.appendChild(lb);
  };

  // ───── Event Listeners ─────

  // Toggle chat window
  launcher.addEventListener('click', () => {
    chatWindow.classList.toggle('open');
    if (chatWindow.classList.contains('open')) {
      // Ensure there's an active chat
      if (!activeChatId || !chats[activeChatId]) {
        if (Object.keys(chats).length > 0) {
          activeChatId = Object.keys(chats).pop();
          saveActiveId();
        } else {
          createNewChat();
        }
      }
      renderSidebar();
      renderMessages();
      const chat = chats[activeChatId];
      showSuggestions(!chat || chat.messages.length === 0);
      chatInput.focus();
    }
  });

  // Close
  chatClose.addEventListener('click', () => chatWindow.classList.remove('open'));

  // Send
  chatSend.addEventListener('click', handleSend);
  chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSend();
  });

  // Sidebar toggle
  chatMenuBtn.addEventListener('click', () => {
    chatSidebar.classList.toggle('open');
  });
  chatSidebarClose.addEventListener('click', () => {
    chatSidebar.classList.remove('open');
  });

  // New chat buttons
  chatNewBtn.addEventListener('click', () => {
    createNewChat();
    if (window.innerWidth <= 768) {
      chatSidebar.classList.remove('open');
    }
  });
  chatNewChatBtn.addEventListener('click', () => {
    createNewChat();
  });

  // File attachment
  chatAttachBtn.addEventListener('click', () => {
    chatFileInput.click();
  });
  chatFileInput.addEventListener('change', (e) => {
    handleFiles(e.target.files);
    chatFileInput.value = ''; // reset
  });

  // Quick suggestion chips
  document.querySelectorAll('.chat-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const query = chip.getAttribute('data-query');
      chatInput.value = query;
      handleSend();
    });
  });

  // Drag & drop files onto chat
  chatWindow.addEventListener('dragover', (e) => {
    e.preventDefault();
    chatWindow.style.outline = '2px dashed var(--red)';
  });
  chatWindow.addEventListener('dragleave', () => {
    chatWindow.style.outline = 'none';
  });
  chatWindow.addEventListener('drop', (e) => {
    e.preventDefault();
    chatWindow.style.outline = 'none';
    if (e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  });

  // ───── Initialize ─────
  // Load existing chats on page load (chats already loaded above)
  // If no chats exist, the first open will create one
});
